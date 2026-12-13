"""Merge all parsed sources into the app's word database.

Outputs (in data/):
  words.json  - one record per learnable word, ordered by study queue
  forms.json  - conjugation / declension / comparison tables keyed by word id
  meta.json   - counts, build date, source attributions
"""
import json
import math
import re
import sys
from collections import Counter, defaultdict
from datetime import date
from pathlib import Path

from lemmas import clean, parse_goethe_head

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "pipeline/out"
DATA = ROOT / "data"
TATOEBA = ROOT / "sources/external/deu.txt"

POS_MAP = {"noun": "noun", "verb": "verb", "adj": "adj", "adv": "adv", "prep": "prep", "conj": "conj",
           "pron": "pron", "det": "det", "article": "det", "num": "num", "intj": "intj",
           "particle": "particle", "phrase": "phrase", "prep_phrase": "phrase", "adv_phrase": "phrase",
           "contraction": "prep", "postp": "prep"}
LIST_POS = {"Substantiv": "noun", "Verb": "verb", "Adjektiv": "adj", "Adverb": "adv", "Präposition": "prep",
            "Konjunktion": "conj", "Pronomen": "pron", "noun": "noun", "verb": "verb", "adjective": "adj",
            "adverb": "adv"}
BAD_SENSE_TAGS = {"obsolete", "archaic", "dated", "rare", "historical", "nonstandard", "misspelling"}
WORD_RE = re.compile(r"[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*")


def load(name):
    return json.loads((OUT / f"{name}.json").read_text(encoding="utf-8"))


def article_of(de):
    m = re.match(r"^(der|die|das)\s", de.strip())
    return m.group(1) if m else None


# ------------------------------------------------------------------ sources
goethe = load("goethe_b1")
wikt = load("wiktionary")
noun_genders = load("noun_genders")
lists = {n: load(n) for n in ("a1", "a2", "b1_textbook", "most_used", "gcse", "case_verbs", "most_used_plurals")}

by = defaultdict(dict)  # list name -> clean lemma -> record
for name in ("a1", "a2", "b1_textbook", "most_used", "gcse"):
    for r in lists[name]:
        by[name].setdefault(clean(r["de"]), r)
# hand-made English translations of the Goethe example sentences (pipeline/translations/merge.py)
_gen = ROOT / "pipeline/translations/goethe_en.json"
goethe_en = json.loads(_gen.read_text(encoding="utf-8")) if _gen.exists() else {}
overrides = json.loads((ROOT / "pipeline/overrides.json").read_text(encoding="utf-8")) \
    if (ROOT / "pipeline/overrides.json").exists() else {}
known_nouns = {}  # lemma -> article, from the learner lists themselves
known_plural_only = {"Kosten", "Daten", "Leute", "Eltern", "Ferien"}
for x in goethe:
    p = parse_goethe_head(x["head"])
    if p.get("article"):
        known_nouns[p["lemma"]] = p["article"]
    if p.get("plural_only"):
        known_plural_only.add(p["lemma"])
for name in ("a1", "most_used"):
    for r in lists[name]:
        m = re.match(r"^(der|die|das)\s+(\S+)", r["de"])
        if m:
            known_nouns.setdefault(clean(r["de"]), m.group(1))
case_of = {clean(r["verb"]): r["case"] for r in lists["case_verbs"]}
plural_of = {clean(r["de"]): re.sub(r"^die\s+", "", r["plural"]) for r in lists["most_used_plurals"]}


# ------------------------------------------------------------------ wiktionary helpers
def wikt_entry(lemma, pos=None):
    entries = [e for e in wikt.get(lemma, []) if e["pos"] != "name"]
    # ignore entries whose every sense is obsolete/archaic/...
    entries = [e for e in entries if any(not set(s["tags"]) & BAD_SENSE_TAGS for s in e["senses"])] or entries
    if not entries:
        return None
    if pos:
        for e in entries:
            if POS_MAP.get(e["pos"]) == pos:
                return e
    if not re.search(r"(en|ern|eln)$", lemma) or lemma[:1].isupper():
        entries = sorted(entries, key=lambda e: e["pos"] == "verb")  # stable: non-verbs first
    return entries[0]


def compound_article(word):
    """German compounds take the gender of their last part: find the longest known noun suffix."""
    if word in noun_genders:
        return noun_genders[word], None
    tails = [word[i:].capitalize() for i in range(3, len(word) - 2)]  # longest first
    for tail in tails:
        # longest match wins; unknown (non-list) nouns must be long to avoid rare short
        # words hijacking the split ('Einsteigezeit' -> Zeit, not Gezeit; 'Bilanzbuchhalter' -> Buchhalter)
        if tail in known_nouns:
            return known_nouns[tail], tail
        if len(tail) >= 7 and tail in noun_genders:
            return noun_genders[tail], tail
    return None, None


