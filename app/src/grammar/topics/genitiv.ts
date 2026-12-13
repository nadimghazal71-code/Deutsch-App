import type { Topic } from '../types'

export const genitiv: Topic = {
  id: 'genitiv',
  title: 'Genitiv',
  en: 'The genitive case',
  summary: 'des/der + -(e)s · wegen, trotz, während, innerhalb, außerhalb, statt',
  lesson: [
    { t: 'p', text: 'The Genitiv shows **possession** or a relationship (_the car **of my brother**_). In speech it\'s often replaced by **von + Dativ**, but in writing and after certain prepositions you need it.' },
    { t: 'table', head: ['', 'maskulin', 'feminin', 'neutral', 'Plural'], rows: [
      ['bestimmt', 'des Mann**es**', 'der Frau', 'des Kind**es**', 'der Kinder'],
      ['unbestimmt', 'eines Mann**es**', 'einer Frau', 'eines Kind**es**', '—'],
      ['Possessiv', 'meines Bruder**s**', 'meiner Schwester', 'meines Auto**s**', 'meiner Eltern'],
    ] },
    { t: 'tip', text: 'Masculine and neutral nouns add **-s** (longer words: Vaters, Autos) or **-es** (one-syllable words and words ending in -s/-ß/-z/-sch: Mannes, Hauses, Platzes). Feminine and plural nouns add nothing.' },
    { t: 'ex', items: [
      ['Das ist das Auto **meines Vaters**.', 'That\'s my father\'s car.'],
      ['Die Farbe **des Hauses** gefällt mir.', 'I like the colour of the house.'],
      ['Das ist das Büro **der Chefin**.', 'That\'s the boss\'s office.'],
      ['**Annas** Handy / das Handy **von Anna**', 'Anna\'s phone (names: just -s, no apostrophe)'],
    ] },
    { t: 'h', text: 'Prepositions with Genitiv' },
    { t: 'table', head: ['Präposition', 'English', 'Beispiel'], rows: [
      ['wegen', 'because of', 'Wegen des Regens bleiben wir zu Hause.'],
      ['trotz', 'despite', 'Trotz des Regens gehen wir raus.'],
      ['während', 'during', 'Während der Pause trinke ich Kaffee.'],
      ['innerhalb', 'within', 'innerhalb einer Woche'],
      ['außerhalb', 'outside of', 'außerhalb der Stadt'],
      ['statt / anstatt', 'instead of', 'Statt eines Autos kaufe ich ein Velo.'],
    ] },
    { t: 'tip', text: 'In everyday speech you will hear _wegen dem Regen_ (Dativ). In writing and in the exam use the Genitiv.' },
  ],
  exercises: [
    { type: 'choice', q: 'Das ist die Tasche ___ Lehrerin.', options: ['die', 'der', 'des', 'den'], answer: 1, en: 'That\'s the teacher\'s bag.', explain: 'Genitiv feminin → der.' },
    { type: 'choice', q: 'Der Name ___ Hotels ist „Alpenblick“.', options: ['der', 'dem', 'des', 'die'], answer: 2, en: 'The name of the hotel is "Alpenblick".' },
    { type: 'choice', q: '___ des schlechten Wetters sind wir gewandert.', options: ['Wegen', 'Trotz', 'Während', 'Statt'], answer: 1, en: 'Despite the bad weather we went hiking.' },
    { type: 'choice', q: 'Wegen ___ Streiks fahren keine Züge.', options: ['der', 'dem', 'des', 'den'], answer: 2, en: 'Because of the strike, no trains are running.', explain: 'der Streik → des Streiks.' },
    { type: 'choice', q: 'Bitte bezahlen Sie innerhalb ___ Woche.', options: ['eine', 'einer', 'eines', 'einem'], answer: 1, en: 'Please pay within a week.' },
    { type: 'cloze', q: 'Das ist das Zimmer meines ___. (Bruder)', answers: ['Bruders'], en: 'That\'s my brother\'s room.' },
    { type: 'cloze', q: 'Das Dach des ___ ist kaputt. (Haus)', answers: ['Hauses'], en: 'The roof of the house is broken.' },
    { type: 'cloze', q: 'Während ___ Sommerferien arbeite ich. (die)', answers: ['der'], en: 'During the summer holidays I work.', explain: 'Plural Genitiv → der.' },
    { type: 'cloze', q: 'Das ist die Meinung ___ Experten. (die, Plural)', answers: ['der'], en: 'That is the opinion of the experts.' },
    { type: 'transform', prompt: 'das Auto von meiner Mutter (Genitiv)', answers: ['das Auto meiner Mutter'], en: 'my mother\'s car' },
    { type: 'transform', prompt: 'Wir bleiben zu Hause, weil es regnet. (wegen + Genitiv: der Regen)', answers: ['Wegen des Regens bleiben wir zu Hause.', 'Wir bleiben wegen des Regens zu Hause.'], en: 'We\'re staying at home because of the rain.' },
  ],
  generators: ['genitiv'],
}
