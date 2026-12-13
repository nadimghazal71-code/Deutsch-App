"""Build the open-data word list for the public demo (data-demo/).

The personal word list (data/) mixes in material that may only be used for personal study
(Goethe-Zertifikat B1 Wortliste and its example sentences, a frequency-dictionary list, worksheets).
The demo keeps only openly licensed data:
  - which words: the most frequent lemmas in the Tatoeba corpus
  - meanings, gender, plural, verb/noun tables, IPA: Wiktionary (via kaikki.org), CC BY-SA 4.0
  - example sentences: Tatoeba (CC BY 2.0 FR) and Wiktionary
  - audio: Wikimedia Commons recordings (linked, licenses per file)
  - levels: rough frequency bands, not an official CEFR list

Run after build.py:  python pipeline/build_demo.py [--size 2000]
"""
import argparse
import json
import re
import shutil
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'data'
OUT = ROOT / 'data-demo'
OPEN_EXAMPLE_SOURCES = {'tatoeba', 'wiktionary'}
# fields that only describe the personal lists (list membership, topic, frequency-dictionary rank)
DROP = {'lists', 'topic', 'freqRank', 'source', 'level', 'order', 'en', 'examples'}
BANDS = [(600, 'A1'), (1200, 'A2'), (10**9, 'B1')]  # rank -> rough level


GRAMMAR_NOTE = ('forms ', 'used ', 'indicates ', 'expresses ', 'introduces ')


def short_gloss(senses: list[str]) -> str:
    """A compact meaning for display: skip pure grammar notes, drop bracketed explanations, cap the length."""
    s = next((x for x in senses if not x.lower().startswith(GRAMMAR_NOTE)), senses[0])
    t = re.sub(r'\s*\([^()]*\)', '', s)
    t = re.sub(r'\s*\([^()]*\)', '', t)  # nested brackets
    t = re.sub(r'\s+', ' ', t).strip(' ,;')
    if ':' in t:  # 'Clipping of Aufzugsanlage: lift' / 'A torch, a flashlight: a portable light source'
        head, tail = t.split(':', 1)
        t = tail if (' ' not in head.strip() or re.search(r'\bof\b', head)) else head
        t = t.strip(' ,;')
    if not t:
        t = s
    if len(t) > 60:
        cut = t[:60].rsplit(',', 1)[0]
        t = cut if len(cut) > 15 else t[:60].rsplit(' ', 1)[0] + ' …'
    return t


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--size', type=int, default=2000)
    args = ap.parse_args()

    words = json.loads((DATA / 'words.json').read_text(encoding='utf-8'))
    # hand-written fixes (our own text) may be used; curated list translations may not
    overrides = json.loads((ROOT / 'pipeline/overrides.json').read_text(encoding='utf-8'))
    candidates = [w for w in words
                  if w.get('senses') and w.get('tatoeba', 0) > 0 and w['pos'] not in ('affix', 'other')]
    candidates.sort(key=lambda w: -w['tatoeba'])

    demo = []
    for rank, w in enumerate(candidates[:args.size]):
        d = {k: v for k, v in w.items() if k not in DROP}
        d['en'] = overrides.get(w['de'], {}).get('en') or short_gloss(w['senses'])
        d['source'] = 'wiktionary'
        d['level'] = next(level for limit, level in BANDS if rank < limit)
        d['order'] = rank
        d['lists'] = []
        d['examples'] = [x for x in w.get('examples', []) if x.get('src') in OPEN_EXAMPLE_SOURCES][:4]
        demo.append(d)

    OUT.mkdir(exist_ok=True)
    ids = {w['id'] for w in demo}
    (OUT / 'words.json').write_text(json.dumps(demo, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    forms = json.loads((DATA / 'forms.json').read_text(encoding='utf-8'))
    (OUT / 'forms.json').write_text(json.dumps({k: v for k, v in forms.items() if k in ids},
                                               ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    shutil.copy(DATA / 'grammar_sentences.json', OUT / 'grammar_sentences.json')  # Tatoeba only
    levels = {lv: sum(w['level'] == lv for w in demo) for _, lv in BANDS}
    meta = {
        'built': date.today().isoformat(),
        'demo': True,
        'counts': {'words': len(demo), **{f'level_{k}': v for k, v in levels.items()},
                   'with_audio': sum(bool(w.get('audio')) for w in demo)},
        'attribution': [
            'Demo word list: the most frequent words in Tatoeba; levels are rough frequency bands, not an official CEFR list',
            'Wiktionary data via kaikki.org (wiktextract), CC BY-SA 4.0',
            'Example sentences from Tatoeba (tatoeba.org), CC BY 2.0 FR; via manythings.org',
            'Audio from Wikimedia Commons (licenses per file)',
        ],
    }
    (OUT / 'meta.json').write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding='utf-8')
    no_ex = sum(not w['examples'] for w in demo)
    print(f'data-demo: {len(demo)} words {levels}, {no_ex} without example, {meta["counts"]["with_audio"]} with audio')


if __name__ == '__main__':
    main()
