import type { Topic } from '../types'

const praesens: Topic = {
  id: 'a1-praesens', level: 'A1',
  title: 'Verben im Präsens',
  en: 'Present tense',
  summary: 'ich mache, du machst … · sein & haben · e→i, a→ä',
  lesson: [
    { t: 'p', text: 'German verbs change their ending for each person. Take the infinitive (**machen**), remove **-en** to get the stem (**mach-**), and add the ending.' },
    { t: 'table', caption: 'Regular verbs', head: ['', 'Endung', 'machen', 'arbeiten', 'heißen'], rows: [
      ['ich', '-e', 'mache', 'arbeite', 'heiße'], ['du', '-st', 'machst', 'arbeit**e**st', 'heißt'], ['er/sie/es', '-t', 'macht', 'arbeit**e**t', 'heißt'],
      ['wir', '-en', 'machen', 'arbeiten', 'heißen'], ['ihr', '-t', 'macht', 'arbeit**e**t', 'heißt'], ['sie/Sie', '-en', 'machen', 'arbeiten', 'heißen'],
    ] },
    { t: 'tip', text: 'Stems ending in **-t/-d** add an **e** (du arbeit**e**st). Stems ending in **-s/-ß/-z** only add **-t** for du (du heißt, du tanzt).' },
    { t: 'h', text: 'sein and haben — irregular, learn by heart' },
    { t: 'table', head: ['', 'sein', 'haben'], rows: [
      ['ich', 'bin', 'habe'], ['du', 'bist', 'hast'], ['er/sie/es', 'ist', 'hat'],
      ['wir', 'sind', 'haben'], ['ihr', 'seid', 'habt'], ['sie/Sie', 'sind', 'haben'],
    ] },
    { t: 'h', text: 'Vowel change in du and er/sie/es' },
    { t: 'p', text: 'Many common verbs change their vowel — **only for du and er/sie/es**.' },
    { t: 'table', head: ['Change', 'Infinitiv', 'du', 'er/sie/es'], rows: [
      ['e → i', 'sprechen, essen, geben, helfen, nehmen', 'sprichst, isst, gibst', 'spricht, isst, gibt'],
      ['e → ie', 'lesen, sehen', 'liest, siehst', 'liest, sieht'],
      ['a → ä', 'fahren, schlafen, tragen, waschen', 'fährst, schläfst', 'fährt, schläft'],
      ['au → äu', 'laufen', 'läufst', 'läuft'],
    ] },
    { t: 'ex', items: [
      ['Ich **spreche** Deutsch. Du **sprichst** Englisch.', 'I speak German. You speak English.'],
      ['Wir **fahren** nach Bern. Er **fährt** mit dem Zug.', 'We\'re going to Bern. He is going by train.'],
    ] },
  ],
  exercises: [
    { type: 'choice', q: 'Wir ___ in Zürich.', options: ['wohne', 'wohnt', 'wohnen', 'wohnst'], answer: 2, en: 'We live in Zurich.' },
    { type: 'choice', q: 'Du ___ sehr gut Deutsch.', options: ['sprechst', 'sprichst', 'spricht', 'sprechen'], answer: 1, en: 'You speak German very well.', explain: 'sprechen: e → i for du and er/sie/es.' },
    { type: 'choice', q: '___ du Kinder?', options: ['Habst', 'Hast', 'Hat', 'Haben'], answer: 1, en: 'Do you have children?' },
    { type: 'choice', q: 'Ihr ___ sehr nett.', options: ['seid', 'sind', 'seit', 'ist'], answer: 0, en: 'You (all) are very nice.', explain: 'ihr seid (with d!). seit = since.' },
    { type: 'cloze', q: 'Er ___ jeden Tag mit dem Velo. (fahren)', answers: ['fährt'], en: 'He rides his bike every day.' },
    { type: 'cloze', q: 'Was ___ du gern? (lesen)', answers: ['liest'], en: 'What do you like to read?' },
    { type: 'cloze', q: 'Sie ___ als Lehrerin. (arbeiten, sie = she)', answers: ['arbeitet'], en: 'She works as a teacher.' },
    { type: 'cloze', q: 'Ich ___ müde. (sein)', answers: ['bin'], en: 'I\'m tired.' },
    { type: 'cloze', q: 'Wie ___ du? (heißen)', answers: ['heißt', 'heisst'], en: 'What\'s your name?' },
    { type: 'order', words: ['Mein', 'Bruder', 'isst', 'kein', 'Fleisch'], end: '.', en: 'My brother doesn\'t eat meat.' },
  ],
  generators: ['praesens'],
}

