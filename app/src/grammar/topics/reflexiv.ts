import type { Topic } from '../types'

export const reflexiv: Topic = {
  id: 'reflexive-verben',
  title: 'Reflexive Verben',
  en: 'Reflexive verbs',
  summary: 'sich freuen, sich waschen · mich/mir · Akkusativ oder Dativ · Position von sich',
  lesson: [
    { t: 'p', text: 'Reflexive verbs have a pronoun that refers back to the subject: _Ich freue **mich**._ Some verbs are always reflexive (sich beeilen, sich erholen, sich verlieben), others can be used either way (Ich wasche **das Auto** / Ich wasche **mich**).' },
    { t: 'table', caption: 'Reflexivpronomen', head: ['', 'Akkusativ', 'Dativ'], rows: [
      ['ich', 'mich', '**mir**'], ['du', 'dich', '**dir**'], ['er/sie/es/man', 'sich', 'sich'],
      ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie/Sie', 'sich', 'sich'],
    ] },
    { t: 'h', text: 'Akkusativ or Dativ?' },
    { t: 'p', text: 'The reflexive pronoun is **Akkusativ** by default. It becomes **Dativ** when the sentence **already has an Akkusativ object** (often a body part or clothing). Only ich and du show the difference.' },
    { t: 'ex', items: [
      ['Ich wasche **mich**.', 'I wash (myself). (Akk.)'],
      ['Ich wasche **mir** die Hände.', 'I wash my hands. (die Hände = Akk. → mir = Dat.)'],
      ['Du ziehst **dich** an.', 'You get dressed.'],
      ['Du ziehst **dir** eine Jacke an.', 'You put on a jacket.'],
      ['Ich kann **mir** das nicht vorstellen.', 'I can\'t imagine that. (sich etwas vorstellen)'],
    ] },
    { t: 'table', caption: 'Common B1 reflexive verbs', head: ['Akkusativ', 'Dativ + Akk-Objekt'], rows: [
      ['sich beeilen, sich erholen, sich ausruhen', 'sich etwas vorstellen'],
      ['sich freuen, sich ärgern, sich wundern', 'sich etwas wünschen'],
      ['sich entscheiden, sich bewerben, sich anmelden', 'sich etwas ansehen / anschauen'],
      ['sich erinnern, sich gewöhnen, sich verlieben', 'sich etwas leisten (afford)'],
      ['sich treffen, sich unterhalten, sich streiten', 'sich etwas merken (remember/note)'],
    ] },
    { t: 'h', text: 'Word order' },
    { t: 'p', text: 'The reflexive pronoun comes **right after the conjugated verb** — but a **pronoun subject** after the verb comes first: Heute **freue ich mich**. / Heute **freut sich** mein Bruder. In a subordinate clause: …, weil **ich mich** freue.' },
  ],
  exercises: [
    { type: 'choice', q: 'Ich muss ___ beeilen.', options: ['mich', 'mir', 'sich', 'dich'], answer: 0, en: 'I have to hurry.' },
    { type: 'choice', q: 'Ich putze ___ die Zähne.', options: ['mich', 'mir', 'sich', 'meine'], answer: 1, en: 'I brush my teeth.', explain: 'die Zähne is already Akkusativ → reflexive in Dativ: mir.' },
    { type: 'choice', q: 'Wünschst du ___ etwas zum Geburtstag?', options: ['dich', 'dir', 'sich', 'du'], answer: 1, en: 'Would you like something for your birthday?', explain: 'sich etwas wünschen → Dativ: dir.' },
    { type: 'choice', q: 'Wir treffen ___ um 8 Uhr am Bahnhof.', options: ['sich', 'uns', 'euch', 'wir'], answer: 1, en: 'We\'re meeting at 8 at the station.' },
    { type: 'choice', q: 'Habt ihr ___ gut erholt?', options: ['euch', 'sich', 'uns', 'ihr'], answer: 0, en: 'Did you have a good rest?' },
    { type: 'choice', q: 'Das kann ich ___ nicht leisten.', options: ['mich', 'mir', 'sich', 'ich'], answer: 1, en: 'I can\'t afford that.' },
    { type: 'cloze', q: 'Ich ziehe ___ schnell an, dann gehen wir.', answers: ['mich'], en: 'I\'ll get dressed quickly, then we\'ll go.' },
    { type: 'cloze', q: 'Kannst du ___ das merken?', answers: ['dir'], en: 'Can you remember that?' },
    { type: 'cloze', q: 'Er hat ___ in seine Kollegin verliebt.', answers: ['sich'], en: 'He has fallen in love with his colleague.' },
    { type: 'cloze', q: 'Setzen Sie ___ bitte!', answers: ['sich'], en: 'Please sit down!' },
    { type: 'order', words: ['Heute', 'freue', 'ich', 'mich', 'auf', 'den', 'Abend'], end: '.', en: 'Today I\'m looking forward to the evening.' },
    { type: 'order', words: ['Ich', 'weiß,', 'dass', 'du', 'dich', 'für', 'Kunst', 'interessierst'], end: '.', en: 'I know that you are interested in art.' },
  ],
}
