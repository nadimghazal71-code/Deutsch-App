import type { Topic } from '../types'

export const infinitivZu: Topic = {
  id: 'infinitiv-zu',
  title: 'Infinitiv mit zu & lassen',
  en: 'Infinitive with zu, lassen, brauchen … zu',
  summary: 'Ich habe keine Lust, … zu … · anzufangen · Es ist wichtig, … · lassen · brauchen nicht zu',
  lesson: [
    { t: 'p', text: 'After many verbs, nouns and adjectives, a second verb follows as **zu + Infinitiv** at the end of the sentence. The zu-clause is usually separated by a comma.' },
    { t: 'table', caption: 'Typical triggers', head: ['Type', 'Examples'], rows: [
      ['Verben', 'anfangen, aufhören, versuchen, vergessen, hoffen, planen, vorhaben, beschließen, bitten, erlauben, empfehlen'],
      ['Nomen + haben', 'Lust haben, Zeit haben, Angst haben, die Möglichkeit haben, Probleme haben'],
      ['Es ist + Adjektiv', 'Es ist wichtig / schwer / leicht / verboten / schön, …'],
    ] },
    { t: 'ex', items: [
      ['Ich habe keine Lust, heute **zu kochen**.', 'I don\'t feel like cooking today.'],
      ['Es ist wichtig, genug Wasser **zu trinken**.', 'It\'s important to drink enough water.'],
      ['Vergiss nicht, die Tür **abzuschließen**!', 'Don\'t forget to lock the door!'],
      ['Er hat versucht, mich **anzurufen**.', 'He tried to call me.'],
    ] },
    { t: 'tip', text: 'Separable verbs put **zu between prefix and verb**, as one word: anfangen → an**zu**fangen, einkaufen → ein**zu**kaufen.' },
    { t: 'h', text: 'No zu: modal verbs, lassen, and a few others' },
    { t: 'p', text: 'Modal verbs (können, müssen …), **werden**, **lassen**, and perception verbs like sehen/hören take the infinitive **without zu**: Ich **kann** schwimmen. Ich **höre** ihn singen.' },
    { t: 'h', text: 'lassen' },
    { t: 'p', text: '**lassen + Infinitiv** = have something done / let someone do something.' },
    { t: 'ex', items: [
      ['Ich **lasse** mein Auto **reparieren**.', 'I\'m having my car repaired.'],
      ['Sie **lässt** die Kinder draußen **spielen**.', 'She lets the children play outside.'],
      ['Ich habe mir die Haare schneiden **lassen**.', 'I had my hair cut. (Perfekt: haben + Infinitiv + lassen)'],
      ['**Lass** mich in Ruhe!', 'Leave me alone!'],
    ] },
    { t: 'h', text: 'brauchen nicht zu = müssen nicht' },
    { t: 'ex', items: [
      ['Du **brauchst** morgen nicht **zu kommen**.', 'You don\'t need to come tomorrow. (= Du musst nicht kommen.)'],
      ['Sie **brauchen** nur das Formular **auszufüllen**.', 'You only need to fill in the form.'],
    ] },
  ],
  exercises: [
    { type: 'choice', q: 'Ich habe keine Zeit, dich ___.', options: ['anrufen', 'anzurufen', 'zu anrufen', 'angerufen'], answer: 1, en: 'I don\'t have time to call you.', explain: 'Separable: an-zu-rufen.' },
    { type: 'choice', q: 'Ich kann heute nicht ___.', options: ['kommen', 'zu kommen', 'gekommen', 'zukommen'], answer: 0, en: 'I can\'t come today.', explain: 'Modal verb → no zu.' },
    { type: 'choice', q: 'Ich ___ meine Wohnung streichen.', options: ['lasse', 'lässt', 'lassen zu', 'bin'], answer: 0, en: 'I\'m having my flat painted.' },
    { type: 'choice', q: 'Du ___ nicht zu warten, ich komme allein.', options: ['musst', 'brauchst', 'sollst', 'kannst'], answer: 1, en: 'You don\'t need to wait, I\'ll come on my own.', explain: 'Only brauchen takes zu here.' },
    { type: 'cloze', q: 'Es ist verboten, hier ___. (parken)', answers: ['zu parken'], en: 'It is forbidden to park here.' },
    { type: 'cloze', q: 'Hast du Lust, am Samstag ___? (mitkommen)', answers: ['mitzukommen'], en: 'Do you feel like coming along on Saturday?' },
    { type: 'cloze', q: 'Ich versuche, jeden Tag früh ___. (aufstehen)', answers: ['aufzustehen'], en: 'I try to get up early every day.' },
    { type: 'cloze', q: 'Er hat vergessen, Milch ___. (kaufen)', answers: ['zu kaufen'], en: 'He forgot to buy milk.' },
    { type: 'cloze', q: 'Wir ___ das Paket liefern. (lassen, wir)', answers: ['lassen'], en: 'We are having the parcel delivered.' },
    { type: 'order', words: ['Ich', 'habe', 'vor,', 'nächstes', 'Jahr', 'nach', 'Kanada', 'zu', 'reisen'], end: '.', en: 'I plan to travel to Canada next year.' },
    { type: 'order', words: ['Es', 'ist', 'schwer,', 'eine', 'Wohnung', 'zu', 'finden'], end: '.', en: 'It\'s hard to find a flat.' },
    { type: 'transform', prompt: 'Ich lerne jeden Tag. Das ist wichtig. (start with „Es ist wichtig, …“)', answers: ['Es ist wichtig, jeden Tag zu lernen.'], en: 'It\'s important to study every day.' },
    { type: 'transform', prompt: 'Du musst nicht kochen. (brauchen … zu)', answers: ['Du brauchst nicht zu kochen.'], en: 'You don\'t need to cook.' },
  ],
}