const artikel: Topic = {
  id: 'a1-artikel', level: 'A1',
  title: 'Artikel & Nomen',
  en: 'Articles, nouns and plurals',
  summary: 'der/die/das · ein/eine · kein · Plural',
  lesson: [
    { t: 'p', text: 'Every German noun has a gender: **der** (masculine), **die** (feminine) or **das** (neuter). Nouns are always written with a **capital letter**. Always learn a noun **with its article**.' },
    { t: 'table', head: ['', 'maskulin', 'feminin', 'neutral', 'Plural'], rows: [
      ['bestimmt (the)', 'der Tisch', 'die Lampe', 'das Buch', 'die Tische'],
      ['unbestimmt (a)', 'ein Tisch', 'eine Lampe', 'ein Buch', '— Tische'],
      ['negativ (no)', 'kein Tisch', 'keine Lampe', 'kein Buch', 'keine Tische'],
    ] },
    { t: 'tip', text: 'Helpful rules: **-ung, -heit, -keit, -ion, -schaft** → die. **-chen, -lein** → das. Most nouns in **-e** → die. Days, months, seasons → der. In the plural the article is **always die**.' },
    { t: 'h', text: 'Plural forms' },
    { t: 'table', head: ['Ending', 'Examples'], rows: [
      ['-e (often with ¨)', 'der Tisch → die Tische, der Stuhl → die Stühle'],
      ['-(e)n', 'die Lampe → die Lampen, die Frau → die Frauen'],
      ['-er (with ¨)', 'das Buch → die Bücher, das Kind → die Kinder'],
      ['-s', 'das Auto → die Autos, das Hotel → die Hotels'],
      ['— (sometimes ¨)', 'der Lehrer → die Lehrer, die Mutter → die Mütter'],
    ] },
    { t: 'p', text: 'Use **ein/eine** when you mention something for the first time, **der/die/das** when it is known: _Da ist **ein** Hund. **Der** Hund ist groß._' },
  ],
  exercises: [
    { type: 'choice', q: '___ Zeitung liegt auf dem Tisch.', options: ['Der', 'Die', 'Das'], answer: 1, en: 'The newspaper is on the table.', explain: 'die Zeitung (-ung → die).' },
    { type: 'choice', q: 'Ist das ___ Handy? – Ja, das ist mein Handy.', options: ['ein', 'eine', 'einen'], answer: 0, en: 'Is that a mobile? – Yes, that\'s my mobile.', explain: 'das Handy → ein Handy.' },
    { type: 'choice', q: 'Ich habe ___ Zeit.', options: ['nicht', 'kein', 'keine'], answer: 2, en: 'I have no time.', explain: 'die Zeit → keine Zeit.' },
    { type: 'choice', q: 'das Kind → die ___', options: ['Kinde', 'Kinder', 'Kinds', 'Kindern'], answer: 1, en: 'the child → the children' },
    { type: 'choice', q: 'Die Bücher ___ neu.', options: ['ist', 'sind', 'bist'], answer: 1, en: 'The books are new.', explain: 'Plural → sind.' },
    { type: 'cloze', q: '___ Mädchen spielt im Garten. (the)', answers: ['Das'], en: 'The girl is playing in the garden.', explain: '-chen → das.' },
    { type: 'cloze', q: 'Da ist ___ Katze. (a)', answers: ['eine'], en: 'There\'s a cat.' },
    { type: 'cloze', q: 'die Frau → die ___', answers: ['Frauen'], en: 'the woman → the women' },
    { type: 'cloze', q: 'das Auto → die ___', answers: ['Autos'], en: 'the car → the cars' },
    { type: 'cloze', q: 'Das ist ___ Stuhl, das ist ein Tisch! (not a)', answers: ['kein'], en: 'That\'s not a chair, that\'s a table!' },
  ],
}

