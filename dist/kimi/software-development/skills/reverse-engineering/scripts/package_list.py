#!/usr/bin/env python3
"""List what is inside a package without running or extracting anything. Pure stdlib.

Type is found from the content, not the file name:
  .deb (ar)          control fields, maintainer scripts, data.tar.* file list
  Python wheel (zip) name, version, entry points, RECORD file list
  VS Code VSIX (zip) identity, main, activationEvents, file list
  OCI image          layout folder or `docker save` tar: manifests, config, layers
Nothing is written to disk and links are listed, never followed. A part that cannot be
read (for example zstd on Python before 3.14) is listed with the reason and the rest goes on.

Usage:
  python -I package_list.py <package-or-folder> [--layer-files] [--json]
"""

import argparse
import csv
import io
import json
import os
import re
import sys
import tarfile
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

try:
    from compression import zstd  # Python 3.14+
except ImportError:
    zstd = None

MAX_JSON = 16 * 1024 * 1024      # biggest metadata file we read into memory
MAX_FILES = 100_000              # file-list cap per archive
AR_MAGIC = b"!<arch>\n"
ZSTD_MAGIC = b"\x28\xb5\x2f\xfd"
DEB_FIELDS = ("Package", "Version", "Architecture", "Depends")
MAINTAINER_SCRIPTS = {"preinst", "postinst", "prerm", "postrm", "config", "triggers"}
DIGEST = re.compile(r"^[a-z0-9]+:[0-9a-f]+$")
WHEEL_METADATA = re.compile(r"[^/]+\.dist-info/METADATA")


class Unreadable(Exception):
    """A part of the package that this script cannot read; the message says why."""


def rfc822_fields(text):
    """Header block of a Debian control or wheel METADATA file; first value of a key wins."""
    out, key = {}, None
    for line in text.splitlines():
        if not line.strip():
            break
        if line[0] in " \t" and key:
            out[key] += " " + line.strip()
        elif ": " in line or line.endswith(":"):
            key, _, value = line.partition(":")
            out.setdefault(key, value.strip())
    return out


class Slice:
    """Read-only view of bytes [start, start+size) of an open file; seek only goes to an offset."""

    def __init__(self, f, start, size):
        self.f, self.start, self.size, self.pos = f, start, size, 0

    def read(self, n=-1):
        left = self.size - self.pos
        self.f.seek(self.start + self.pos)
        data = self.f.read(left if n < 0 else min(n, left))
        self.pos += len(data)
        return data

    def seek(self, pos):
        self.pos = pos


def open_tar(f):
    head = f.read(4)
    f.seek(0)
    if head != ZSTD_MAGIC:
        return tarfile.open(fileobj=f, mode="r|*")
    if zstd is None:
        raise Unreadable("zstd compression; this Python has no compression.zstd (needs 3.14+)")
    return tarfile.open(fileobj=zstd.ZstdFile(f), mode="r|")


def scan_tar(f, visit):
    """Stream the headers and call visit(tar, member); visit returns True to stop. Returns a note or None."""
    try:
        with open_tar(f) as tf:
            for m in tf:
                if visit(tf, m):
                    break
    except Unreadable as e:
        return str(e)
    except Exception as e:  # gzip, xz, bz2, zstd and tar each raise their own error class
        return f"unreadable: {type(e).__name__}: {e}"


def tar_files(f):
    """(entries, note) for every non-directory member."""
    files, stopped = [], []

    def visit(_tf, m):
        if len(files) >= MAX_FILES:
            stopped.append(True)
            return True
        if not m.isdir():
            link = m.issym() or m.islnk()
            files.append({"path": m.name, "size": m.size, **({"target": m.linkname} if link else {})})

    note = scan_tar(f, visit)
    if stopped and not note:
        note = f"file list stopped after {MAX_FILES} entries"
    return files, note


# ---- .deb ----

def ar_members(f, total):
    if f.read(8) != AR_MAGIC:
        raise ValueError("not an ar archive")
    out = []
    while hdr := f.read(60):
        if len(hdr) < 60 or hdr[58:60] != b"`\n":
            raise ValueError("bad ar member header")
        name, size, start = hdr[:16].decode("latin-1").strip().rstrip("/"), int(hdr[48:58]), f.tell()
        if start + size > total:
            raise ValueError(f"ar member {name!r} runs past the end of the file")
        out.append((name, start, size))
        f.seek(start + size + size % 2)
    return out


def control_info(part):
    fields, scripts = {}, []

    def visit(tf, m):
        name = m.name.removeprefix("./")
        if not m.isreg():
            return
        if name in MAINTAINER_SCRIPTS:
            scripts.append(name)
        if name == "control":
            text = tf.extractfile(m).read(MAX_JSON).decode("utf-8", "replace")
            fields.update(rfc822_fields(text))

    note = scan_tar(part, visit)
    return {k: fields[k] for k in DEB_FIELDS if k in fields}, scripts, note


