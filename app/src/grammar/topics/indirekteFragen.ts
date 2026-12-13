import type { Topic } from '../types'

export const indirekteFragen: Topic = {
  id: 'indirekte-fragen',
  title: 'Indirekte Fragen',
  en: 'Indirect questions',
  summary: 'Können Sie mir sagen, wo …? · Ich weiß nicht, ob … · Verb am Ende',
  lesson: [
    { t: 'p', text: 'Indirect questions are **more polite** and very common: _Können Sie mir sagen, …? Wissen Sie, …? Ich möchte wissen, …_ They are subordinate clauses: **the verb goes to the end**.' },
    { t: 'h', text: 'W-questions → keep the question word' },
    { t: 'ex', items: [
      ['Wo **ist** der Bahnhof? → Können Sie mir sagen, wo der Bahnhof **ist**?', 'Can you tell me where the station is?'],
      ['Wann **beginnt** der Kurs? → Wissen Sie, wann der Kurs **beginnt**?', 'Do you know when the course starts?'],
      ['Wie viel **kostet** das? → Ich möchte wissen, wie viel das **kostet**.', 'I\'d like to know how much that costs.'],
    ] },
    { t: 'h', text: 'Yes/no questions → ob' },
    { t: 'ex', items: [
      ['**Kommt** er morgen? → Weißt du, **ob** er morgen **kommt**?', 'Do you know if he is coming tomorrow?'],
      ['**Hat** der Laden geöffnet? → Ich frage mich, **ob** der Laden geöffnet **hat**.', 'I wonder whether the shop is open.'],
    ] },
    { t: 'tip', text: 'Separable verbs join up again at the end: Wann **fährt** der Zug **ab**? → Wissen Sie, wann der Zug **abfährt**?' },
    { t: 'p', text: 'The whole sentence ends with **?** if the main clause is a question (_Wissen Sie, …?_), otherwise with **.** (_Ich weiß nicht, …._).' },
  ],
  exercises: [
    { type: 'choice', q: 'Können Sie mir sagen, wo die Post ___?', options: ['ist', 'sein', 'ist sie', 'es ist'], answer: 0, en: 'Can you tell me where the post office is?' },
    { type: 'choice', q: 'Ich weiß nicht, ___ er Zeit hat.', options: ['dass', 'ob', 'wenn', 'was'], answer: 1, en: 'I don\'t know if he has time.' },
    { type: 'choice', q: 'Weißt du, wann ___?', options: ['fängt der Film an', 'der Film anfängt', 'der Film fängt an', 'anfängt der Film'], answer: 1, en: 'Do you know when the film starts?' },
    { type: 'cloze', q: 'Wissen Sie, ___ der Zug Verspätung hat? (yes/no)', answers: ['ob'], en: 'Do you know if the train is delayed?' },
    { type: 'cloze', q: 'Ich möchte wissen, ___ Sie heißen. (What is your name?)', answers: ['wie'], en: 'I\'d like to know what your name is.' },
    { type: 'order', words: ['Wissen', 'Sie,', 'wie', 'spät', 'es', 'ist'], end: '?', en: 'Do you know what time it is?' },
    { type: 'order', words: ['Ich', 'frage', 'mich,', 'ob', 'sie', 'morgen', 'kommt'], end: '.', en: 'I wonder if she is coming tomorrow.' },
    { type: 'order', words: ['Können', 'Sie', 'mir', 'sagen,', 'wann', 'der', 'Bus', 'abfährt'], end: '?', en: 'Can you tell me when the bus leaves?' },
    { type: 'transform', prompt: 'Wo wohnt Peter? (Weißt du, …?)', answers: ['Weißt du, wo Peter wohnt?'], en: 'Do you know where Peter lives?' },
    { type: 'transform', prompt: 'Ist das Restaurant heute offen? (Weißt du, …?)', answers: ['Weißt du, ob das Restaurant heute offen ist?'], en: 'Do you know if the restaurant is open today?' },
    { type: 'transform', prompt: 'Wann kommt das Paket an? (Können Sie mir sagen, …?)', answers: ['Können Sie mir sagen, wann das Paket ankommt?'], en: 'Can you tell me when the parcel arrives?' },
    { type: 'transform', prompt: 'Wie viel kostet die Fahrkarte? (Ich möchte wissen, …)', answers: ['Ich möchte wissen, wie viel die Fahrkarte kostet.'], en: 'I\'d like to know how much the ticket costs.' },
  ],
}