const akkusativ: Topic = {
  id: 'a1-akkusativ', level: 'A1',
  title: 'Nominativ & Akkusativ',
  en: 'Subject and direct object',
  summary: 'der → den · ein → einen · mich, dich, ihn …',
  lesson: [
    { t: 'p', text: 'The **subject** (who does something) is in the **Nominativ**. The **direct object** (what or whom) is in the **Akkusativ**. Good news: only the **masculine** article changes!' },
    { t: 'table', head: ['', 'maskulin', 'feminin', 'neutral', 'Plural'], rows: [
      ['Nominativ', 'der / ein / kein', 'die / eine', 'das / ein', 'die / keine'],
      ['Akkusativ', '**den / einen / keinen**', 'die / eine', 'das / ein', 'die / keine'],
    ] },
    { t: 'ex', items: [
      ['**Der Mann** kauft **einen Tisch**.', 'The man is buying a table. (Nom. – Akk.)'],
      ['Ich habe **keinen Hunger**.', 'I\'m not hungry. (der Hunger → keinen)'],
      ['Siehst du **den Bus**?', 'Can you see the bus?'],
    ] },
    { t: 'p', text: 'Many verbs take an Akkusativ object: **haben, brauchen, kaufen, sehen, suchen, finden, möchten, es gibt, essen, trinken, lesen, besuchen, fragen, kennen**.' },
    { t: 'h', text: 'Personal pronouns' },
    { t: 'table', head: ['Nominativ', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie/Sie'], rows: [
      ['Akkusativ', 'mich', 'dich', '**ihn**', 'sie', 'es', 'uns', 'euch', 'sie/Sie'],
    ] },
    { t: 'ex', items: [
      ['Kennst du **ihn**? – Ja, ich kenne **ihn** gut.', 'Do you know him? – Yes, I know him well.'],
      ['Ich liebe **dich**.', 'I love you.'],
    ] },
  ],
  exercises: [
    { type: 'choice', q: 'Ich brauche ___ Stift.', options: ['ein', 'einen', 'eine'], answer: 1, en: 'I need a pen.', explain: 'der Stift, Akkusativ → einen.' },
    { type: 'choice', q: 'Es gibt hier ___ Supermarkt.', options: ['kein', 'keinen', 'keine'], answer: 1, en: 'There\'s no supermarket here.', explain: 'es gibt + Akkusativ; der Supermarkt → keinen.' },
    { type: 'choice', q: '___ Kaffee ist heiß.', options: ['Der', 'Den', 'Dem'], answer: 0, en: 'The coffee is hot.', explain: 'Subject → Nominativ: der.' },
    { type: 'choice', q: 'Wo ist Peter? Ich sehe ___ nicht.', options: ['er', 'ihn', 'ihm'], answer: 1, en: 'Where is Peter? I can\'t see him.' },
    { type: 'choice', q: 'Besuchst du ___ morgen?', options: ['wir', 'uns', 'unser'], answer: 1, en: 'Will you visit us tomorrow?' },
    { type: 'cloze', q: 'Ich kaufe ___ Apfel. (a)', answers: ['einen'], en: 'I\'m buying an apple.' },
    { type: 'cloze', q: 'Hast du ___ Bruder? (a)', answers: ['einen'], en: 'Do you have a brother?' },
    { type: 'cloze', q: 'Ich suche ___ Bahnhof. (the)', answers: ['den'], en: 'I\'m looking for the station.' },
    { type: 'cloze', q: 'Wir trinken ___ Wasser. (the)', answers: ['das'], en: 'We\'re drinking the water.', explain: 'Neuter doesn\'t change.' },
    { type: 'cloze', q: 'Kannst du ___ hören? (me)', answers: ['mich'], en: 'Can you hear me?' },
  ],
  generators: ['akkusativ'],
}

const possessiv: Topic = {
  id: 'a1-possessiv', level: 'A1',
  title: 'Possessivartikel',
  en: 'my, your, his, her …',
  summary: 'mein, dein, sein, ihr, unser, euer, ihr/Ihr',
  lesson: [
    { t: 'table', head: ['Person', 'Possessiv', 'Beispiel'], rows: [
      ['ich', 'mein', 'mein Vater'], ['du', 'dein', 'dein Auto'], ['er / es', 'sein', 'sein Hund'], ['sie (she)', 'ihr', 'ihr Freund'],
      ['wir', 'unser', 'unser Haus'], ['ihr', 'euer', 'eure Wohnung'], ['sie (they)', 'ihr', 'ihre Kinder'], ['Sie (formal)', 'Ihr', 'Ihr Name'],
    ] },
    { t: 'p', text: 'Possessive articles take the **same endings as ein/kein** — the ending depends on the noun that follows, not on the owner.' },
    { t: 'table', head: ['', 'maskulin', 'feminin', 'neutral', 'Plural'], rows: [
      ['Nominativ', 'mein Bruder', 'mein**e** Schwester', 'mein Kind', 'mein**e** Eltern'],
      ['Akkusativ', 'mein**en** Bruder', 'mein**e** Schwester', 'mein Kind', 'mein**e** Eltern'],
    ] },
    { t: 'tip', text: '**euer** loses its e when it has an ending: eu**r**e Mutter, eu**r**en Vater.' },
    { t: 'ex', items: [
      ['Das ist **meine** Mutter und das ist **mein** Vater.', 'This is my mother and this is my father.'],
      ['Anna sucht **ihren** Schlüssel.', 'Anna is looking for her key.'],
      ['Wie ist **Ihre** Telefonnummer?', 'What is your phone number? (formal)'],
    ] },
  ],
  exercises: [
    { type: 'choice', q: 'Wie heißt ___ Mutter? (du)', options: ['dein', 'deine', 'deinen'], answer: 1, en: 'What is your mother\'s name?' },
    { type: 'choice', q: 'Tom ruft ___ Freundin an.', options: ['seine', 'ihre', 'sein'], answer: 0, en: 'Tom calls his girlfriend.', explain: 'Owner = er → sein; die Freundin → seine.' },
    { type: 'choice', q: 'Lisa besucht ___ Bruder.', options: ['seinen', 'ihren', 'ihr'], answer: 1, en: 'Lisa is visiting her brother.', explain: 'Owner = sie → ihr; der Bruder (Akk.) → ihren.' },
    { type: 'choice', q: 'Das ist ___ Haus. (wir)', options: ['unser', 'unsere', 'unseren'], answer: 0, en: 'That\'s our house.' },
    { type: 'cloze', q: 'Ich finde ___ Brille nicht. (ich)', answers: ['meine'], en: 'I can\'t find my glasses.' },
    { type: 'cloze', q: 'Kinder, wo sind ___ Schuhe? (ihr)', answers: ['eure'], en: 'Children, where are your shoes?' },
    { type: 'cloze', q: 'Herr Meier, ist das ___ Auto? (Sie)', answers: ['Ihr'], en: 'Mr Meier, is this your car?' },
    { type: 'cloze', q: 'Er verkauft ___ Computer. (er)', answers: ['seinen'], en: 'He\'s selling his computer.' },
  ],
  generators: ['possessiv'],
}

