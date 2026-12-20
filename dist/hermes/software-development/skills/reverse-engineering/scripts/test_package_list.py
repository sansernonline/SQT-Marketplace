"""Run: python -I scripts/test_package_list.py   (builds tiny fixtures; runs nothing from them)"""
import glob
import hashlib
import io
import json
import os
import subprocess
import sys
import tarfile
import tempfile
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, "package_list.py")
CHECKS = 0


def check(cond, msg):
    global CHECKS
    if not cond:
        raise SystemExit("FAIL: " + msg)
    CHECKS += 1


def run(*args):
    p = subprocess.run([sys.executable, "-I", SCRIPT, *args], capture_output=True, text=True)
    return p.returncode, p.stdout, p.stderr


def info(*args):
    rc, out, err = run(*args, "--json")
    check(rc == 0, f"exit {rc}: {err}")
    return json.loads(out)


def make_tar(files, mode="w", links=None):
    buf = io.BytesIO()
    with tarfile.open(fileobj=buf, mode=mode) as tf:
        for name, data in files.items():
            ti = tarfile.TarInfo(name)
            ti.size = len(data)
            tf.addfile(ti, io.BytesIO(data))
        for name, target in (links or {}).items():
            ti = tarfile.TarInfo(name)
            ti.type, ti.linkname = tarfile.SYMTYPE, target
            tf.addfile(ti)
    return buf.getvalue()


def make_ar(members):
    out = b"!<arch>\n"
    for name, data in members:
        out += (name + "/").ljust(16).encode() + b"0".ljust(12) + b"0".ljust(6) + b"0".ljust(6)
        out += b"100644".ljust(8) + str(len(data)).ljust(10).encode() + b"`\n" + data
        out += b"\n" if len(data) % 2 else b""
    return out


def make_zip(path, files):
    with zipfile.ZipFile(path, "w") as zf:
        for name, data in files.items():
            zf.writestr(name, data)


def test_deb(d):
    control = b"Package: demo\nVersion: 1.2-3\nArchitecture: amd64\nDepends: libc6 (>= 2.31),\n libfoo1\nMaintainer: x\n"
    ctar = make_tar({"./control": control, "./postinst": b"#!/bin/sh\n", "./md5sums": b""}, "w:gz")
    dtar = make_tar({"./usr/bin/demo": b"ELF", "./usr/share/doc/demo/readme": b"hi"}, "w:xz", {"./usr/bin/d": "/etc/shadow"})
    p = os.path.join(d, "noext.bin")   # no .deb extension: detected by content
    with open(p, "wb") as f:
        f.write(make_ar([("debian-binary", b"2.0\n"), ("control.tar.gz", ctar), ("data.tar.xz", dtar)]))
    r = info(p)
    check(r["type"] == "deb", "deb type")
    check(r["control"] == {"Package": "demo", "Version": "1.2-3", "Architecture": "amd64",
                           "Depends": "libc6 (>= 2.31), libfoo1"}, f"deb control {r['control']}")
    check(r["maintainer_scripts"] == ["postinst"], "deb maintainer scripts")
    paths = {x["path"]: x for x in r["files"]}
    check("./usr/bin/demo" in paths and paths["./usr/bin/d"]["target"] == "/etc/shadow", "deb files and link target")
    check([m["path"] for m in r["members"]] == ["debian-binary", "control.tar.gz", "data.tar.xz"], "deb members")

    z = os.path.join(d, "zst.deb")     # unreadable data member: listed with a reason, control still read
    with open(z, "wb") as f:
        f.write(make_ar([("debian-binary", b"2.0\n"), ("control.tar.gz", ctar), ("data.tar.zst", b"\x28\xb5\x2f\xfd" + b"\0" * 20)]))
    r = info(z)
    check(r["control"]["Package"] == "demo" and any(m["path"] == "data.tar.zst" for m in r["members"]), "zst deb keeps going")
    check(any(n.startswith("data.tar.zst:") for n in r["notes"]), f"zst note {r.get('notes')}")

    t = os.path.join(d, "trunc.deb")
    with open(t, "wb") as f:
        f.write(make_ar([("debian-binary", b"2.0\n")])[:-2])
    rc, _, err = run(t)
    check(rc != 0 and "past the end" in err and "Traceback" not in err, "truncated deb: " + err)