def form(e, *tags, exact=False):
    want = set(tags)
    for f, t in e["forms"]:
        t = set(t)
        if (t == want) if exact else want <= t:
            return f
    return None


def clean_gloss(g, lemma):
    g = re.sub(r"\s*\((male|masculine) or of unspecified gender\)", "", g)
    g = re.sub(r"^agent noun of \S+[;:,]\s*", "", g)
    g = re.sub(r"\s*see usage notes?\.?$", "", g)
    m = re.match(r"^female equivalent of ([^\s;:,(]+)(?:\s*\(“(.+?)”\))?[;:,]?\s*(.*)$", g)
    if m:
        base = m.group(1)
        if m.group(3):
            return m.group(3)
        if m.group(2):
            return f"{m.group(2)} (female)"
        be = wikt_entry(base, "noun")
        if be:
            return f"{clean_gloss(be['senses'][0]['gloss'], base)} (female)"
        return f"female {base}"
    return g.strip()


def wikt_glosses(e, lemma, n=4):
    out = []
    for s in e["senses"]:
        if set(s["tags"]) & BAD_SENSE_TAGS:
            continue
        g = clean_gloss(s["gloss"], lemma)
        if g and g not in out and not re.match(r"^(strong|weak|mixed) ", g):
            out.append(g)
        if len(out) >= n:
            break
    return out


PERSONS = [("first-person", "singular"), ("second-person", "singular"), ("third-person", "singular"),
           ("first-person", "plural"), ("second-person", "plural"), ("third-person", "plural")]


def verb_tables(e):
    def row(*mood):
        return [form(e, p, n, *mood) for p, n in PERSONS]
    t = {
        "present": row("indicative", "present"),
        "preterite": row("indicative", "preterite"),
        "subj1": row("subjunctive-i"),
        "subj2": row("subjunctive-ii"),
        "imperative": [form(e, "imperative", "second-person", "singular"), form(e, "imperative", "plural", "second-person")],
        "pp": form(e, "participle", "past"),
        "zu": form(e, "infinitive-zu"),
    }
    return t if any(t["present"]) else None


CASES = ["nominative", "genitive", "dative", "accusative"]


def noun_table(e):
    sg = [form(e, c, "singular") for c in CASES]
    pl = [form(e, c, "plural") for c in CASES]
    return {"sg": sg, "pl": pl} if any(sg) else None


# ------------------------------------------------------------------ Tatoeba index
def load_tatoeba():
    sents, seen = [], {}
    for line in TATOEBA.open(encoding="utf-8"):
        en, de, attr = line.rstrip("\n").split("\t")
        if de in seen:
            continue
        ids = re.findall(r"#(\d+)", attr)
        seen[de] = len(sents)
        sents.append({"de": de, "en": en, "id": int(ids[1]) if len(ids) > 1 else None})
    index = defaultdict(set)
    tok_count = Counter()
    for i, s in enumerate(sents):
        toks = WORD_RE.findall(s["de"])
        s["n"] = len(toks)
        for t in set(toks):
            index[t].add(i)
        tok_count.update(toks)
    return sents, index, tok_count


def sentence_ids(forms, index, capital_ok, sents):
    hits = set()
    for f in forms:
        parts = f.split()
        if len(parts) == 2:
            # separable verb form 'geht zu': the particle must close the clause
            first = re.escape(parts[0])
            if capital_ok:  # capitalized only at sentence start ('Fährt er ab?'), never a noun like 'Fahren'
                first = f"(?:{first}|^{re.escape(parts[0].capitalize())})"
            rx = re.compile(r"(?:^|\b)" + first + r"\b[^.,;:!?]*\s" + re.escape(parts[1]) + r"\s*[.,;:!?\"“”]")
            cand = index.get(parts[0], set()) | (index.get(parts[0].capitalize(), set()) if capital_ok else set())
            cand = cand & index.get(parts[1], set())
            hits |= {i for i in cand if rx.search(sents[i]["de"])}
            continue
        variants = [parts]
        if capital_ok:
            variants.append([parts[0][:1].upper() + parts[0][1:]] + parts[1:])
        for v in variants:
            sets = [index.get(p, set()) for p in v]
            if sets and all(sets):
                hits |= set.intersection(*sets) if len(sets) > 1 else sets[0]
    return hits