const fragen: Topic = {
  id: 'a1-fragen', level: 'A1',
  title: 'Fragen & Satzbau',
  en: 'Questions and word order',
  summary: 'W-Fragen · Ja/Nein-Fragen · Verb auf Position 2',
  lesson: [
    { t: 'p', text: 'In a normal sentence the **verb is in position 2**. Position 1 can be the subject or something else — then the subject comes after the verb.' },
    { t: 'ex', items: [
      ['Ich **gehe** heute ins Kino.', 'I\'m going to the cinema today.'],
      ['Heute **gehe** ich ins Kino.', 'Today I\'m going to the cinema.'],
    ] },
    { t: 'h', text: 'W-questions: W-word + verb + subject' },
    { t: 'table', head: ['W-Wort', 'English', 'Beispiel'], rows: [
      ['wer', 'who', 'Wer ist das?'], ['was', 'what', 'Was machst du?'], ['wo', 'where', 'Wo wohnst du?'],
      ['woher', 'where from', 'Woher kommst du?'], ['wohin', 'where to', 'Wohin fährst du?'], ['wann', 'when', 'Wann beginnt der Kurs?'],
      ['wie', 'how', 'Wie heißt du?'], ['wie viel / wie viele', 'how much / many', 'Wie viel kostet das?'], ['warum', 'why', 'Warum lernst du Deutsch?'],
      ['welcher/welche/welches', 'which', 'Welcher Bus fährt zum Bahnhof?'],
    ] },
    { t: 'h', text: 'Yes/no questions: the verb goes first' },
    { t: 'ex', items: [
      ['**Kommst** du morgen? – Ja. / Nein.', 'Are you coming tomorrow?'],
      ['**Hast** du Zeit? – Nein, leider nicht.', 'Do you have time? – No, unfortunately not.'],
      ['Kommst du nicht? – **Doch**!', 'Aren\'t you coming? – Yes, I am! (doch = yes to a negative question)'],
    ] },
  ],
  exercises: [
    { type: 'choice', q: '___ kommst du? – Aus Spanien.', options: ['Wo', 'Woher', 'Wohin', 'Wie'], answer: 1, en: 'Where are you from? – From Spain.' },
    { type: 'choice', q: '___ kostet der Kaffee? – 4 Franken.', options: ['Wie viel', 'Wie viele', 'Wann', 'Was'], answer: 0, en: 'How much is the coffee? – 4 francs.' },
    { type: 'choice', q: '___ beginnt der Film? – Um acht.', options: ['Wo', 'Wann', 'Wer', 'Warum'], answer: 1, en: 'When does the film start? – At eight.' },
    { type: 'choice', q: 'Hast du keinen Hunger? – ___, ich habe großen Hunger!', options: ['Ja', 'Nein', 'Doch'], answer: 2, en: 'Aren\'t you hungry? – Yes, I\'m very hungry!', explain: 'Positive answer to a negative question → doch.' },
    { type: 'order', words: ['Wo', 'wohnen', 'Sie'], end: '?', en: 'Where do you live?' },
    { type: 'order', words: ['Sprichst', 'du', 'Französisch'], end: '?', en: 'Do you speak French?' },
    { type: 'order', words: ['Morgen', 'fahre', 'ich', 'nach', 'Basel'], end: '.', en: 'Tomorrow I\'m going to Basel.' },
    { type: 'order', words: ['Warum', 'lernst', 'du', 'Deutsch'], end: '?', en: 'Why are you learning German?' },
    { type: 'transform', prompt: 'Du trinkst Kaffee. (Ja/Nein-Frage)', answers: ['Trinkst du Kaffee?'], en: 'Do you drink coffee?' },
    { type: 'transform', prompt: 'Er arbeitet heute. (start with „Heute …“)', answers: ['Heute arbeitet er.'], en: 'He is working today.' },
  ],
}

