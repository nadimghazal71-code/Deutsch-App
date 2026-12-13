"""Rebuild data/ from scratch: python pipeline/run_all.py

The Wiktionary step needs sources/external/kaikki-German.jsonl (1 GB); if it is
missing, the cached pipeline/out/wiktionary.json + noun_genders.json are reused.
"""
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent


def run(script):
    print(f"== {script}", flush=True)
    subprocess.run([sys.executable, "-X", "utf8", str(HERE / script)], cwd=HERE, check=True)


run("parse_local.py")
run("parse_goethe_b1.py")
if (ROOT / "sources/external/kaikki-German.jsonl").exists():
    run("filter_kaikki.py")
else:
    print("== filter_kaikki.py skipped (dump not present, using cached output)")
run("translations/merge.py")
run("build.py")
run("grammar_sentences.py")
