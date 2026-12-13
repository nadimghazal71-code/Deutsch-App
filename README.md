# Deutsch lernen

A German vocabulary and grammar trainer I built for my own daily study: spaced-repetition flashcards, 33 grammar
topics with generated exercises, word families of separable/inseparable verbs, and a hands-free "listen" mode for
walks and workouts. It is an installable PWA that works offline and syncs between my laptop and phone.

**Live demo:** https://deutsch-lernen-demo.deutsch-lernen.workers.dev — no account needed, progress stays in your browser.

| Today | Word details | Grammar | Word families | Listen |
|---|---|---|---|---|
| ![Today](docs/screenshots/today.jpg) | ![Word details](docs/screenshots/word.jpg) | ![Grammar lesson](docs/screenshots/grammar.jpg) | ![Word families](docs/screenshots/families.jpg) | ![Listen mode](docs/screenshots/listen.jpg) |

## Features

- **Daily study** — due reviews plus 20 new words a day, scheduled with the FSRS algorithm
  ([ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs)). Cards show article colour, plural, genitive,
  verb forms, IPA, native-speaker audio and example sentences; answers in both directions (DE→EN, typed EN→DE).
- **Grammar** — 33 topics from A1 to B1 (Präsens to Konjunktiv II, Passiv, Relativsätze, Adjektivdeklination …),
  each with an English explanation, tables, examples and ~10-question rounds. Besides ~200 hand-written exercises,
  most questions are **generated**: conjugation and declension from Wiktionary inflection tables, connector and
  relative-pronoun gap fills mined from Tatoeba sentences, adjective endings, n-Deklination, verbs with prepositions.
  Mistakes come back first; per-topic accuracy decides the "grammar of the day".
- **Quick drills** — der/die/das (with ending-rule hints), plurals, Perfekt with haben/sein, separable verbs,
  accusative vs. dative.
- **Word families** — 50 base verbs with 347 prefixed verbs (*schreiben → abschreiben, beschreiben, unterschreiben …*),
  separable/inseparable marked, Perfekt, examples. Practice by meaning or by filling in the prefix, and add a family
  to your review cards with one tap.
- **Listen mode (Tagesaudio)** — plays today's words (or learned / upcoming / all words, or a custom range) with
  example sentences through the browser's speech synthesis: three modes, loop, speed, sleep timer, screen wake lock.
- **Statistics** — streak, activity heatmap, retention, forecast, progress per level, grammar mastery.
- **Installable & offline** — PWA with a service worker; Android back-button handling via a history-layer stack.
- **Sync** (private version) — progress is merged between devices through a small Cloudflare Worker + KV store
  (newest review per card wins, logs are unioned), triggered on open, on focus, after changes and every 5 minutes.

## How it is built

```
pipeline/  Python: parse word lists → merge with Wiktionary + Tatoeba → data/*.json
app/       Vite + React 19 + TypeScript PWA
  src/srs.ts            FSRS scheduling, daily queue
  src/grammar/          topics (hand-written) + generators (built from data)
  src/drills.ts         quick drills
  src/wordFamilies.ts   verb families
  src/components/       UI (Today, Session, Browse, Listen, Stats, Grammar …)
  src/sync.ts           client-side merge + sync loop
  worker/index.ts       Cloudflare Worker: static assets + /api/progress (KV), verifies Cloudflare Access JWTs
```

- **No backend framework, no database server** — the app is static files; progress lives in IndexedDB.
  The only server code is a ~100-line Worker for sync.
- **Data pipeline** — PDFs are parsed with PyMuPDF using word coordinates (plain text extraction misaligns columns),
  lemmas are matched against a filtered [kaikki.org](https://kaikki.org) Wiktionary dump for gender, plural,
  inflection tables, IPA and audio, and example sentences are chosen from ~330k Tatoeba pairs by word-form match
  and sentence length.
- **Two builds from one codebase** — `vite build` for my private app (full word list, behind Cloudflare Access,
  with sync) and `vite build --mode demo` for the public demo (open data only, no login, no sync).

## Data and licensing

My private version uses word lists that are only licensed for personal study (e.g. the Goethe-Zertifikat B1
Wortliste), so they are **not** in this repository. The public demo uses only openly licensed data, built by
`pipeline/build_demo.py` into [`data-demo/`](data-demo/):

- the 2,000 most frequent words in Tatoeba; levels are rough frequency bands, not an official CEFR list
- meanings, genders, plurals, inflection tables, IPA — [Wiktionary](https://en.wiktionary.org) via
  [kaikki.org](https://kaikki.org), CC BY-SA 4.0
- example sentences — [Tatoeba](https://tatoeba.org), CC BY 2.0 FR
- audio — [Wikimedia Commons](https://commons.wikimedia.org), licenses per file

Grammar explanations, exercises and word families are my own. The code is MIT-licensed (see [LICENSE](LICENSE)).

## Run it

```bash
cd app
npm install
npm run build:demo && npm run preview:demo   # demo build at http://localhost:4174
```

To build your own word list, put your sources in `sources/` and run `python pipeline/run_all.py`
(needs Python 3, PyMuPDF, and the kaikki.org German dump + Tatoeba `deu.txt` in `sources/external/`).
Then `npm run dev` serves the app with `data/`.

Deploy: `npm run deploy` (private app, `wrangler.toml`) or `npm run deploy:demo` (demo, `wrangler.demo.toml`).