const negation: Topic = {
  id: 'a1-negation', level: 'A1',
  title: 'nicht oder kein?',
  en: 'Negation',
  summary: 'kein + Nomen · nicht für alles andere',
  lesson: [
    { t: 'p', text: '**kein** negates a noun that would otherwise have **ein** or **no article**. **nicht** negates everything else: verbs, adjectives, adverbs, names, and nouns with **der/die/das** or a possessive.' },
    { t: 'table', head: ['Positive', 'Negative', 'Rule'], rows: [
      ['Ich habe ein Auto.', 'Ich habe **kein** Auto.', 'ein → kein'],
      ['Ich trinke Kaffee.', 'Ich trinke **keinen** Kaffee.', 'no article → kein'],
      ['Das ist mein Auto.', 'Das ist **nicht** mein Auto.', 'possessive → nicht'],
      ['Ich komme.', 'Ich komme **nicht**.', 'verb → nicht'],
      ['Das ist teuer.', 'Das ist **nicht** teuer.', 'adjective → nicht'],
    ] },
    { t: 'p', text: '**kein** has the same endings as **ein** (keinen in the masculine Akkusativ, keine for feminine and plural).' },
    { t: 'tip', text: 'nicht usually goes to the end — but **before** adjectives, places, and the second part of the verb: Ich bin **nicht** müde. Ich wohne **nicht** in Bern. Ich habe es **nicht** gesehen.' },
  ],
  exercises: [
    { type: 'choice', q: 'Ich habe ___ Geschwister.', options: ['nicht', 'kein', 'keine'], answer: 2, en: 'I don\'t have any brothers or sisters.' },
    { type: 'choice', q: 'Das Wetter ist ___ gut.', options: ['nicht', 'kein', 'keine'], answer: 0, en: 'The weather isn\'t good.' },
    { type: 'choice', q: 'Wir haben ___ Auto.', options: ['nicht', 'kein', 'keinen'], answer: 1, en: 'We don\'t have a car.' },
    { type: 'choice', q: 'Ich kenne den Mann ___.', options: ['nicht', 'kein', 'keinen'], answer: 0, en: 'I don\'t know the man.' },
    { type: 'choice', q: 'Er trinkt ___ Alkohol.', options: ['nicht', 'kein', 'keinen'], answer: 2, en: 'He doesn\'t drink alcohol.', explain: 'der Alkohol, no article → keinen.' },
    { type: 'cloze', q: 'Heute habe ich ___ Zeit.', answers: ['keine'], en: 'I have no time today.' },
    { type: 'cloze', q: 'Anna kommt heute ___.', answers: ['nicht'], en: 'Anna isn\'t coming today.' },
    { type: 'transform', prompt: 'Ich habe einen Hund. (negate)', answers: ['Ich habe keinen Hund.'], en: 'I don\'t have a dog.' },
    { type: 'transform', prompt: 'Sie wohnt in Luzern. (negate)', answers: ['Sie wohnt nicht in Luzern.'], en: 'She doesn\'t live in Lucerne.' },
  ],
}

