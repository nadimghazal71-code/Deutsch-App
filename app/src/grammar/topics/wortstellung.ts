import type { Topic } from '../types'

export const wortstellung: Topic = {
  id: 'wortstellung',
  title: 'Satzbau & Wortstellung',
  en: 'Sentence structure and word order',
  summary: 'Verb auf Position 2 · Satzklammer · TeKaMoLo · Dativ vor Akkusativ · nicht',
  lesson: [
    { t: 'h', text: '1. The verb is always in position 2' },
    { t: 'p', text: 'In a main clause the **conjugated verb** is the second element. Anything can go in position 1 (subject, time, object …) — then the subject moves behind the verb.' },
    { t: 'table', head: ['Position 1', 'Verb', 'Rest'], rows: [
      ['Ich', 'fahre', 'morgen nach Basel.'],
      ['Morgen', 'fahre', 'ich nach Basel.'],
      ['Nach Basel', 'fahre', 'ich morgen.'],
    ] },
    { t: 'h', text: '2. Satzklammer (sentence bracket)' },
    { t: 'p', text: 'With two-part verbs, the conjugated part is in position 2 and the rest goes to the **very end**: modal + infinitive, Perfekt, separable verbs, passive, future.' },
    { t: 'ex', items: [
      ['Ich **muss** heute lange **arbeiten**.', 'I have to work late today.'],
      ['Wir **haben** gestern einen Film **gesehen**.', 'We watched a film yesterday.'],
      ['Der Zug **kommt** um 8 Uhr **an**.', 'The train arrives at 8.'],
    ] },
    { t: 'h', text: '3. TeKaMoLo: order in the middle field' },
    { t: 'p', text: 'Adverbial information usually follows: **Te**mporal (wann?) – **Ka**usal (warum?) – **Mo**dal (wie?) – **Lo**kal (wo/wohin?).' },
    { t: 'ex', items: [
      ['Ich fahre **morgen** (Te) **wegen der Arbeit** (Ka) **mit dem Zug** (Mo) **nach Zürich** (Lo).', 'I\'m going to Zurich by train tomorrow for work.'],
    ] },
    { t: 'h', text: '4. Dativ before Akkusativ — unless the Akkusativ is a pronoun' },
    { t: 'ex', items: [
      ['Ich gebe **dem Kind** (D) **den Ball** (A).', 'Two nouns: Dativ first.'],
      ['Ich gebe **ihn** (A) **dem Kind** (D).', 'Akkusativ pronoun comes first.'],
      ['Ich gebe **ihn** (A) **ihm** (D).', 'Two pronouns: Akkusativ first.'],
    ] },
    { t: 'h', text: '5. Where does nicht go?' },
    { t: 'p', text: 'To negate the whole sentence, **nicht** goes **as late as possible** — but before the second part of the Satzklammer, before adjectives after sein, and before prepositional phrases of place/direction. To negate one part, put nicht directly before it.' },
    { t: 'ex', items: [
      ['Ich kenne den Mann **nicht**.', 'I don\'t know the man.'],
      ['Ich habe den Mann **nicht** gesehen.', 'I haven\'t seen the man.'],
      ['Ich fahre heute **nicht** nach Bern.', 'I\'m not going to Bern today.'],
      ['**Nicht** ich habe das gesagt, sondern er.', 'It wasn\'t me who said that, it was him.'],
    ] },
  ],
  exercises: [
    { type: 'order', words: ['Morgen', 'fahre', 'ich', 'mit', 'dem', 'Zug', 'nach', 'Luzern'], end: '.', en: 'Tomorrow I\'m taking the train to Lucerne.', explain: 'Time in position 1 → verb, then subject.' },
    { type: 'order', words: ['Ich', 'habe', 'gestern', 'lange', 'im', 'Büro', 'gearbeitet'], end: '.', en: 'I worked late at the office yesterday.' },
    { type: 'order', words: ['Wir', 'müssen', 'heute', 'noch', 'einkaufen', 'gehen'], end: '.', en: 'We still have to go shopping today.' },
    { type: 'order', words: ['Der', 'Film', 'fängt', 'um', 'acht', 'Uhr', 'an'], end: '.', en: 'The film starts at eight.' },
    { type: 'order', words: ['Ich', 'gebe', 'meiner', 'Schwester', 'das', 'Buch'], end: '.', en: 'I give my sister the book.', explain: 'Two nouns: Dativ before Akkusativ.' },
    { type: 'order', words: ['Ich', 'gebe', 'es', 'meiner', 'Schwester'], end: '.', en: 'I give it to my sister.', explain: 'Akkusativ pronoun (es) before the Dativ noun.' },
    { type: 'order', words: ['Er', 'fährt', 'heute', 'wegen', 'des', 'Streiks', 'mit', 'dem', 'Auto', 'zur', 'Arbeit'], end: '.', en: 'Today he is driving to work because of the strike.', explain: 'TeKaMoLo: heute – wegen des Streiks – mit dem Auto – zur Arbeit.' },
    { type: 'choice', q: 'Wo steht „nicht“? Ich habe ___ .', options: ['nicht die E-Mail gelesen', 'die E-Mail nicht gelesen', 'die E-Mail gelesen nicht', 'die nicht E-Mail gelesen'], answer: 1, en: 'I haven\'t read the email.', explain: 'Before the second part of the verb bracket.' },
    { type: 'choice', q: 'Wo steht „nicht“? Das Essen ist ___ .', options: ['nicht warm', 'warm nicht', 'nicht ist warm', 'warm ist nicht'], answer: 0, en: 'The food isn\'t warm.', explain: 'Before an adjective after sein.' },
    { type: 'choice', q: 'Heute ___ nach Hause.', options: ['ich gehe früh', 'gehe ich früh', 'früh ich gehe', 'gehe früh ich'], answer: 1, en: 'Today I\'m going home early.' },
    { type: 'transform', prompt: 'Ich lerne am Abend Deutsch. (start with „Am Abend …“)', answers: ['Am Abend lerne ich Deutsch.'], en: 'In the evening I study German.' },
    { type: 'transform', prompt: 'Ich rufe dich morgen an. (negate the whole sentence)', answers: ['Ich rufe dich morgen nicht an.'], en: 'I won\'t call you tomorrow.' },
  ],
}
