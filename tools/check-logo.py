"""Verify Delvane's pinned logo workflow and fail the build on SVG audit failures."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
SKILL = ROOT / ".design" / "logo-design"
LOCK = SKILL.parent / "logo-source.json"


def verify_install():
    lock = json.loads(LOCK.read_text(encoding="utf-8"))
    digest = hashlib.sha256()
    files = sorted((p.relative_to(SKILL).as_posix(), p) for p in SKILL.rglob("*")
                   if p.is_file() and "__pycache__" not in p.parts)
    for name, path in files:
        content = path.read_bytes().replace(b"\r\n", b"\n")
        digest.update(name.encode("utf-8") + b"\0" + hashlib.sha256(content).digest())
    if digest.hexdigest() != lock["sha256"] or len(files) != lock["files"]:
        raise SystemExit("The installed logo skill differs from the pinned distribution.")
    print(f"Verified {len(files)} skill files at {lock['revision'][:12]}.")


def audit(paths):
    if not paths:
        raise SystemExit("No logo concepts found to audit.")
    result = subprocess.run([sys.executable, "-B", str(SKILL / "scripts" / "svg_audit.py"),
                             "--json", *map(str, paths)], check=True, capture_output=True, encoding="utf-8")
    failures = []
    for item in json.loads(result.stdout):
        if "error" in item:
            failures.append(item["error"])
        for finding in item.get("findings", []):
            print(f"{Path(item['file']).name}: {finding['level']} {finding['code']} — {finding['message']}")
            if finding["level"] == "FAIL":
                failures.append(finding["code"])
    if failures:
        raise SystemExit("Logo audit failed: " + ", ".join(failures))
    print(f"Audited {len(paths)} SVG files.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("files", nargs="*", type=Path)
    args = parser.parse_args()
    verify_install()
    audit(args.files or sorted((ROOT / ".design" / "delvane-concepts").glob("*.svg")))