def test_wheel(d):
    p = os.path.join(d, "demo.bin")
    record = "demo/__init__.py,sha256=x,10\ndemo-1.0.dist-info/METADATA,sha256=y,50\ndemo-1.0.dist-info/RECORD,,\n"
    make_zip(p, {"demo/__init__.py": "x = 1",
                 "demo-1.0.dist-info/METADATA": "Metadata-Version: 2.1\nName: demo\nVersion: 1.0\n\nbody\n",
                 "demo-1.0.dist-info/entry_points.txt": "[console_scripts]\ndemo = demo:main\n\n[x.y]\na = b:c\n",
                 "demo-1.0.dist-info/RECORD": record})
    r = info(p)
    check((r["type"], r["name"], r["version"]) == ("wheel", "demo", "1.0"), "wheel identity")
    check(r["entry_points"] == {"console_scripts": ["demo = demo:main"], "x.y": ["a = b:c"]}, "wheel entry points")
    check([f["path"] for f in r["files"]][0] == "demo/__init__.py" and r["files"][0]["size"] == 10 and r["files"][2]["size"] is None, "wheel RECORD")


def test_vsix(d):
    p = os.path.join(d, "ext.bin")
    manifest = ('<?xml version="1.0"?><PackageManifest xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011">'
                '<Metadata><Identity Language="en-US" Id="demo" Version="0.3.0" Publisher="acme"/></Metadata></PackageManifest>')
    make_zip(p, {"extension.vsixmanifest": manifest,
                 "extension/package.json": json.dumps({"main": "./out/ext.js", "activationEvents": ["onCommand:demo.run"]}),
                 "extension/out/ext.js": "1"})
    r = info(p)
    check(r["type"] == "vsix" and r["identity"]["Id"] == "demo" and r["identity"]["Publisher"] == "acme", "vsix identity")
    check(r["main"] == "./out/ext.js" and r["activationEvents"] == ["onCommand:demo.run"], "vsix package.json")
    check(len(r["files"]) == 3, "vsix files")

    evil = os.path.join(d, "evil.vsix")
    make_zip(evil, {"extension.vsixmanifest": '<!DOCTYPE x [<!ENTITY a "b">]><x/>'})
    rc, _, err = run(evil)
    check(rc != 0 and "DOCTYPE" in err, "vsix doctype refused")


def sha(data):
    return "sha256:" + hashlib.sha256(data).hexdigest()


def oci_blobs():
    layer1 = make_tar({"bin/app": b"ELF", "etc/conf": b"a"}, "w:gz")
    layer2 = make_tar({"opt/more": b"zz"})
    cfg = json.dumps({"os": "linux", "architecture": "arm64", "config": {"Entrypoint": ["/bin/app"], "Cmd": ["--serve"]}}).encode()
    layers = [layer1, layer2]
    manifest = json.dumps({"schemaVersion": 2, "config": {"digest": sha(cfg), "size": len(cfg)},
                           "layers": [{"digest": sha(x), "size": len(x), "mediaType": "application/vnd.oci.image.layer.v1.tar"} for x in layers]}).encode()
    index = json.dumps({"manifests": [{"digest": sha(manifest), "size": len(manifest),
                                       "platform": {"os": "linux", "architecture": "arm64"}}]}).encode()
    blobs = {sha(x): x for x in (*layers, cfg, manifest)}
    return index, blobs, layers


def check_oci(r, layers, with_files):
    m = r["manifests"][0]
    check(r["type"] == "oci" and m["platform"] == "linux/arm64", "oci manifest platform")
    check(m["config"] == {"os": "linux", "architecture": "arm64", "entrypoint": ["/bin/app"], "cmd": ["--serve"]}, f"oci config {m['config']}")
    check([ly["digest"] for ly in m["layers"]] == [sha(x) for x in layers] and m["layers"][0]["size"] == len(layers[0]), "oci layers")
    check(("files" in m["layers"][0]) == with_files, "oci layer files only when asked")
    if with_files:
        check({f["path"] for f in m["layers"][0]["files"]} == {"bin/app", "etc/conf"}, "oci gz layer files")
        check([f["path"] for f in m["layers"][1]["files"]] == ["opt/more"], "oci plain layer files")


