"""Parse the official Goethe-Zertifikat B1 Wortliste (alphabetical section) into JSON.

Each page has two columns; each column has a headword area (left) and an
example area (right). Entries are separated by vertical gaps (~22pt) while
wrapped lines inside an entry are ~11pt apart.
"""
import json
import re
import sys
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "sources/external/Goethe-Zertifikat_B1_Wortliste.pdf"
OUT = ROOT / "pipeline/out/goethe_b1.json"

FIRST_PAGE, LAST_PAGE = 15, 101  # 0-based, alphabetical section
LINE_GAP = 14  # lines closer than this belong to the same block

# (headword x-range, example x-range) for left and right column
COLUMNS = [((0, 130), (130, 300)), ((300, 410), (410, 600))]


def page_lines(page):
    lines = []
    for b in page.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            text = "".join(s["text"] for s in l["spans"])
            if not text.strip():
                continue
            size = l["spans"][0]["size"]
            x0, y0 = l["bbox"][0], l["bbox"][1]
            if size < 7.5 or y0 < 70 or y0 > 780:  # headers, footers, letters
                continue
            if size > 10:  # big section letter "A"
                continue
            lines.append((y0, x0, text.rstrip()))
    return sorted(lines)


def blocks(lines):
    """Group (y, x, text) lines into blocks separated by vertical gaps."""
    out, cur, last_y = [], [], None
    for y, x, t in lines:
        if last_y is not None and y - last_y > LINE_GAP:
            out.append(cur)
            cur = []
        cur.append((y, x, t))
        last_y = y
    if cur:
        out.append(cur)
    return out


NEW_ENTRY_RE = re.compile(r"^((der|die|das)\s|[a-zäöüß]+(en|ern|eln|n), [a-zäöüß])")


def split_heads(block):
    """Occasionally two headwords sit close enough to form one block
    ('der Schirm, -e' directly above 'schlafen, schläft, ...'); split them."""
    out, cur = [], []
    for line in block:
        t = line[2].strip()
        if cur:
            prev = cur[-1][2].strip()
            fem = re.match(r"^die\s+(\S+)in,", t) and re.match(r"^der\s+", cur[0][2].strip())
            joined = " ".join(l[2].strip() for l in cur)
            # verb header 'einsteigen, steigt ein, stieg' still waiting for 'ein, ist eingestiegen'
            open_verb = re.match(r"^[^,]+, ", joined) and not re.search(r"\b(hat|ist)\s", joined) \
                and not re.match(r"^(der|die|das)\s", joined)
            if NEW_ENTRY_RE.match(t) and not fem and not open_verb and not prev.endswith((",", "→", "-", ":", "/")):
                out.append(cur)
                cur = []
        cur.append(line)
    if cur:
        out.append(cur)
    return out


def join_lines(texts):
    s = ""
    for t in texts:
        t = t.strip()
        prefix = re.search(r"(\w+)-$", s)
        same_prefix = prefix and t.lower().startswith(prefix.group(1).lower())  # 'über-' + 'übertreiben'
        if s.endswith("-") and t and t[0].islower() and not re.match(r"^(der|die|das) ", t) and not same_prefix:
            s = s[:-1] + t  # hyphenated line break
        elif s:
            s += " " + t
        else:
            s = t
    return re.sub(r"\s+", " ", s).strip()


def split_examples(block):
    """Numbered examples start with 'N. ' at the smaller x offset."""
    exs, cur = [], []
    for _, _, t in block:
        if re.match(r"^\d+\.\s", t.strip()) and cur:
            exs.append(cur)
            cur = []
        cur.append(t)
    if cur:
        exs.append(cur)
    return [re.sub(r"^\d+\.\s*", "", join_lines(e)) for e in exs]


def parse():
    doc = pymupdf.open(PDF)
    entries = []
    for pno in range(FIRST_PAGE, LAST_PAGE + 1):
        lines = page_lines(doc[pno])
        for (hx0, hx1), (ex0, ex1) in COLUMNS:
            head = [l for l in lines if hx0 <= l[1] < hx1]
            ex = [l for l in lines if ex0 <= l[1] < ex1]
            hblocks = [s for hb in blocks(head) for s in split_heads(hb)]
            eblocks = blocks(ex)
            col = [{"y": hb[0][0], "head": join_lines(t for _, _, t in hb),
                    "head_lines": [t.strip() for _, _, t in hb], "examples": [],
                    "page": pno + 1} for hb in hblocks]
            # cut example blocks wherever a new headword starts at the same height
            heads_y = [c["y"] for c in col]
            cut = []
            for eb in eblocks:
                cur = []
                for line in eb:
                    if cur and any(abs(line[0] - hy) <= 3 for hy in heads_y):
                        cut.append(cur)
                        cur = []
                    cur.append(line)
                cut.append(cur)
            for eb in cut:
                y = eb[0][0]
                # attach to headword block starting nearest (examples start ~2pt above)
                best = min(col, key=lambda c: abs(c["y"] - y), default=None)
                if best is None or abs(best["y"] - y) > 12:
                    # orphan example block: continuation from previous entry
                    prev = [c for c in col if c["y"] < y]
                    best = prev[-1] if prev else (entries[-1] if entries else None)
                if best is not None:
                    best["examples"].extend(split_examples(eb))
            for c in col:
                del c["y"]
                entries.append(c)
    return entries


if __name__ == "__main__":
    OUT.parent.mkdir(parents=True, exist_ok=True)
    entries = parse()
    OUT.write_text(json.dumps(entries, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{len(entries)} entries -> {OUT}", file=sys.stderr)