const modal: Topic = {
  id: 'a1-modalverben', level: 'A1',
  title: 'Modalverben',
  en: 'Modal verbs',
  summary: 'können, müssen, wollen, dürfen, sollen, möchten · Infinitiv am Ende',
  lesson: [
    { t: 'p', text: 'Modal verbs change the meaning of another verb. The **modal verb** is conjugated in **position 2**, the other verb goes to the **end** as an **infinitive**.' },
    { t: 'ex', items: [['Ich **kann** gut **schwimmen**.', 'I can swim well.'], ['Wir **müssen** morgen früh **aufstehen**.', 'We have to get up early tomorrow.']] },
    { t: 'table', head: ['', 'können', 'müssen', 'wollen', 'dürfen', 'sollen', 'möchten'], rows: [
      ['ich', '**kann**', '**muss**', '**will**', '**darf**', 'soll', 'möchte'],
      ['du', 'kannst', 'musst', 'willst', 'darfst', 'sollst', 'möchtest'],
      ['er/sie/es', '**kann**', '**muss**', '**will**', '**darf**', 'soll', 'möchte'],
      ['wir', 'können', 'müssen', 'wollen', 'dürfen', 'sollen', 'möchten'],
      ['ihr', 'könnt', 'müsst', 'wollt', 'dürft', 'sollt', 'möchtet'],
      ['sie/Sie', 'können', 'müssen', 'wollen', 'dürfen', 'sollen', 'möchten'],
    ] },
    { t: 'tip', text: 'ich and er/sie/es are **identical** and have **no ending** (ich kann, er kann).' },
    { t: 'table', head: ['Verb', 'Meaning'], rows: [
      ['können', 'can, be able to (ability, possibility)'], ['müssen', 'must, have to'], ['wollen', 'want to (strong wish/plan)'],
      ['möchten', 'would like to (polite)'], ['dürfen', 'may, be allowed to — nicht dürfen = must not'], ['sollen', 'should, be supposed to (someone else wants it)'],
    ] },
  ],
  exercises: [
    { type: 'choice', q: 'Ich ___ heute nicht kommen. Ich bin krank.', options: ['kann', 'kannst', 'können'], answer: 0, en: 'I can\'t come today. I\'m ill.' },
    { type: 'choice', q: 'Hier ___ man nicht rauchen.', options: ['darf', 'darfst', 'dürfen'], answer: 0, en: 'You\'re not allowed to smoke here.' },
    { type: 'choice', q: '___ du mir helfen?', options: ['Kannst', 'Kann', 'Könnt'], answer: 0, en: 'Can you help me?' },
    { type: 'choice', q: 'Wir ___ einen Kaffee, bitte.', options: ['möchte', 'möchten', 'möchtet'], answer: 1, en: 'We\'d like a coffee, please.' },
    { type: 'cloze', q: 'Er ___ Arzt werden. (wollen)', answers: ['will'], en: 'He wants to become a doctor.' },
    { type: 'cloze', q: 'Ihr ___ leise sein! (müssen)', answers: ['müsst'], en: 'You have to be quiet!' },
    { type: 'order', words: ['Ich', 'muss', 'heute', 'lange', 'arbeiten'], end: '.', en: 'I have to work late today.' },
    { type: 'order', words: ['Kannst', 'du', 'Gitarre', 'spielen'], end: '?', en: 'Can you play the guitar?' },
    { type: 'transform', prompt: 'Ich lerne Deutsch. (+ wollen)', answers: ['Ich will Deutsch lernen.'], en: 'I want to learn German.' },
  ],
  generators: ['modal'],
}

const trennbar: Topic = {
  id: 'a1-trennbar', level: 'A1',
  title: 'Trennbare Verben',
  en: 'Separable verbs',
  summary: 'anrufen → ich rufe … an · aufstehen, einkaufen, fernsehen',
  lesson: [
    { t: 'p', text: 'Many verbs have a **prefix** that separates in the present: the verb stem goes to **position 2**, the prefix goes to the **end**.' },
    { t: 'ex', items: [
      ['anrufen → Ich **rufe** dich morgen **an**.', 'I\'ll call you tomorrow.'],
      ['aufstehen → Wir **stehen** um 7 Uhr **auf**.', 'We get up at 7.'],
      ['einkaufen → **Kaufst** du heute **ein**?', 'Are you going shopping today?'],
    ] },
    { t: 'table', caption: 'Common separable prefixes', head: ['Prefix', 'Examples'], rows: [
      ['an-', 'anrufen, ankommen, anfangen, anziehen'], ['auf-', 'aufstehen, aufmachen, aufräumen, aufhören'],
      ['aus-', 'aussteigen, ausgehen, aussehen'], ['ein-', 'einkaufen, einladen, einsteigen, einschlafen'],
      ['mit-', 'mitkommen, mitbringen, mitmachen'], ['zu-', 'zumachen, zuhören'], ['fern-, weg-, zurück-', 'fernsehen, weggehen, zurückkommen'],
    ] },
    { t: 'tip', text: 'With a modal verb, the verb stays together at the end: Ich **muss** morgen früh **aufstehen**. The stress is on the prefix: **AN**rufen.' },
  ],
  exercises: [
    { type: 'choice', q: 'Der Zug ___ um 10 Uhr an.', options: ['kommt', 'ankommt', 'kommen'], answer: 0, en: 'The train arrives at 10.' },
    { type: 'choice', q: 'Ich möchte heute Abend ___.', options: ['fern sehe', 'fernsehen', 'sehe fern'], answer: 1, en: 'I\'d like to watch TV tonight.', explain: 'With a modal verb: infinitive together at the end.' },
    { type: 'cloze', q: 'Wann ___ der Film an? (anfangen)', answers: ['fängt'], en: 'When does the film start?' },
    { type: 'cloze', q: 'Ich ___ jeden Samstag ein. (einkaufen)', answers: ['kaufe'], en: 'I go shopping every Saturday.' },
    { type: 'order', words: ['Ich', 'rufe', 'dich', 'heute', 'Abend', 'an'], end: '.', en: 'I\'ll call you this evening.' },
    { type: 'order', words: ['Kommst', 'du', 'mit', 'ins', 'Kino'], end: '?', en: 'Are you coming to the cinema with me?', alt: [['Kommst', 'du', 'ins', 'Kino', 'mit']] },
    { type: 'order', words: ['Wir', 'stehen', 'morgen', 'früh', 'auf'], end: '.', en: 'We\'re getting up early tomorrow.' },
    { type: 'cloze', q: 'Du ___ heute dein Zimmer auf. (aufräumen)', answers: ['räumst'], en: 'You\'re tidying your room today.' },
  ],
  generators: ['trennbar'],
}