def test_oci(d):
    index, blobs, layers = oci_blobs()
    root = os.path.join(d, "layout")
    os.makedirs(os.path.join(root, "blobs", "sha256"))
    with open(os.path.join(root, "index.json"), "wb") as f:
        f.write(index)
    for digest, data in blobs.items():
        with open(os.path.join(root, "blobs", "sha256", digest.split(":")[1]), "wb") as f:
            f.write(data)
    check_oci(info(root), layers, False)
    check_oci(info(root, "--layer-files"), layers, True)

    tar_path = os.path.join(d, "layout-image.bin")
    with open(tar_path, "wb") as f:
        f.write(make_tar({"index.json": index, **{"blobs/sha256/" + k.split(":")[1]: v for k, v in blobs.items()}}))
    check_oci(info(tar_path, "--layer-files"), layers, True)

    cfg_name = "abc123.json"
    cfg = blobs[next(k for k, v in blobs.items() if b"Entrypoint" in v)]
    saved = make_tar({"manifest.json": json.dumps([{"Config": cfg_name, "RepoTags": ["demo:1"], "Layers": ["l1/layer.tar", "l2/layer.tar"]}]).encode(),
                      cfg_name: cfg, "l1/layer.tar": layers[0], "l2/layer.tar": layers[1]})
    sp = os.path.join(d, "saved.bin")
    with open(sp, "wb") as f:
        f.write(saved)
    m = info(sp, "--layer-files")["manifests"][0]
    check(m["tags"] == ["demo:1"] and m["config"]["architecture"] == "arm64" and len(m["layers"][0]["files"]) == 2, "docker save tar")

    bad = os.path.join(d, "badlayer")
    os.makedirs(os.path.join(bad, "blobs", "sha256"))
    with open(os.path.join(bad, "index.json"), "wb") as f:
        f.write(index)
    for digest, data in blobs.items():
        junk = b"\x28\xb5\x2f\xfd" + b"\0" * 9 if digest == sha(layers[1]) else data
        with open(os.path.join(bad, "blobs", "sha256", digest.split(":")[1]), "wb") as f:
            f.write(junk)
    ly = info(bad, "--layer-files")["manifests"][0]["layers"]
    check("files" in ly[0] and ly[1]["files"] == [] and ly[1]["files_note"], "bad layer noted, others still listed")

    escape = os.path.join(d, "escape")
    os.makedirs(escape)
    with open(os.path.join(escape, "index.json"), "wb") as f:
        f.write(json.dumps({"manifests": [{"digest": "sha256:../../x"}]}).encode())
    rc, _, err = run(escape)
    check(rc != 0 and "bad digest" in err, "path traversal digest refused")

    rc, _, err = run(os.path.join(d, "layout", "blobs"))
    check(rc != 0 and "not an OCI layout" in err, "folder without index refused")


def test_misc(d):
    junk = os.path.join(d, "junk.bin")
    with open(junk, "wb") as f:
        f.write(b"hello, not a package at all" * 50)
    rc, _, err = run(junk)
    check(rc != 0 and "not a .deb" in err and "Traceback" not in err, "junk refused: " + err)
    plain = os.path.join(d, "plain.zip")
    make_zip(plain, {"a.txt": "x"})
    rc, _, err = run(plain)
    check(rc != 0 and "not a wheel" in err, "plain zip refused")
    rc, out, _ = run(os.path.join(d, "noext.bin"))
    check(rc == 0 and "type: deb" in out and "Package: demo" in out, "text output")


def test_real_wheel():
    roots = [os.path.join(os.environ.get("LOCALAPPDATA", ""), "pip", "cache"), os.path.expanduser("~/.cache/pip")]
    wheels = [w for r in roots for w in glob.glob(os.path.join(r, "**", "*.whl"), recursive=True)]
    wheels += glob.glob(os.path.join(os.path.dirname(os.__file__), "ensurepip", "_bundled", "*.whl"))
    if not wheels:
        print("note: no real wheel found on this machine; skipped")
        return
    w = min(wheels, key=os.path.getsize)
    r = info(w)
    check(r["type"] == "wheel" and r["name"] and r["version"] and r["files"], f"real wheel {w}")
    print(f"real wheel: {os.path.basename(w)} -> {r['name']} {r['version']}, {len(r['files'])} files")


def main():
    with tempfile.TemporaryDirectory() as d:
        for t in (test_deb, test_wheel, test_vsix, test_oci, test_misc):
            t(d)
    test_real_wheel()
    print(f"all {CHECKS} checks passed")


main()