def deb_info(path):
    info, notes = {"type": "deb"}, []
    with open(path, "rb") as f:
        members = ar_members(f, os.fstat(f.fileno()).st_size)
        info["members"] = [{"path": n, "size": s} for n, _, s in members]
        for name, start, size in members:
            part = Slice(f, start, size)
            if name.startswith("control.tar"):
                info["control"], info["maintainer_scripts"], note = control_info(part)
            elif name.startswith("data.tar"):
                info["files"], note = tar_files(part)
            else:
                continue
            if note:
                notes.append(f"{name}: {note}")
    return {**info, **({"notes": notes} if notes else {})}


# ---- zip: wheel and VSIX ----

def zread(zf, name):
    try:
        info = zf.getinfo(name)
    except KeyError:
        return None
    if info.file_size > MAX_JSON:
        raise ValueError(f"{name}: larger than {MAX_JSON} bytes, refused")
    return zf.read(info)


def entry_points(text):
    groups, cur = {}, None
    for line in (ln.strip() for ln in text.splitlines()):
        if not line or line[0] in "#;":
            continue
        if line.startswith("[") and line.endswith("]"):
            cur = groups.setdefault(line[1:-1], [])
        elif cur is not None:
            cur.append(line)
    return groups


def wheel_info(zf, metadata_name):
    dist = metadata_name.split("/")[0]
    meta = rfc822_fields(zf.read(metadata_name).decode("utf-8", "replace"))
    info = {"type": "wheel", "name": meta.get("Name"), "version": meta.get("Version")}
    eps = zread(zf, f"{dist}/entry_points.txt")
    info["entry_points"] = entry_points(eps.decode("utf-8", "replace")) if eps else {}
    record = zread(zf, f"{dist}/RECORD")
    if record is None:
        return {**info, "notes": [f"{dist}/RECORD is missing; no file list"]}
    rows = [r for r in csv.reader(io.StringIO(record.decode("utf-8", "replace"))) if r]
    info["files"] = [{"path": r[0], "size": int(r[2]) if len(r) > 2 and r[2] else None} for r in rows]
    return info


def vsix_info(zf):
    manifest = zread(zf, "extension.vsixmanifest")
    if b"<!DOCTYPE" in manifest:
        raise ValueError("extension.vsixmanifest has a DOCTYPE; refused (entity expansion risk)")
    ident = next((e for e in ET.fromstring(manifest).iter() if e.tag.rsplit("}", 1)[-1] == "Identity"), None)
    info = {"type": "vsix", "identity": dict(ident.attrib) if ident is not None else {}}
    raw = zread(zf, "extension/package.json")
    pkg = json.loads(raw) if raw else {}
    for key in ("main", "browser", "activationEvents"):
        if key in pkg:
            info[key] = pkg[key]
    info["files"] = [{"path": i.filename, "size": i.file_size} for i in zf.infolist() if not i.is_dir()]
    return info if raw else {**info, "notes": ["extension/package.json is missing"]}


def zip_info(path):
    with zipfile.ZipFile(path) as zf:
        names = zf.namelist()
        if "extension.vsixmanifest" in names:
            return vsix_info(zf)
        metadata = next((n for n in names if WHEEL_METADATA.fullmatch(n)), None)
        if metadata:
            return wheel_info(zf, metadata)
    raise ValueError("zip file, but not a wheel (no *.dist-info/METADATA) or a VSIX (no extension.vsixmanifest)")


# ---- OCI image: layout folder or docker save tar ----

class DirStore:
    def __init__(self, root):
        self.root = Path(root).resolve()

    def _path(self, name):
        p = self.root / name
        if not os.path.lexists(p):
            return None
        if p.is_symlink() or self.root not in p.resolve().parents:
            raise ValueError(f"{name}: symlink or path outside the layout, refused")
        return p

    def size(self, name):
        p = self._path(name)
        return p.stat().st_size if p else None

    def open(self, name):
        return self._path(name).open("rb")


class TarStore:
    def __init__(self, tf):
        self.tf = tf
        self.members = {m.name.removeprefix("./"): m for m in tf.getmembers()}

    def _member(self, name):
        m = self.members.get(name)
        if m and not m.isreg():
            raise ValueError(f"{name}: link or special file, refused")
        return m

    def size(self, name):
        m = self._member(name)
        return m.size if m else None

    def open(self, name):
        return self.tf.extractfile(self._member(name))


def blob_name(digest):
    if not DIGEST.match(digest or ""):
        raise ValueError(f"bad digest {digest!r}")
    return "blobs/{}/{}".format(*digest.split(":"))


def read_json(store, name):
    if store.size(name) is None:
        return None
    with store.open(name) as f:
        data = f.read(MAX_JSON + 1)
    if len(data) > MAX_JSON:
        raise ValueError(f"{name}: larger than {MAX_JSON} bytes, refused")
    return json.loads(data)


