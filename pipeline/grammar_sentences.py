"""Extract gap-fill sentences from Tatoeba for the generated grammar drills.

Output data/grammar_sentences.json:
  {"konnektoren": [{"q": "Ich bleibe zu Hause, ___ ich krank bin.", "a": "weil", "en": "...", "tid": 123}, ...],
   "adverbien":   [...],   # deshalb / trotzdem / ... (verb comes right after)
   "relativ":     [...]}   # relative pronouns der/die/das/den/dem/denen/deren/dessen
The app picks distractors at runtime; the English translation is shown as a hint to disambiguate.
"""
import json
import random
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TATOEBA = ROOT / "sources/external/deu.txt"
OUT = ROOT / "data/grammar_sentences.json"

SUBORDINATORS = ["weil", "obwohl", "dass", "wenn", "als", "ob", "damit", "bevor", "nachdem", "während",
                 "seit", "seitdem", "bis", "falls", "sobald", "sodass"]
ADVERBIALS = ["deshalb", "deswegen", "trotzdem", "sonst", "außerdem", "stattdessen"]
RELATIVE = ["der", "die", "das", "den", "dem", "denen", "deren", "dessen"]
PER_WORD = 120
WORD_RE = re.compile(r"[A-Za-zÄÖÜäöüß]+")
DETERMINERS = {
    "der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem", "einer", "eines",
    "kein", "keine", "keinen", "keinem", "keiner", "dieser", "diese", "dieses", "diesen", "diesem",
    "jeder", "jede", "jedes", "jeden", "jedem", "alle", "viele", "einige", "mein", "meine", "meinen", "meinem",
    "meiner", "dein", "deine", "deinen", "deinem", "sein", "seine", "seinen", "seinem", "ihr", "ihre", "ihren",
    "ihrem", "unser", "unsere", "unseren", "unserem", "euer", "eure", "euren", "welche", "welcher", "zwei", "drei",
}
NAMES = {"Tom", "Maria", "Mary", "John", "Sie", "Ihnen", "Ihr", "Ihre"}


def sentences():
    seen = set()
    for line in TATOEBA.open(encoding="utf-8"):
        en, de, attr = line.rstrip("\n").split("\t")
        if de in seen:
            continue
        seen.add(de)
        ids = re.findall(r"#(\d+)", attr)
        n = len(WORD_RE.findall(de))
        if 5 <= n <= 16:
            yield de, en, int(ids[1]) if len(ids) > 1 else None


def blank(de, start, end):
    return de[:start] + "___" + de[end:]


def main():
    random.seed(42)
    buckets = defaultdict(list)
    sub_re = re.compile(r"(^|, )(" + "|".join(SUBORDINATORS) + r")\b", re.I)
    adv_re = re.compile(r"(^|, |; |und |aber )(" + "|".join(ADVERBIALS) + r") (?=[a-zäöüß])", re.I)
    # relative clause: noun, comma, pronoun, ..., verb at the end of the clause
    rel_re = re.compile(r"(?<=[a-zäöüß]) ?(?P<noun>[A-ZÄÖÜ][a-zäöüß]+), (?P<pron>" + "|".join(RELATIVE)
                        + r") (?P<next>\S+)[^,.!?;]* (?P<verb>[a-zäöüß]+)[,.!?]")

    for de, en, tid in sentences():
        toks = [t.lower() for t in WORD_RE.findall(de)]
        # --- subordinating conjunctions: exactly one connector in the sentence
        subs = [t for t in toks if t in SUBORDINATORS]
        advs = [t for t in toks if t in ADVERBIALS]
        if len(subs) == 1 and not advs:
            m = sub_re.search(de)  # only after a comma or at the start ('während'/'seit'/'bis' are also prepositions)
            if m and m.group(2).lower() == subs[0]:
                # the clause must end in a lowercase word (the finite verb), which rules out
                # prepositional uses like 'Seit wie vielen Jahren sind Sie Lehrer?'
                clause = re.split(r"[,.!?;]", de[m.end(2):])[0].split()
                if len(clause) >= 2 and clause[-1][:1].islower():
                    buckets[("konnektoren", subs[0])].append(
                        {"q": blank(de, m.start(2), m.end(2)), "a": m.group(2), "en": en, "tid": tid})
        if len(advs) == 1 and not subs:
            # clause-initial adverb followed directly by the verb: 'Es regnet, deshalb bleibe ich zu Hause.'
            m = adv_re.search(de)
            # sentence-initial 'Sonst' usually means 'normally/before', not 'otherwise'
            if m and not (advs[0] == "sonst" and m.start(2) == 0):
                buckets[("adverbien", advs[0])].append(
                    {"q": blank(de, m.start(2), m.end(2)), "a": m.group(2), "en": en, "tid": tid})
        # --- relative pronouns
        m = rel_re.search(de)
        # the antecedent must be a real noun phrase: a determiner within two words before the noun
        # (rules out 'Glauben Sie, das kümmert mich?')
        if m:
            before = WORD_RE.findall(de[:m.start("noun")])[-2:]
            if not any(b.lower() in DETERMINERS for b in before):
                m = None
        # '..., das für uns zu tun.' is an infinitive clause, not a relative clause
        if m and (m.group("next")[0].islower() or m.group("next") in NAMES) and de.count(",") <= 2 \
                and not re.search(r"\bzu " + m.group("verb") + r"\b", de):
            buckets[("relativ", m.group("pron"))].append(
                {"q": blank(de, m.start("pron"), m.end("pron")), "a": m.group("pron"), "en": en, "tid": tid,
                 "noun": m.group("noun")})

    out = defaultdict(list)
    for (kind, word), items in sorted(buckets.items()):
        items.sort(key=lambda x: len(x["q"]))  # shorter sentences first, then sample for variety
        pick = items[: PER_WORD * 3]
        random.shuffle(pick)
        out[kind].extend(pick[:PER_WORD])
    OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    for kind, items in out.items():
        counts = defaultdict(int)
        for x in items:
            counts[x["a"].lower()] += 1
        print(kind, len(items), dict(counts))


if __name__ == "__main__":
    main()