const imperativ: Topic = {
  id: 'a1-imperativ', level: 'A1',
  title: 'Imperativ',
  en: 'Giving instructions',
  summary: 'Komm! · Kommt! · Kommen Sie!',
  lesson: [
    { t: 'table', head: ['Form', 'How', 'Beispiel'], rows: [
      ['du', 'du-form without **-st** and without du', 'du kommst → **Komm!** du fährst → **Fahr!**'],
      ['ihr', 'ihr-form without ihr', 'ihr kommt → **Kommt!**'],
      ['Sie', 'verb first + Sie', '**Kommen Sie!**'],
      ['wir', 'verb first + wir', '**Gehen wir!** (Let\'s go!)'],
    ] },
    { t: 'tip', text: 'Vowel change **e → i/ie** stays (sprich! lies! nimm!), but **a → ä** disappears (du fährst → fahr!). sein: **sei! seid! seien Sie!**' },
    { t: 'p', text: 'Separable verbs: prefix at the end — **Mach** bitte das Fenster **zu**! Add **bitte**, **doch** or **mal** to sound friendlier: Komm doch mal her!' },
  ],
  exercises: [
    { type: 'choice', q: '___ bitte langsamer! (du, sprechen)', options: ['Sprech', 'Sprich', 'Sprichst'], answer: 1, en: 'Please speak more slowly!' },
    { type: 'choice', q: '___ Sie bitte Platz!', options: ['Nimm', 'Nehmt', 'Nehmen'], answer: 2, en: 'Please take a seat!' },
    { type: 'choice', q: 'Kinder, ___ leise!', options: ['sei', 'seid', 'sind'], answer: 1, en: 'Children, be quiet!' },
    { type: 'cloze', q: '___ nicht so schnell! (du, fahren)', answers: ['Fahr', 'Fahre'], en: 'Don\'t drive so fast!' },
    { type: 'cloze', q: '___ bitte die Tür zu! (du, machen)', answers: ['Mach', 'Mache'], en: 'Please close the door!' },
    { type: 'cloze', q: '___ das Buch! (ihr, lesen)', answers: ['Lest'], en: 'Read the book!' },
    { type: 'transform', prompt: 'Du hilfst mir. (Imperativ)', answers: ['Hilf mir!', 'Hilf mir bitte!'], en: 'Help me!' },
    { type: 'transform', prompt: 'Sie warten hier. (Imperativ)', answers: ['Warten Sie hier!', 'Warten Sie bitte hier!'], en: 'Wait here!' },
  ],
  generators: ['imperativ'],
}

