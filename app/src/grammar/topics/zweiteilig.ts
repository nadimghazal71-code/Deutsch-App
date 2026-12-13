import type { Topic } from '../types'

export const zweiteilig: Topic = {
  id: 'zweiteilige-konnektoren',
  title: 'Zweiteilige Konnektoren',
  en: 'Two-part connectors',
  summary: 'sowohl … als auch · weder … noch · entweder … oder · nicht nur … sondern auch · zwar … aber · je … desto',
  lesson: [
    { t: 'table', head: ['Connector', 'Meaning', 'Example'], rows: [
      ['sowohl … als auch', 'both … and', 'Ich spreche **sowohl** Deutsch **als auch** Französisch.'],
      ['weder … noch', 'neither … nor', 'Er trinkt **weder** Kaffee **noch** Tee.'],
      ['entweder … oder', 'either … or', '**Entweder** wir gehen ins Kino **oder** wir bleiben zu Hause.'],
      ['nicht nur … sondern auch', 'not only … but also', 'Sie ist **nicht nur** klug, **sondern auch** lustig.'],
      ['zwar … aber', 'admittedly … but', 'Die Wohnung ist **zwar** klein, **aber** sehr gemütlich.'],
      ['je … desto / umso', 'the more … the more', '**Je** mehr ich übe, **desto** besser spreche ich.'],
    ] },
    { t: 'h', text: 'je … desto: special word order' },
    { t: 'p', text: '**je + comparative** starts a subordinate clause (**verb at the end**); **desto + comparative** is followed directly by the **verb** of the main clause.' },
    { t: 'ex', items: [
      ['**Je** älter er **wird**, **desto** ruhiger **ist** er.', 'The older he gets, the calmer he is.'],
      ['**Je** früher wir **losfahren**, **umso** weniger Verkehr **gibt** es.', 'The earlier we leave, the less traffic there is.'],
    ] },
    { t: 'tip', text: 'weder … noch already contains the negation — never add nicht or kein: Ich habe **weder** Zeit **noch** Geld. (not: keine Zeit)' },
  ],
  exercises: [
    { type: 'choice', q: 'Ich mag ___ Katzen als auch Hunde.', options: ['weder', 'sowohl', 'entweder', 'zwar'], answer: 1, en: 'I like both cats and dogs.' },
    { type: 'choice', q: 'Er hat weder ein Auto ___ ein Velo.', options: ['oder', 'noch', 'sondern', 'aber'], answer: 1, en: 'He has neither a car nor a bike.' },
    { type: 'choice', q: 'Wir fahren entweder mit dem Zug ___ mit dem Bus.', options: ['oder', 'noch', 'als auch', 'aber'], answer: 0, en: 'We\'ll go either by train or by bus.' },
    { type: 'choice', q: 'Das Hotel war nicht nur teuer, ___ auch laut.', options: ['aber', 'sondern', 'oder', 'noch'], answer: 1, en: 'The hotel was not only expensive but also noisy.' },
    { type: 'choice', q: 'Je mehr man liest, ___ mehr weiß man.', options: ['je', 'desto', 'als', 'so'], answer: 1, en: 'The more you read, the more you know.' },
    { type: 'choice', q: 'Der Job ist zwar anstrengend, ___ er macht Spaß.', options: ['sondern', 'aber', 'oder', 'noch'], answer: 1, en: 'The job is tiring, admittedly, but it\'s fun.' },
    { type: 'cloze', q: 'Ich habe ___ Hunger noch Durst.', answers: ['weder'], en: 'I\'m neither hungry nor thirsty.' },
    { type: 'cloze', q: 'Sie spricht sowohl Italienisch ___ ___ Spanisch.', answers: ['als auch'], en: 'She speaks both Italian and Spanish.' },
    { type: 'order', words: ['Je', 'länger', 'ich', 'warte,', 'desto', 'nervöser', 'werde', 'ich'], end: '.', en: 'The longer I wait, the more nervous I get.' },
    { type: 'order', words: ['Entweder', 'du', 'kommst', 'mit', 'oder', 'du', 'bleibst', 'hier'], end: '.', en: 'Either you come along or you stay here.' },
    { type: 'transform', prompt: 'Er trinkt keinen Kaffee. Er trinkt keinen Tee. (weder … noch – start with „Er trinkt …“)', answers: ['Er trinkt weder Kaffee noch Tee.'], en: 'He drinks neither coffee nor tea.', explain: 'weder … noch replaces kein/nicht.' },
    { type: 'transform', prompt: 'Das Essen war gut. Es war auch billig. (nicht nur … sondern auch – start with „Das Essen war …“)', answers: ['Das Essen war nicht nur gut, sondern auch billig.'], en: 'The food was not only good but also cheap.' },
  ],
}
