# Deutsch-Lern-App — Plan

Personal German study app. Decisions (2026-09-24):
- **Devices:** laptop + phone → offline-capable PWA (Vite + React), responsive, mobile-first layout
- **Translation language:** English
- **Starting level:** B1 (daily new words come from B1 first; A1/A2 lists used for drills and gap-filling)
- **Audio:** browser Web Speech API (de-DE voice), plus Wiktionary/Commons recordings where available
- **Daily goal:** 20 new words/day + due reviews (FSRS spaced repetition)

## Data sources

### Local (already in folder)
| File | Content |
|---|---|
| Wortschatzliste_B1_DE-EN.pdf | 994 B1 words, EN, lesson L1–L12 |
| Goethe_A2_Vocabulary.pdf | 606 A2 words, article, POS, EN, Partizip II |
| A1_Wortliste_DE_EN.pdf | Goethe A1 words, article, plural |
| Most-Used German.pdf | ~3,700 words, frequency-ranked (Routledge) |
| vocabulary-list-by-topic.pdf | GCSE topic vocab → topic tags |
| Five Minute German sheets (7) | Partizip II, irregular verbs, trennbare Verben, Akk/Dat verbs, plurals, adjectives |

Note: pdftotext -layout misaligns columns in several PDFs → parse with PyMuPDF word coordinates (verified).

### External (open)
| Source | Use | License |
|---|---|---|
| Goethe-Zertifikat B1 Wortliste (goethe.de) | ~2,400 official B1 entries + example sentences | free download, personal use |
| manythings.org deu-eng.zip (Tatoeba) | DE–EN sentence pairs → examples, cloze exercises | CC BY 2.0 FR |
| kaikki.org German (Wiktionary) | gender, plural, conjugation, IPA, audio URLs | CC BY-SA |
| Wikibooks German | grammar reference for lessons | CC BY-SA |
| Grimm Grammar / Deutsch im Blick (UT Austin) | link-out reference only | CC BY-NC-ND |

## B1 grammar syllabus (own lessons + generated exercises)
1. Konnektoren: weil/da, obwohl/trotzdem, deshalb/deswegen, damit / um…zu, während, bevor/nachdem, seit/bis
2. Relativsätze (incl. mit Präposition, wo/was)
3. Passiv (Präsens, Präteritum, Perfekt, mit Modalverb)
4. Konjunktiv II (Wünsche, Höflichkeit, irreale Bedingungen, Vergangenheit)
5. Präteritum & Plusquamperfekt
6. Verben mit Präpositionen, da-/wo-Wörter
7. Adjektivdeklination (alle Kasus, bestimmt/unbestimmt/ohne Artikel)
8. Genitiv & Genitivpräpositionen (wegen, trotz, während, innerhalb…)
9. Infinitiv mit zu, lassen, brauchen…zu
10. n-Deklination
11. Indirekte Fragen (ob, W-Wort)
12. Zweiteilige Konnektoren (sowohl…als auch, weder…noch, entweder…oder, nicht nur…sondern auch, je…desto)
13. Reflexive Verben (Akk/Dat), Wortstellung (TeKaMoLo)

## Features
1. **Heute:** due reviews, then 20 new B1 words (ordered by frequency). Cards show article color, plural, verb forms / case, example sentence, audio
2. **FSRS spaced repetition** (ts-fsrs), both directions DE→EN and EN→DE (typed)
3. **Grammatik:** lesson per topic + exercises (cloze, reorder, choose form), weak-topic tracking
4. **Drills:** der/die/das, plurals, Partizip II, trennbare Verben, Akk/Dat verbs, adjective endings
5. **Statistik:** streak, words learned per level, retention, weak grammar topics
6. Progress in IndexedDB + JSON export/import for syncing laptop ↔ phone

## Phases
1. ✅ **Data pipeline (Python)** — done 2026-09-24. `python pipeline/run_all.py` rebuilds `data/`:
   - `data/words.json` — 5,357 words (B1 2,426 · A2 585 · A1 743 · B2+ extras 1,603), sorted into the study queue
     (B1 first, most frequent first). Fields: article, plural, verb forms (pres3/prät/aux/PII, separable, strong,
     case), English + extra senses, level, IPA, audio URL, up to 6 examples (Goethe, Wiktionary, Tatoeba).
   - `data/forms.json` — full conjugation tables (1,269 verbs: Präsens, Präteritum, Konj. I/II, Imperativ, zu-Inf.)
     and declension tables (2,544 nouns) → used for the grammar drills.
   - B1 learnable queue: 2,369 words ≈ 118 days at 20/day. 90% have audio, 83% have an English-translated example.
   - Hand fixes live in `pipeline/overrides.json` (translations/articles for ~110 words the sources lack).
   - Layout: `sources/pdf` (your PDFs), `sources/external` (downloads), `pipeline/` (scripts), `data/` (output).
   - Known gaps: Goethe example sentences have no English; ~450 B1 words have no Tatoeba sentence;
     Tatoeba examples lean on "Tom/Maria" sentences.
