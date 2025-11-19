import json
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
RU_PATH = BASE / "ru.json"
OUT_PATH = BASE / "src" / "locales"

CACHE = {}
SKIP_KEYS = {"href", "target", "email", "phonePrimary", "phoneSecondary", "brand"}


def translate_text(text: str, target: str) -> str:
    key = (text, target)
    if key in CACHE:
        return CACHE[key]
    query = urllib.parse.quote(text)
    url = (
        "https://translate.googleapis.com/translate_a/single"
        f"?client=gtx&sl=ru&tl={target}&dt=t&q={query}"
    )
    with urllib.request.urlopen(url) as response:
        data = json.loads(response.read().decode("utf-8"))
    translated = "".join(segment[0] for segment in data[0])
    CACHE[key] = translated
    time.sleep(0.2)
    return translated


def walk(value, target: str, key: str | None = None):
    if isinstance(value, str):
        if key in SKIP_KEYS:
            return value
        return translate_text(value, target)
    if isinstance(value, list):
        return [walk(item, target) for item in value]
    if isinstance(value, dict):
        return {k: walk(item, target, k) for k, item in value.items()}
    return value


def main():
    target = sys.argv[1]
    with RU_PATH.open("r", encoding="utf-8") as f:
        ru_data = json.load(f)
    translated = walk(ru_data, target)
    suffix = "en" if target == "en" else "uz"
    out_file = OUT_PATH / f"{suffix}.json"
    out_file.write_text(json.dumps(translated, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python translate.py <target>")
        sys.exit(1)
    main()