def config_info(cfg):
    if cfg is None:
        return {"note": "config blob is not in this package"}
    c = cfg.get("config") or {}
    out = {"os": cfg.get("os"), "architecture": cfg.get("architecture"),
           "entrypoint": c.get("Entrypoint"), "cmd": c.get("Cmd")}
    return {k: v for k, v in out.items() if v is not None}


def layer_info(store, name, want_files, **meta):
    layer = {"blob": name, **{k: v for k, v in meta.items() if v is not None}}
    size = store.size(name)
    if size is None:
        return {**layer, "note": f"blob {name} is not in this package"}
    layer.setdefault("size", size)
    if want_files:
        with store.open(name) as f:
            layer["files"], note = tar_files(f)
        if note:
            layer["files_note"] = note
    return layer


def oci_manifests(store, desc, want_files, depth=0):
    m = read_json(store, blob_name(desc["digest"]))
    if m is None:
        return [{"digest": desc["digest"], "note": "manifest blob is not in this package"}]
    if "manifests" in m:  # nested image index
        if depth >= 3:
            raise ValueError("image index nested too deep")
        return [x for d in m["manifests"] for x in oci_manifests(store, d, want_files, depth + 1)]
    p = desc.get("platform") or {}
    layers = [layer_info(store, blob_name(ly["digest"]), want_files, digest=ly["digest"],
                         size=ly.get("size"), media_type=ly.get("mediaType")) for ly in m["layers"]]
    return [{"digest": desc["digest"], "platform": "/".join(p[k] for k in ("os", "architecture", "variant") if k in p) or None,
             "config": config_info(read_json(store, blob_name(m["config"]["digest"]))), "layers": layers}]


def docker_manifests(store, entries, want_files):
    return [{"tags": e.get("RepoTags"), "config": config_info(read_json(store, e["Config"])),
             "layers": [layer_info(store, p, want_files) for p in e["Layers"]]} for e in entries]


def oci_info(store, want_files):
    index = read_json(store, "index.json")
    if index is not None:
        found = [m for d in index["manifests"] for m in oci_manifests(store, d, want_files)]
    else:
        docker = read_json(store, "manifest.json")
        if docker is None:
            raise ValueError("no index.json or manifest.json: not an OCI layout or a docker save tar")
        found = docker_manifests(store, docker, want_files)
    return {"type": "oci", "manifests": [{k: v for k, v in m.items() if v is not None} for m in found]}


# ---- detect and print ----

def inspect(path, want_files=False):
    p = Path(path)
    if p.is_dir():
        return oci_info(DirStore(p), want_files)
    with open(p, "rb") as f:
        head = f.read(8)
    if head == AR_MAGIC:
        return deb_info(p)
    if head[:2] == b"PK":
        return zip_info(p)
    try:
        tf = tarfile.open(p)
    except tarfile.ReadError:
        raise ValueError("not a .deb, a zip (wheel or VSIX), an image tar or a layout folder") from None
    with tf:
        return oci_info(TarStore(tf), want_files)


def clean(value):
    s = str(value)
    return s if s.isprintable() else s.encode("unicode_escape").decode("ascii")


def emit(value, depth=0):
    pad = "  " * depth
    if isinstance(value, dict):
        for k, v in value.items():
            if isinstance(v, (dict, list)) and v:
                print(f"{pad}{k}" + (f" ({len(v)})" if isinstance(v, list) else "") + ":")
                emit(v, depth + 1)
            else:
                print(f"{pad}{k}: {clean(v)}")
        return
    for item in value:
        if isinstance(item, dict) and "path" in item:
            size = "-" if item.get("size") is None else item["size"]
            link = f" -> {clean(item['target'])}" if "target" in item else ""
            print(f"{pad}{size:>10}  {clean(item['path'])}{link}")
        elif isinstance(item, dict):
            print(f"{pad}-")
            emit(item, depth + 1)
        else:
            print(f"{pad}- {clean(item)}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("package", help=".deb, wheel, VSIX, docker save tar, or OCI layout folder")
    ap.add_argument("--layer-files", action="store_true", help="OCI: also list the files in each layer")
    ap.add_argument("--json", action="store_true", help="print JSON instead of text")
    a = ap.parse_args()
    if not Path(a.package).exists():
        ap.error(f"not found: {a.package}")
    try:
        info = inspect(a.package, a.layer_files)
    except (ValueError, KeyError, TypeError, AttributeError, OSError, tarfile.TarError, zipfile.BadZipFile, ET.ParseError) as e:
        sys.exit(f"error: {type(e).__name__}: {e}")
    if a.json:
        print(json.dumps(info, indent=2))
    else:
        emit(info)


if __name__ == "__main__":
    main()