2. ✅ **App skeleton + daily 20 + SRS** — done 2026-09-24. `app/` (Vite + React + TS, PWA).
   - `cd app && npm run dev` (copies `data/` into `app/public/data` first). Build: `npm run build` → `app/dist`.
   - Heute: due reviews + 20 new words/day (day starts 04:00), FSRS scheduling (ts-fsrs, 1m/10m learning steps),
     answer buttons show next interval, undo (z), keyboard: Space = reveal/Gut, 1–4 = grade.
   - Directions: DE→EN, EN→DE with typed answer check (article-aware), or mixed.
   - Wörter: search DE/EN, level/status filters, detail view with conjugation/declension tables, audio, examples.
   - Statistik: streak, progress per level, 30-day reviews, 7-day forecast, retention.
   - Einstellungen: new/day, direction, retention target, levels, Austrian words toggle (Swiss always on),
     export/import JSON for laptop ↔ phone sync.
   - Progress lives in IndexedDB (per browser). UI language is German on purpose (immersion).
   - Hosting (personal use only): Cloudflare Worker static assets at https://deutsch-lernen.deutsch-lernen.workers.dev,
     protected by Cloudflare Access (only your email). Redeploy with `cd app && npm run deploy`.
3. ✅ **Grammar lessons + exercises** — done 2026-09-24. Tab „Grammatik“.
   - 14 B1 topics (`app/src/grammar/topics/*.ts`): English explanations, tables, German examples with audio,
     ~200 hand-written exercises (choice, gap fill, word order, rewrite).
   - Generated drills (`app/src/grammar/generators.ts`): connectors/adverbs/relative pronouns from Tatoeba
     (`pipeline/grammar_sentences.py` → `data/grammar_sentences.json`, EN shown as hint), Präteritum,
     Plusquamperfekt, Konjunktiv II, Passiv forms, adjective endings, Genitiv, n-Deklination (from forms.json),
     verbs + prepositions (`verbPrep.ts`, 66 verbs).
   - Rounds of 10: mistakes and unseen exercises first; per-topic accuracy (last 20); „Grammatik des Tages“ on Heute
     (next unread topic → weakest → least recent). Answer check ignores case/punctuation and accepts ss for ß.
4. ✅ **Drills + stats + robustness** — done 2026-09-24.
   - Schnell-Drills (Grammatik tab, `app/src/drills.ts`): der/die/das (with ending rules as hints), Plural
     (Goethe-stated plurals, generated wrong forms), Perfekt (haben/sein + PII), trennbare Verben, Akkusativ/Dativ
     (verbs + fixed prepositions). 15 items, one tap to answer, learned words and recent mistakes first.
   - Statistik: 16-week activity heatmap, B1 finish date (actual pace after a week, else the setting),
     grammar mastery per topic, drill accuracy.
   - Robustness: `navigator.storage.persist()` so the phone doesn't evict progress; backup reminder on Heute
     after 7 days without export; „Letzte Sicherung“ in Einstellungen.

5. ✅ **All levels, translations, sync** — 2026-09-24.
   - English for all 4,563 Goethe example sentences (hand-translated, `pipeline/translations/`).
   - Vocabulary: A1 + A2 + B1 by default; new words rotate between the selected levels. Drills follow the levels.
   - Grammar: 11 A1 topics + 8 A2 topics (+14 B1), level tabs, new generators (Präsens, Perfekt, Modalverben,
     Imperativ, Akkusativ/Dativ articles, Possessivartikel, Komparativ, trennbare Verben, Präteritum sein/haben/Modal).
   - Automatic sync: Worker `app/worker/index.ts` (GET/PUT `/api/progress`, KV per Access e-mail, JWT verified),
     client `app/src/sync.ts` (merge: newest card review wins, logs/results union, newest settings, resetAt).
     Syncs on open, on return to the app, 3 s after changes, every 5 min.

6. ✅ **Wortfamilien** (Wörter tab) — 10 base verbs (schreiben, kommen, nehmen, stellen, sehen, geben, fahren,
   gehen, hören, machen) with 6–8 prefixed verbs each (`app/src/wordFamilies.ts`): trennbar/untrennbar marked,
   Perfekt, example + EN. Practice: meaning → verb, and fill in the prefix (`alsoOk` lists other valid prefixes).
   „+ zu meinen Karten“ puts a family into today's reviews (cards marked `origin: 'family'`, not counted in the
   daily new-word limit); verbs missing from words.json become family-only words (`familyOnlyWords`).

## Ideas for later
- Official Goethe A1/A2 Wortlisten (with example sentences) to widen A1/A2 coverage
- Reading texts / listening (e.g. graded Tatoeba dialogues, DW Nicos Weg links) and Schreiben tasks for the B1 exam
