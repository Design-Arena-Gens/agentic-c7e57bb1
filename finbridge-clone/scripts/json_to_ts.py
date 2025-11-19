import json
import sys
from pathlib import Path


def convert(json_path: Path):
    data = json.loads(json_path.read_text(encoding="utf-8"))
    ts_path = json_path.with_suffix(".ts")
    ts_content = "const data = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\nexport default data;\n"
    ts_path.write_text(ts_content, encoding="utf-8")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python json_to_ts.py <file1.json> [file2.json ...]")
        sys.exit(1)
    for arg in sys.argv[1:]:
        convert(Path(arg))
