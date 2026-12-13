"""Headword parsing shared by the pipeline scripts."""
import re

ARTICLES = {"der": "m", "die": "f", "das": "n"}
UMLAUT = {"a": "ä", "o": "ö", "u": "ü", "A": "Ä", "O": "Ö", "U": "Ü"}
REGION_RE = re.compile(r"\((?:D|A|CH)(?:,\s*(?:D|A|CH))*\)")


def strip_region(s):
    """Remove '(A) →D, CH: Aprikose' style regional notes; return (text, regions, see)."""
    regions, see = [], None
    m = re.search(r"→\s*(.*)$", s)
    if m:
        see = m.group(1).strip()
        s = s[:m.start()]
    for r in REGION_RE.findall(s):
        regions += re.findall(r"D|A|CH", r)
    s = REGION_RE.sub("", s)
    return re.sub(r"\s+", " ", s).strip(" ,;"), regions, see


def apply_plural(noun, pattern):
    """'Abfall' + '¨-e' -> 'Abfälle'; '-' -> same; '-n' -> 'Ampeln'; full forms pass through."""
    pattern = pattern.strip()
    if pattern in ("-", ""):
        return noun
    if not pattern.startswith(("-", "¨")):
        return pattern  # irregular plural written in full, e.g. 'Risiken'
    umlaut = "¨" in pattern
    suffix = pattern.replace("¨", "").lstrip("-")
    stem = noun
    if umlaut:
        m = re.search(r"(au|[aouAOU])(?=[^aeiouäöüAEIOUÄÖÜ]*(e[lnr]?|chen|lein)?$)", stem)
        if m:
            rep = "äu" if m.group(1) == "au" else UMLAUT[m.group(1)]
            stem = stem[:m.start()] + rep + stem[m.end():]
    return stem + suffix


def clean(de):
    """Reduce a list headword to a bare lemma ('die Adresse, -en' -> 'Adresse')."""
    s, _, _ = strip_region(de)
    s = re.sub(r"\(.*?\)", "", s)
    s = s.split(",")[0].split("/")[0].strip()
    s = re.sub(r"^(der|die|das)\s+", "", s)
    s = re.sub(r"^sich\s+", "", s)
    return s.strip(" -!?.").strip()


VERB_RE = re.compile(r"^(\(sich[^)]*\)\s+|sich\s+)?([^,]+),\s*(?:es\s+)?(.+?),\s*(?:es\s+)?(.+?),\s*(?:es\s+)?(hat|ist|ist/hat|hat/ist)\s+(.+)$")


def parse_goethe_head(head):
    """Parse a Goethe B1 headword into structured fields."""
    text, regions, see = strip_region(head)
    text = re.sub(r"^\S+-\s+(?=(der|die|das)\s)", "", text)  # 'Haupt- die Hauptstadt, ¨-e'
    m = re.match(r"^(\w+)-\s+(?=(\w+))", text)  # 'über- übertreiben, ...', 'irgend- irgendein'
    if m and m.group(2).lower().startswith(m.group(1).lower()):
        text = text[m.end():]
    e = {"raw": head, "regions": regions, "see": see}

    m = VERB_RE.match(text)
    if m:
        refl, inf, pres, prat, aux, rest = m.groups()
        prep = re.findall(r"\((.*?)\)", rest)
        pp = re.sub(r"\(.*?\)", "", rest).strip()
        pp = re.sub(r"^sich\s+|\s+sich$", "", pp).strip()
        refl_kind = None
        if refl:
            refl_kind = "optional" if refl.strip().startswith("(") else "always"
        e.update(pos="verb", lemma=inf.strip(), reflexive=refl_kind, reflexive_raw=(refl or "").strip() or None,
                 verb={"pres3": pres.strip(), "prat": prat.strip(), "aux": aux, "pp": pp,
                       "prep": prep[0] if prep else None})
        return e

    m = re.match(r"^(der|die|das)(?:/(der|die|das))?\s+([^,]+?)(?:,\s*(.+))?$", text)
    if m:
        art, art2, noun, rest = m.groups()
        noun = noun.strip()
        plural, fem = None, None
        if rest:
            # masculine + feminine pair: 'der User, -/die Userin, -nen' or 'der Rentner, die Rentnerin, -nen'
            fm = re.search(r"(?:^|/|,|\s)\s*die\s+(\S+?),\s*(-\w*)$", rest)
            if fm:
                fem = {"lemma": fm.group(1), "plural": apply_plural(fm.group(1), fm.group(2))}
                rest = rest[:fm.start()].strip(" ,/")
            rest = rest.replace("(Pl.)", "").replace("(Sg.)", "").strip()
            if rest:
                plural = apply_plural(noun, rest.split("/")[0])
        e.update(pos="noun", lemma=noun, article=art, article2=art2, plural=plural,
                 plural_only="(Pl.)" in noun or "(Pl.)" in (rest or ""),
                 singular_only=plural is None and fem is None and not rest,
                 feminine=fem)
        e["lemma"] = e["lemma"].replace("(Pl.)", "").strip()
        return e

    if "(Pl.)" in text:
        e.update(pos="noun", lemma=text.replace("(Pl.)", "").strip(), article="die", plural_only=True)
        return e

    e.update(pos=None, lemma=text)
    return e
