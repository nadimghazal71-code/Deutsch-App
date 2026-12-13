"""Parse the locally collected vocabulary PDFs into JSON using span coordinates.

Plain text extraction scrambles columns in several of these files, so every
table is rebuilt from (y, x) positions: lines in the key column are row
anchors, and text from the other columns is attached to the nearest anchor.
"""
import json
import re
import sys
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "sources/pdf"
OUT = ROOT / "pipeline/out"


def spans(page):
    for b in page.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            for s in l["spans"]:
                t = s["text"].strip()
                if t:
                    yield {"y": (s["bbox"][1] + s["bbox"][3]) / 2, "x": s["bbox"][0],
                           "size": s["size"], "bold": "Bold" in s["font"], "text": t}


def table(page, bounds, keep=lambda s: True, max_dist=12):
    """bounds: list of column start x values (ascending). Returns list of rows (lists of str)."""
    def col(x):
        i = 0
        for j, b in enumerate(bounds):
            if x >= b:
                i = j
        return i

    ss = [s for s in spans(page) if keep(s)]
    # merge spans on the same line & column
    cells = {}
    for s in ss:
        key = (round(s["y"]), col(s["x"]))
        cells.setdefault(key, []).append(s)
    lines = [(y, c, " ".join(t["text"] for t in sorted(v, key=lambda t: t["x"])))
             for (y, c), v in cells.items()]
    anchors = sorted([l for l in lines if l[1] == 0], key=lambda l: l[0])
    rows = [[a[2]] + [[] for _ in bounds[1:]] for a in anchors]
    for y, c, t in sorted(lines):
        if c == 0 or not anchors:
            continue
        i = min(range(len(anchors)), key=lambda i: abs(anchors[i][0] - y))
        if abs(anchors[i][0] - y) <= max_dist:
            rows[i][c].append(t)
    return [[r[0]] + [" ".join(c) for c in r[1:]] for r in rows]


def fix(t):
    return re.sub(r"\s+", " ", t.replace("–", "-").replace("—", "-")).strip()


# ---------------------------------------------------------------- A1
def parse_a1():
    doc = pymupdf.open(PDF / "A1_Wortliste_DE_EN.pdf")
    out, group = [], None
    for p in doc:
        for s in spans(p):
            if 12 < s["size"] < 14:
                group = s["text"]
            if s["size"] > 16 and s["text"].startswith("Alphabetical"):
                group = None
        for de, en in table(p, [0, 280], keep=lambda s: 9 < s["size"] < 11):
            de, en = fix(de), fix(en)
            if de in ("Deutsch",) or re.match(r"^- [A-ZÄÖÜ] -$", de) or not en:
                continue
            out.append({"de": de, "en": en, "group": group})
    return out


# ---------------------------------------------------------------- A2
def parse_a2():
    doc = pymupdf.open(PDF / "Goethe_A2_Vocabulary.pdf")
    out = []
    for p in doc:
        for de, art, pos, en, p2 in table(p, [0, 190, 225, 295, 455], keep=lambda s: s["size"] < 9 and not s["bold"]):
            de, en = fix(de), fix(en)
            if not en:
                continue
            p2 = fix(p2)
            out.append({"de": de, "article": fix(art) or None, "pos": fix(pos).replace(" ", ""),
                        "en": en, "partizip2": None if p2 in ("-", "") else p2})
    return out


# ---------------------------------------------------------------- B1 textbook list
def parse_b1_textbook():
    doc = pymupdf.open(PDF / "Wortschatzliste_B1_DE-EN.pdf")
    out = []
    for p in doc:
        for de, en, lek in table(p, [0, 205, 490], keep=lambda s: s["size"] < 10 and not s["bold"]):
            de, en = fix(de), fix(en)
            if not en or not re.match(r"^L\d+$", lek.strip()):
                continue
            out.append({"de": de, "en": en, "lesson": lek.strip()})
    return out


# ---------------------------------------------------------------- frequency dictionary
POS_ORDER = [("noun", 1781), ("verb", 1054), ("adjective", 648), ("adverb", 253)]


def parse_most_used():
    doc = pymupdf.open(PDF / "Most-Used German.pdf")
    rows, plurals = [], []
    for i, p in enumerate(doc):
        if i == 0:
            continue
        tab = table(p, [0, 340], keep=lambda s: s["size"] > 13.5, max_dist=6)
        for de, en in tab:
            de, en = fix(de), fix(en)
            if not en or re.match(r"^(der|die|das)(/(der|die|das))*$", de):
                continue  # skip the article-only gender list (pages ~190-279)
            if re.match(r"^(der|die|das)\b", en):  # plural section: "das Feld | die Felder"
                plurals.append({"de": de, "plural": en})
            else:
                rows.append({"de": de, "en": en})
    # POS by section order (the transcript lists nouns, verbs, adjectives, adverbs)
    out, k = [], 0
    for pos, n in POS_ORDER:
        for rank, r in enumerate(rows[k:k + n], 1):
            out.append({**r, "pos": pos, "rank": rank})
        k += n
    if k != len(rows):
        print(f"  most-used: expected {k} rows, got {len(rows)}", file=sys.stderr)
    return out, plurals


# ---------------------------------------------------------------- GCSE topic list
def parse_gcse():
    doc = pymupdf.open(PDF / "vocabulary-list-by-topic.pdf")
    out, topic, tier = [], "General", None
    for i, p in enumerate(doc):
        if i < 4:
            continue
        for s in spans(p):
            if s["size"] > 20 and s["text"].startswith("Topic Area"):
                topic = s["text"].split(":", 1)[1].strip()
        for de, en in table(p, [0, 330], keep=lambda s: 10 < s["size"] < 12 and not s["bold"], max_dist=4):
            de, en = fix(de), fix(en)
            if en and de:
                out.append({"de": de, "en": en, "topic": topic})
    return out


# ---------------------------------------------------------------- verbs + case (Five Minute German)
def parse_case_verbs():
    out = []
    doc = pymupdf.open(PDF / "List-of-Verbs-with-Dativ.pdf")
    for p in doc:
        for row in table(p, [0, 115, 190, 270, 415], keep=lambda s: s["y"] > 170, max_dist=20):
            lvl, verb, en = fix(row[0]), fix(row[1]), fix(row[2])
            if re.match(r"^[ABC][12]$", lvl) and verb:
                out.append({"verb": verb, "case": "Dativ", "en": en, "level": lvl})
    doc = pymupdf.open(PDF / "List-of-Verbs-with-Akkusativ.pdf")
    for p in doc:
        for row in table(p, [0, 150, 280], keep=lambda s: s["y"] > 175 and s["x"] < 280, max_dist=10):
            verb, en = fix(row[0]), fix(row[1])
            if verb and en.startswith("to"):
                out.append({"verb": verb, "case": "Akkusativ", "en": en})
    return out


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    most, plurals = parse_most_used()
    results = {
        "a1": parse_a1(), "a2": parse_a2(), "b1_textbook": parse_b1_textbook(),
        "most_used": most, "most_used_plurals": plurals, "gcse": parse_gcse(),
        "case_verbs": parse_case_verbs(),
    }
    for name, data in results.items():
        (OUT / f"{name}.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"{name}: {len(data)}", file=sys.stderr)
