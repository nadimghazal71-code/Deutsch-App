import type { Topic } from '../types'

export const nDeklination: Topic = {
  id: 'n-deklination',
  title: 'n-Deklination',
  en: 'Weak masculine nouns',
  summary: 'der Kollege → den Kollegen · der Student, der Mensch, der Herr, der Name',
  lesson: [
    { t: 'p', text: 'A group of **masculine** nouns adds **-(e)n** in every case except the Nominativ singular. They are called _n-Deklination_ (weak nouns).' },
    { t: 'table', caption: 'der Kollege', head: ['', 'Singular', 'Plural'], rows: [
      ['Nom.', 'der Kollege', 'die Kollege**n**'],
      ['Akk.', 'den Kollege**n**', 'die Kollege**n**'],
      ['Dat.', 'dem Kollege**n**', 'den Kollege**n**'],
      ['Gen.', 'des Kollege**n**', 'der Kollege**n**'],
    ] },
    { t: 'h', text: 'Which nouns?' },
    { t: 'table', head: ['Group', 'Examples'], rows: [
      ['masculine ending in **-e** (people, animals, nationalities)', 'der Kollege, der Junge, der Kunde, der Neffe, der Löwe, der Affe, der Franzose, der Russe'],
      ['foreign words ending in **-ent, -ant, -ist, -at, -oge, -graf**', 'der Student, der Präsident, der Praktikant, der Polizist, der Tourist, der Journalist, der Kandidat, der Soldat, der Biologe, der Fotograf'],
      ['a few others', 'der Mensch, der Herr (**Herrn**), der Nachbar, der Bauer, der Held, der Bär, der Prinz'],
    ] },
    { t: 'ex', items: [
      ['Ich frage **den Polizisten** nach dem Weg.', 'I ask the police officer for directions.'],
      ['Das Büro gehört **dem Präsidenten**.', 'The office belongs to the president.'],
      ['Sehr geehrter **Herr** Meier → Ich schreibe **Herrn** Meier.', 'Herr → Herrn in Akk./Dat./Gen.'],
    ] },
    { t: 'tip', text: 'Not weak: nouns in **-er** like der Schweizer, der Lehrer (den Schweizer, dem Lehrer). And der/die Deutsche follows the adjective endings (ein Deutscher).' },
    { t: 'tip', text: 'Special: der Name → des Name**ns**, dem Name**n**; also der Gedanke, der Glaube, der Buchstabe, der Wille. And das Herz → des Herzens, dem Herzen.' },
  ],
  exercises: [
    { type: 'choice', q: 'Ich habe gestern ___ getroffen.', options: ['den Nachbar', 'den Nachbarn', 'dem Nachbar', 'der Nachbarn'], answer: 1, en: 'I met the neighbour yesterday.' },
    { type: 'choice', q: 'Kannst du ___ helfen?', options: ['dem Kunde', 'dem Kunden', 'den Kunde', 'der Kunden'], answer: 1, en: 'Can you help the customer?', explain: 'helfen + Dativ; der Kunde is weak → dem Kunden.' },
    { type: 'choice', q: 'Wie ist der Name ___?', options: ['des Studenten', 'des Students', 'der Student', 'des Studentes'], answer: 0, en: 'What is the student\'s name?' },
    { type: 'choice', q: 'Ich habe einen Brief an ___ Müller geschrieben.', options: ['Herr', 'Herrn', 'Herren', 'Herrs'], answer: 1, en: 'I wrote a letter to Mr Müller.' },
    { type: 'cloze', q: 'Der Arzt untersucht den ___. (Patient)', answers: ['Patienten'], en: 'The doctor examines the patient.' },
    { type: 'cloze', q: 'Wir fragen einen ___ nach dem Weg. (Passant)', answers: ['Passanten'], en: 'We ask a passer-by for directions.' },
    { type: 'cloze', q: 'Ich kenne den ___ nicht. (Junge)', answers: ['Jungen'], en: 'I don\'t know the boy.' },
    { type: 'cloze', q: 'Er gibt dem ___ ein Trinkgeld. (Fotograf)', answers: ['Fotografen'], en: 'He gives the photographer a tip.' },
    { type: 'cloze', q: 'Jeder ___ braucht Freunde. (Mensch)', answers: ['Mensch'], en: 'Every person needs friends.', explain: 'Nominativ singular → no -en.' },
  ],
  generators: ['ndeklination'],
}