# ------------------------------------------------------------------ build
def main():
    print("loading Tatoeba...", file=sys.stderr)
    sents, index, tok_count = load_tatoeba()
    for s in sents:  # higher = made of more common words = easier example
        toks = WORD_RE.findall(s["de"])
        s["ease"] = sum(math.log(tok_count[t] + 1) for t in toks) / max(len(toks), 1)

    words = []
    seen_ids = Counter()

    def add(lemma, source, g=None):
        base = re.sub(r"[^a-z0-9äöüß]+", "-", lemma.lower()).strip("-") or "x"
        seen_ids[base] += 1
        wid = base if seen_ids[base] == 1 else f"{base}-{seen_ids[base]}"
        w = {"id": wid, "de": lemma, "source": source, "g": g}
        words.append(w)
        return w

    goethe_lemmas = set()
    for x in goethe:
        p = parse_goethe_head(x["head"])
        if not p["lemma"]:
            continue
        w = add(p["lemma"], "goethe_b1", {**p, "examples": x["examples"], "page": x["page"]})
        goethe_lemmas.add(clean(x["head"]))
        goethe_lemmas.add(p["lemma"])
    for name in ("b1_textbook", "a2", "a1", "most_used"):
        for lemma, r in by[name].items():
            if lemma and lemma not in goethe_lemmas:
                goethe_lemmas.add(lemma)
                add(lemma, name)

    all_lemmas = {w["de"] for w in words}
    forms_out = {}
    for w in words:
        lemma, g = w["de"], w.get("g") or {}
        pos = g.get("pos")
        for name in ("a2", "most_used"):
            r = by[name].get(lemma)
            if not pos and r and r.get("pos") in LIST_POS:
                pos = LIST_POS[r["pos"]]
        art = g.get("article") or next((article_of(by[n][lemma]["de"]) for n in ("a1", "most_used")
                                        if lemma in by[n] and article_of(by[n][lemma]["de"])), None)
        if not art and lemma in by["a2"]:
            art = by["a2"][lemma].get("article")
        if art and not pos:
            pos = "noun"
        e = wikt_entry(lemma, pos)
        if e and not pos:
            pos = POS_MAP.get(e["pos"], "other")
        if lemma.endswith("-") or lemma.startswith("-"):
            pos = "affix"
        if not art and pos == "noun" and e and e.get("gender"):
            art = e["gender"][0]
        if not art and (pos in (None, "noun")) and lemma[:1].isupper() and " " not in lemma:
            art, head_noun = compound_article(lemma)  # 'Vertragsnummer' -> die (Nummer)
            if art:
                pos = "noun"
                w["compoundOf"] = head_noun
                if head_noun in known_plural_only:
                    art, w["pluralOnly"] = "die", True
        w["pos"] = pos or "other"
        if art:
            w["article"] = art

        # English
        curated = [by[n][lemma]["en"] for n in ("b1_textbook", "a2", "a1", "most_used", "gcse") if lemma in by[n]]
        wg = wikt_glosses(e, lemma) if e else []
        w["en"] = curated[0] if curated else (wg[0] if wg else None)
        w["senses"] = wg

        # grammar details
        if w["pos"] == "noun":
            pl = g.get("plural")
            if pl is None and e:
                pl = form(e, "plural", exact=True)
            if pl is None:
                pl = plural_of.get(lemma)
            if g.get("plural_only"):
                w["pluralOnly"] = True
            elif pl:
                w["plural"] = pl
            if g.get("feminine"):
                w["feminine"] = g["feminine"]
            if e:
                gen = form(e, "genitive", exact=True)
                if gen:
                    w["genitive"] = gen
                t = noun_table(e)
                if t:
                    forms_out[w["id"]] = {"noun": t}
        elif w["pos"] == "verb":
            v = dict(g.get("verb") or {})
            if e:
                v.setdefault("pres3", form(e, "present", "singular", "third-person"))
                v.setdefault("prat", form(e, "past", exact=True) or form(e, "indicative", "preterite", "singular", "third-person"))
                v.setdefault("pp", form(e, "participle", "past"))
                if "aux" not in v:
                    auxes = sorted({f for f, t in e["forms"] if t == ["auxiliary"] and f in ("haben", "sein")})
                    v["aux"] = "/".join("hat" if a == "haben" else "ist" for a in auxes) or None
                head = e["head"]
                v["strong"] = bool(re.search(r"\b(strong|irregular|mixed)\b", head))
                tables = verb_tables(e)
                if tables:
                    forms_out[w["id"]] = {"verb": tables}
                v["transitive"] = any("transitive" in s["tags"] for s in e["senses"])
            v["separable"] = bool(v.get("pres3") and " " in v["pres3"].replace(" sich", "").strip())
            if lemma in case_of:
                v["case"] = case_of[lemma]
            if g.get("reflexive"):
                v["reflexive"] = g["reflexive"]
            w["verb"] = {k: val for k, val in v.items() if val not in (None, False)}
        elif w["pos"] == "adj" and e:
            comp, sup = form(e, "comparative", exact=True), form(e, "superlative", exact=True)
            if comp:
                w["adj"] = {"comp": comp, "sup": sup}

        # level
        in_a1, in_a2 = lemma in by["a1"], lemma in by["a2"]
        if in_a1:
            w["level"] = "A1"
        elif in_a2:
            w["level"] = "A2"
        elif w["source"] in ("goethe_b1", "b1_textbook"):
            w["level"] = "B1"
        else:
            w["level"] = "B2+"
        w["lists"] = [n for n in ("a1", "a2", "b1_textbook", "most_used", "gcse") if lemma in by[n]]
        if w["source"] == "goethe_b1":
            w["lists"].insert(0, "goethe_b1")
        if lemma in by["b1_textbook"]:
            w["lesson"] = by["b1_textbook"][lemma]["lesson"]
        if lemma in by["gcse"]:
            w["topic"] = by["gcse"][lemma]["topic"]
        if lemma in by["most_used"]:
            w["freqRank"] = by["most_used"][lemma]["rank"]
        if g.get("regions"):
            w["regions"] = g["regions"]
        if g.get("see"):
            w["see"] = g["see"]
        if g.get("raw") and g["raw"] != lemma:
            w["display"] = g["raw"]
        if e:
            if e.get("ipa"):
                w["ipa"] = e["ipa"]
            if e.get("audio"):
                w["audio"] = e["audio"][0]

        # examples + frequency
        exs = [{"de": s, "en": goethe_en.get(s), "src": "goethe"} for s in g.get("examples", [])]
        exs = [{k: v for k, v in x.items() if v is not None} for x in exs]
        if e:
            for s in e["senses"]:
                for x in s["examples"]:
                    if len(WORD_RE.findall(x["de"])) <= 16:
                        exs.append({"de": x["de"], "en": x["en"], "src": "wiktionary"})
        match_forms = {lemma}
        if e:
            match_forms |= {f for f, t in e["forms"] if f and "multiword-construction" not in t
                            and f not in ("haben", "sein", "haben or sein") and len(f.split()) <= 2
                            and not (f in all_lemmas and f != lemma)}  # 'sicher' is its own word, not a form of 'sichern'
        if w.get("plural"):
            match_forms.add(w["plural"])
        hits = sentence_ids(match_forms, index, w["pos"] != "noun", sents)
        w["tatoeba"] = len(hits)
        good = [sents[i] for i in hits if 4 <= sents[i]["n"] <= 12]
        good.sort(key=lambda s: -s["ease"])
        tat = [{"de": s["de"], "en": s["en"], "src": "tatoeba", "tid": s["id"]} for s in good[:3]]
        # balanced mix: up to 3 Goethe, 2 Wiktionary, then Tatoeba to fill 6
        goe = [x for x in exs if x["src"] == "goethe"][:3]
        wik = [x for x in exs if x["src"] == "wiktionary"][:2]
        w["examples"] = (goe + wik + tat)[:6]
        if lemma in overrides:  # hand-written fixes (pipeline/overrides.json) win
            w.update(overrides[lemma])
        del w["g"]

    # ---------------------------------------------------------- study order
    LEVEL_ORDER = {"B1": 0, "B2+": 1, "A2": 2, "A1": 3}
    SRC_ORDER = {"goethe_b1": 0, "b1_textbook": 1}

    def queue_key(w):
        skip = w["pos"] in ("affix",) or not w.get("en")
        # Swiss words are wanted (user lives with CH German); only Austria-only words go to the back
        regional = bool(w.get("regions")) and not ({"D", "CH"} & set(w["regions"]))
        return (skip, LEVEL_ORDER[w["level"]], regional, SRC_ORDER.get(w["source"], 2), -w["tatoeba"])

    words.sort(key=queue_key)
    for i, w in enumerate(words):
        w["order"] = i

    DATA.mkdir(exist_ok=True)
    (DATA / "words.json").write_text(json.dumps(words, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (DATA / "forms.json").write_text(json.dumps(forms_out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    levels = Counter(w["level"] for w in words)
    meta = {
        "built": date.today().isoformat(),
        "counts": {"words": len(words), **{f"level_{k}": v for k, v in levels.items()},
                   "no_english": sum(1 for w in words if not w.get("en")),
                   "with_audio": sum(1 for w in words if w.get("audio"))},
        "attribution": [
            "Goethe-Zertifikat B1 Wortliste © Goethe-Institut / ÖSD (personal study use)",
            "Wiktionary data via kaikki.org (wiktextract), CC BY-SA 4.0",
            "Example sentences from Tatoeba (tatoeba.org), CC BY 2.0 FR; via manythings.org",
            "Audio from Wikimedia Commons (licenses per file)",
            "A Frequency Dictionary of German (Routledge) transcript; Five Minute German sheets; OCR GCSE list",
        ],
    }
    (DATA / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps(meta["counts"], indent=1), file=sys.stderr)


if __name__ == "__main__":
    main()
