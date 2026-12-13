"""Stream the 1 GB kaikki.org German JSONL and keep a compact record for every
lemma that appears in one of our word lists."""
import json
import re
import sys
from pathlib import Path

from lemmas import clean, parse_goethe_head

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "sources/external/kaikki-German.jsonl"
OUT_DIR = ROOT / "pipeline/out"
OUT = OUT_DIR / "wiktionary.json"

KEEP_POS = {"noun", "verb", "adj", "adv", "prep", "conj", "pron", "det", "article", "num", "intj",
            "particle", "phrase", "name", "postp", "contraction", "prep_phrase", "adv_phrase"}
DROP_FORM_TAGS = {"diminutive", "alternative", "obsolete", "table-tags", "inflection-template", "class",
                  "archaic", "dated", "Ruhrdeutsch", "Berlinisch"}
GENDER = {"m": "der", "f": "die", "n": "das"}


def target_lemmas():
    words = set()
    for x in json.loads((OUT_DIR / "goethe_b1.json").read_text(encoding="utf-8")):
        p = parse_goethe_head(x["head"])
        words.add(p["lemma"])
        if p.get("feminine"):
            words.add(p["feminine"]["lemma"])
        words.add(clean(x["head"]))
    for name in ("a1", "a2", "b1_textbook", "most_used", "gcse"):
        for x in json.loads((OUT_DIR / f"{name}.json").read_text(encoding="utf-8")):
            words.add(clean(x["de"]))
    for x in json.loads((OUT_DIR / "case_verbs.json").read_text(encoding="utf-8")):
        words.add(clean(x["verb"]))
    return {w for w in words if w}


def compact(d):
    head = (d.get("head_templates") or [{}])[0].get("expansion", "")
    gender = None
    if d["pos"] == "noun":
        m = re.search(r"\s([mfn])(?:\s(?:or|,)\s([mfn]))?\s*(?:pl\b)?\s*(?:\(|$)", head)
        if m:
            gender = [GENDER[g] for g in m.groups() if g]
    forms = []
    for f in d.get("forms", []):
        tags = set(f.get("tags", []))
        if tags & DROP_FORM_TAGS or f["form"] in ("-", "no-table-tags"):
            continue
        forms.append([f["form"], sorted(tags)])
    senses = []
    for s in d.get("senses", []):
        if not s.get("glosses"):
            continue
        # drop pure inflection senses ('past participle of X', 'plural of Y'), but keep
        # derived ones like agent nouns ('worker') and feminine forms
        if s.get("form_of") and not ({"agent", "feminine"} & set(s.get("tags", []))) \
                and not s["glosses"][-1].startswith("female equivalent"):
            continue
        ex = [{"de": e["text"], "en": e.get("english") or e.get("translation")}
              for e in (s.get("examples") or []) if e.get("type") == "example" and (e.get("english") or e.get("translation"))]
        senses.append({"gloss": s["glosses"][-1], "tags": [t for t in s.get("tags", []) if t not in
                       ("masculine", "feminine", "neuter", "strong", "weak", "mixed")], "examples": ex[:2]})
    if not senses:
        return None
    ipa = next((s["ipa"] for s in d.get("sounds", []) if "ipa" in s), None)
    audio = [s.get("mp3_url") or s.get("ogg_url") for s in d.get("sounds", []) if s.get("mp3_url") or s.get("ogg_url")]
    return {"word": d["word"], "pos": d["pos"], "head": head, "gender": gender, "forms": forms,
            "senses": senses[:8], "ipa": ipa, "audio": audio[:2]}


def main():
    targets = target_lemmas()
    print(f"{len(targets)} target lemmas", file=sys.stderr)
    out, genders = {}, {}
    with SRC.open(encoding="utf-8") as f:
        for i, line in enumerate(f):
            d = json.loads(line)
            if d.get("pos") == "noun" and d.get("word") not in genders:
                # gender of every German noun, used to resolve compounds ('Vertragsnummer' -> Nummer -> die)
                head = (d.get("head_templates") or [{}])[0].get("expansion", "")
                m = re.search(r"\s([mfn])(?:\s(?:or|,)\s([mfn]))?\s*(?:pl\b)?\s*(?:\(|$)", head)
                if m:
                    genders[d["word"]] = GENDER[m.group(1)]
            if d.get("word") not in targets or d.get("pos") not in KEEP_POS:
                continue
            c = compact(d)
            if c:
                out.setdefault(d["word"], []).append(c)
            if i % 100000 == 0:
                print(f"  {i} lines, {len(out)} words", file=sys.stderr)
    OUT.write_text(json.dumps(out, ensure_ascii=False), encoding="utf-8")
    (OUT_DIR / "noun_genders.json").write_text(json.dumps(genders, ensure_ascii=False), encoding="utf-8")
    missing = sorted(targets - out.keys())
    (OUT_DIR / "wiktionary_missing.txt").write_text("\n".join(missing), encoding="utf-8")
    print(f"{len(out)} words kept, {len(missing)} missing -> {OUT}", file=sys.stderr)


if __name__ == "__main__":
    main()
