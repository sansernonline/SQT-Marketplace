import struct
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))  # -I drops the script dir
import unity_il2cpp_info as m  # noqa: E402

SCRIPT = Path(m.__file__)


def make_metadata(version, magic=m.MAGIC):
    buf = bytearray(300)
    struct.pack_into("<II", buf, 0, magic, version)
    struct.pack_into("<II", buf, 24, 256, 16)
    buf[260:279] = b"Assembly-CSharp.dll"
    return bytes(buf)


def run_cli(data, *flags):
    with tempfile.TemporaryDirectory() as d:
        f = Path(d) / "global-metadata.dat"
        f.write_bytes(data)
        return subprocess.run([sys.executable, "-I", str(SCRIPT), str(f), *flags], capture_output=True, text=True)


class InspectMetadataTest(unittest.TestCase):
    def test_should_print_table_offsets_when_version_known(self):
        info = m.inspect_metadata(make_metadata(29))

        self.assertEqual(info["string_table"], {"offset": 256, "size": 16})

    def test_should_refuse_when_version_unknown(self):
        with self.assertRaises(m.UnsupportedVersion):
            m.inspect_metadata(make_metadata(99))

    def test_should_exit_3_and_name_version_and_supported_list_when_version_unknown(self):
        r = run_cli(make_metadata(99))

        self.assertEqual(r.returncode, 3)
        self.assertIn("99", r.stderr)
        self.assertIn("23-31", r.stderr)

    def test_should_skip_tables_when_forced_on_unknown_version(self):
        r = run_cli(make_metadata(99), "--force", "--json")

        self.assertEqual(r.returncode, 0)
        self.assertIn('"il2cpp_version": 99', r.stdout)
        self.assertIn("Assembly-CSharp.dll", r.stdout)
        self.assertNotIn("string_table", r.stdout)

    def test_should_reject_bad_magic(self):
        with self.assertRaises(ValueError):
            m.inspect_metadata(make_metadata(29, magic=0x12345678))

    def test_should_exit_2_without_traceback_when_file_is_not_metadata(self):
        for data in (b"\x00" * 5000, b"short"):
            r = run_cli(data)

            self.assertEqual(r.returncode, 2)
            self.assertIn("error:", r.stderr)
            self.assertNotIn("Traceback", r.stderr)


if __name__ == "__main__":
    unittest.main()