const praepositionen: Topic = {
  id: 'a1-praepositionen', level: 'A1',
  title: 'Präpositionen: Zeit & Ort',
  en: 'Prepositions of time and place',
  summary: 'am Montag, um 8 Uhr, im Mai · in, aus, nach, zu, bei',
  lesson: [
    { t: 'h', text: 'Time' },
    { t: 'table', head: ['Präposition', 'Use', 'Beispiel'], rows: [
      ['**um**', 'clock time', 'um 8 Uhr'], ['**am**', 'days, dates, parts of the day', 'am Montag, am 3. Mai, am Abend'],
      ['**im**', 'months, seasons', 'im Juli, im Winter'], ['**von … bis**', 'from … to', 'von 9 bis 17 Uhr'], ['**ab**', 'from … on', 'ab Montag'],
    ] },
    { t: 'tip', text: 'Exception: **in der Nacht**, and no preposition for years: Ich bin **2020** nach Zürich gekommen.' },
    { t: 'h', text: 'Place' },
    { t: 'table', head: ['Question', 'Countries/cities', 'People / buildings'], rows: [
      ['Wo? (where)', '**in** der Schweiz, **in** Bern', '**bei** meiner Mutter, **beim** Arzt, **im** Büro'],
      ['Wohin? (where to)', '**nach** Deutschland, **nach** Bern, **in** die Schweiz', '**zu** meiner Mutter, **zum** Arzt, **ins** Büro'],
      ['Woher? (where from)', '**aus** Spanien, **aus** der Türkei', '**von** meiner Mutter, **vom** Arzt'],
    ] },
    { t: 'tip', text: 'Countries with an article (die Schweiz, die Türkei, die USA) use **in** instead of **nach**: in die Schweiz. **nach Hause** = (going) home, **zu Hause** = at home.' },
  ],
  exercises: [
    { type: 'choice', q: 'Der Kurs beginnt ___ 9 Uhr.', options: ['am', 'um', 'im'], answer: 1, en: 'The course starts at 9 o\'clock.' },
    { type: 'choice', q: 'Wir fahren ___ Juli in Urlaub.', options: ['am', 'um', 'im'], answer: 2, en: 'We\'re going on holiday in July.' },
    { type: 'choice', q: 'Ich habe ___ Freitag frei.', options: ['am', 'um', 'im'], answer: 0, en: 'I have Friday off.' },
    { type: 'choice', q: 'Ich fliege morgen ___ Wien.', options: ['in', 'nach', 'zu'], answer: 1, en: 'I\'m flying to Vienna tomorrow.' },
    { type: 'choice', q: 'Maria kommt ___ Italien.', options: ['aus', 'von', 'nach'], answer: 0, en: 'Maria comes from Italy.' },
    { type: 'choice', q: 'Ich gehe heute ___ Arzt.', options: ['beim', 'zum', 'nach'], answer: 1, en: 'I\'m going to the doctor today.' },
    { type: 'choice', q: 'Ich bin heute Abend ___ Hause.', options: ['nach', 'zu', 'bei'], answer: 1, en: 'I\'m at home this evening.' },
    { type: 'cloze', q: 'Wir wohnen ___ der Schweiz.', answers: ['in'], en: 'We live in Switzerland.' },
    { type: 'cloze', q: 'Das Geschäft ist ___ 8 bis 18 Uhr geöffnet.', answers: ['von'], en: 'The shop is open from 8 am to 6 pm.' },
    { type: 'cloze', q: 'Ich war gestern ___ meiner Freundin. (at her place)', answers: ['bei'], en: 'I was at my girlfriend\'s yesterday.' },
  ],
}

const perfektA1: Topic = {
  id: 'a1-perfekt', level: 'A1',
  title: 'Perfekt (Einstieg)',
  en: 'Talking about the past',
  summary: 'haben/sein + Partizip II · ge-…-t / ge-…-en',
  lesson: [
    { t: 'p', text: 'In spoken German the past is mostly expressed with the **Perfekt**: **haben** or **sein** (position 2) + **Partizip II** (at the end).' },
    { t: 'ex', items: [['Ich **habe** Pizza **gegessen**.', 'I ate pizza.'], ['Wir **sind** nach Bern **gefahren**.', 'We went to Bern.']] },
    { t: 'table', caption: 'Partizip II', head: ['Type', 'Pattern', 'Beispiele'], rows: [
      ['regular', 'ge- + stem + **-t**', 'machen → gemacht, kaufen → gekauft, arbeiten → gearbeitet'],
      ['irregular', 'ge- + (new) stem + **-en**', 'essen → gegessen, fahren → gefahren, trinken → getrunken'],
    ] },
    { t: 'h', text: 'haben or sein?' },
    { t: 'p', text: 'Most verbs use **haben**. Use **sein** with verbs of **movement** from A to B (gehen, fahren, fliegen, kommen) and **change of state** (aufstehen, einschlafen), plus **sein, bleiben, passieren**.' },
  ],
  exercises: [
    { type: 'choice', q: 'Ich ___ gestern Fußball gespielt.', options: ['habe', 'bin', 'hat'], answer: 0, en: 'I played football yesterday.' },
    { type: 'choice', q: 'Wir ___ nach Italien gefahren.', options: ['haben', 'sind', 'seid'], answer: 1, en: 'We went to Italy.' },
    { type: 'choice', q: 'Was hast du am Wochenende ___?', options: ['gemacht', 'machen', 'gemachen'], answer: 0, en: 'What did you do at the weekend?' },
    { type: 'cloze', q: 'Er hat ein Buch ___. (kaufen)', answers: ['gekauft'], en: 'He bought a book.' },
    { type: 'cloze', q: 'Ich habe Wasser ___. (trinken)', answers: ['getrunken'], en: 'I drank water.' },
    { type: 'cloze', q: 'Sie ___ um 7 Uhr nach Hause gekommen. (sie = she)', answers: ['ist'], en: 'She came home at 7.' },
    { type: 'order', words: ['Ich', 'habe', 'gestern', 'lange', 'geschlafen'], end: '.', en: 'I slept late yesterday.' },
    { type: 'transform', prompt: 'Ich koche Spaghetti. (Perfekt)', answers: ['Ich habe Spaghetti gekocht.'], en: 'I cooked spaghetti.' },
  ],
  generators: ['perfekt'],
}

export const A1_TOPICS: Topic[] = [praesens, artikel, akkusativ, possessiv, fragen, negation, modal, trennbar, imperativ, praepositionen, perfektA1]
