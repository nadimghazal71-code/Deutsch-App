import type { Topic } from '../types'

const dativ: Topic = {
  id: 'a2-dativ', level: 'A2',
  title: 'Dativ',
  en: 'The dative case',
  summary: 'dem/der/dem/den + -n · mir, dir, ihm · helfen, gefallen, gehören',
  lesson: [
    { t: 'p', text: 'The Dativ is the case of the **indirect object** (to whom / for whom) and follows certain verbs and prepositions.' },
    { t: 'table', head: ['', 'maskulin', 'feminin', 'neutral', 'Plural'], rows: [
      ['bestimmt', '**dem** Mann', '**der** Frau', '**dem** Kind', '**den** Kinder**n**'],
      ['unbestimmt', '**einem** Mann', '**einer** Frau', '**einem** Kind', '— Kinder**n**'],
      ['kein / mein', 'keinem / meinem', 'keiner / meiner', 'keinem / meinem', 'keinen / meinen Kinder**n**'],
    ] },
    { t: 'tip', text: 'Plural nouns add **-n** in the Dativ (den Kinder**n**, mit meinen Freunde**n**) — unless they already end in -n or -s (den Frauen, den Autos).' },
    { t: 'h', text: 'Personal pronouns' },
    { t: 'table', head: ['Nominativ', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie/Sie'], rows: [
      ['Dativ', '**mir**', '**dir**', '**ihm**', '**ihr**', '**ihm**', 'uns', 'euch', '**ihnen/Ihnen**'],
    ] },
    { t: 'h', text: 'Verbs with Dativ' },
    { t: 'p', text: '**helfen, danken, gefallen, gehören, passen, schmecken, antworten, gratulieren, zuhören, fehlen, wehtun**, and verbs with two objects (geben, schenken, zeigen, bringen, erklären): someone (**Dativ**) + something (**Akkusativ**).' },
    { t: 'ex', items: [
      ['Das Kleid **gefällt mir**.', 'I like the dress. (lit. the dress pleases me)'],
      ['Kannst du **mir** helfen?', 'Can you help me?'],
      ['Ich schenke **meiner Mutter** Blumen.', 'I\'m giving my mother flowers.'],
      ['Wem gehört das Auto? – **Dem Nachbarn**.', 'Who does the car belong to? – The neighbour.'],
    ] },
  ],
  exercises: [
    { type: 'choice', q: 'Ich helfe ___ Kollegin.', options: ['die', 'der', 'den'], answer: 1, en: 'I\'m helping the colleague.', explain: 'helfen + Dativ, feminine → der.' },
    { type: 'choice', q: 'Die Schuhe gefallen ___ nicht.', options: ['ich', 'mich', 'mir'], answer: 2, en: 'I don\'t like the shoes.' },
    { type: 'choice', q: 'Wir danken ___ für die Einladung.', options: ['Sie', 'Ihnen', 'Ihr'], answer: 1, en: 'We thank you for the invitation.' },
    { type: 'choice', q: 'Ich gebe ___ Kind einen Apfel.', options: ['das', 'dem', 'den'], answer: 1, en: 'I\'m giving the child an apple.' },
    { type: 'choice', q: 'Das Buch gehört ___. (er)', options: ['ihn', 'ihm', 'sein'], answer: 1, en: 'The book belongs to him.' },
    { type: 'cloze', q: 'Kannst du ___ das erklären? (ich)', answers: ['mir'], en: 'Can you explain that to me?' },
    { type: 'cloze', q: 'Ich schreibe ___ Freund eine E-Mail. (mein)', answers: ['meinem'], en: 'I\'m writing my friend an email.' },
    { type: 'cloze', q: 'Er spielt mit den ___. (Kinder)', answers: ['Kindern'], en: 'He is playing with the children.' },
    { type: 'cloze', q: 'Wie geht es ___? (du)', answers: ['dir'], en: 'How are you?' },
    { type: 'cloze', q: 'Die Suppe schmeckt ___ sehr gut. (wir)', answers: ['uns'], en: 'We really like the soup.' },
  ],
  generators: ['dativ'],
}

const praepositionen: Topic = {
  id: 'a2-praepositionen', level: 'A2',
  title: 'Präpositionen mit Akk. & Dat.',
  en: 'Prepositions with fixed cases',
  summary: 'durch, für, gegen, ohne, um + Akk · aus, bei, mit, nach, seit, von, zu + Dat',
  lesson: [
    { t: 'table', head: ['Kasus', 'Präpositionen', 'Merksatz'], rows: [
      ['**Akkusativ**', 'durch, für, gegen, ohne, um, bis', '„DOGFU“ – durch, ohne, gegen, für, um'],
      ['**Dativ**', 'aus, bei, mit, nach, seit, von, zu, gegenüber, ab', '„Aus-bei-mit-nach-seit-von-zu“'],
    ] },
    { t: 'ex', items: [
      ['Das Geschenk ist **für meinen** Vater.', 'The present is for my father. (Akk.)'],
      ['Wir gehen **durch den** Park.', 'We\'re walking through the park.'],
      ['Ich fahre **mit dem** Bus.', 'I\'m going by bus. (Dat.)'],
      ['Sie wohnt **seit einem** Jahr hier.', 'She has been living here for a year.'],
    ] },
    { t: 'h', text: 'Contractions' },
    { t: 'table', head: ['Long', 'Short'], rows: [
      ['zu dem / zu der', '**zum** / **zur**'], ['bei dem', '**beim**'], ['von dem', '**vom**'], ['in dem / in das', '**im** / **ins**'], ['an dem / an das', '**am** / **ans**'],
    ] },
    { t: 'tip', text: '**seit** + Dativ uses the **present tense** for things still going on: Ich lerne **seit** zwei Jahren Deutsch. (I have been learning …)' },
  ],
  exercises: [
    { type: 'choice', q: 'Ich gehe ___ meine Freundin nicht ins Kino.', options: ['ohne', 'mit', 'bei'], answer: 0, en: 'I won\'t go to the cinema without my girlfriend.' },
    { type: 'choice', q: 'Wir fahren ___ dem Zug nach Genf.', options: ['mit', 'durch', 'für'], answer: 0, en: 'We\'re going to Geneva by train.' },
    { type: 'choice', q: 'Ich wohne seit ___ Jahren in Basel.', options: ['drei', 'dreien', 'dreis'], answer: 0, en: 'I\'ve been living in Basel for three years.', explain: 'Numbers don\'t change.' },
    { type: 'choice', q: 'Nach ___ Essen trinken wir Kaffee.', options: ['das', 'dem', 'den'], answer: 1, en: 'After the meal we drink coffee.' },
    { type: 'choice', q: 'Das ist ein Geschenk für ___.', options: ['dir', 'dich', 'du'], answer: 1, en: 'That\'s a present for you.' },
    { type: 'cloze', q: 'Ich komme gerade ___ Arzt. (von + dem)', answers: ['vom'], en: 'I\'ve just come from the doctor.' },
    { type: 'cloze', q: 'Wie komme ich ___ Bahnhof? (zu + dem)', answers: ['zum'], en: 'How do I get to the station?' },
    { type: 'cloze', q: 'Sie arbeitet ___ einer Bank. (at)', answers: ['bei'], en: 'She works at a bank.' },
    { type: 'cloze', q: 'Wir laufen ___ den Wald. (through)', answers: ['durch'], en: 'We\'re walking through the forest.' },
    { type: 'cloze', q: 'Bist du für oder ___ den Vorschlag?', answers: ['gegen'], en: 'Are you for or against the proposal?' },
  ],
}

const wechsel: Topic = {
  id: 'a2-wechselpraepositionen', level: 'A2',
  title: 'Wechselpräpositionen',
  en: 'Two-way prepositions',
  summary: 'in, an, auf, über, unter, vor, hinter, neben, zwischen · Wo? Dat / Wohin? Akk',
  lesson: [
    { t: 'p', text: 'Nine prepositions can take **Dativ or Akkusativ**: **in, an, auf, über, unter, vor, hinter, neben, zwischen**.' },
    { t: 'table', head: ['Question', 'Case', 'Meaning', 'Beispiel'], rows: [
      ['**Wo?**', 'Dativ', 'location (no movement to a new place)', 'Das Buch liegt **auf dem** Tisch.'],
      ['**Wohin?**', 'Akkusativ', 'direction / movement to a place', 'Ich lege das Buch **auf den** Tisch.'],
    ] },
    { t: 'h', text: 'Verb pairs' },
    { t: 'table', head: ['Wo? (position, Dativ)', 'Wohin? (action, Akkusativ)'], rows: [
      ['liegen – lag – hat gelegen', 'legen – legte – hat gelegt'],
      ['stehen – stand – hat gestanden', 'stellen – stellte – hat gestellt'],
      ['sitzen – saß – hat gesessen', 'setzen – setzte – hat gesetzt'],
      ['hängen – hing – hat gehangen', 'hängen – hängte – hat gehängt'],
    ] },
    { t: 'ex', items: [
      ['Die Flasche **steht im** Kühlschrank.', 'The bottle is in the fridge. (Wo? → Dat.)'],
      ['Ich **stelle** die Flasche **in den** Kühlschrank.', 'I put the bottle in the fridge. (Wohin? → Akk.)'],
      ['Das Bild **hängt an der** Wand.', 'The picture is hanging on the wall.'],
      ['Wir gehen **ins** Kino. / Wir sind **im** Kino.', 'We\'re going to the cinema. / We\'re at the cinema.'],
    ] },
  ],
  exercises: [
    { type: 'choice', q: 'Die Katze schläft auf ___ Sofa.', options: ['das', 'dem', 'den'], answer: 1, en: 'The cat is sleeping on the sofa.', explain: 'Wo? → Dativ.' },
    { type: 'choice', q: 'Ich lege die Zeitung auf ___ Tisch.', options: ['der', 'dem', 'den'], answer: 2, en: 'I\'m putting the newspaper on the table.', explain: 'Wohin? → Akkusativ, maskulin: den.' },
    { type: 'choice', q: 'Der Schlüssel ___ auf dem Tisch.', options: ['legt', 'liegt', 'stellt'], answer: 1, en: 'The key is on the table.' },
    { type: 'choice', q: '___ bitte die Vase auf den Tisch.', options: ['Stell', 'Steh', 'Sitz'], answer: 0, en: 'Please put the vase on the table.' },
    { type: 'choice', q: 'Wir fahren am Wochenende in ___ Berge.', options: ['die', 'den', 'der'], answer: 0, en: 'We\'re going to the mountains at the weekend.' },
    { type: 'cloze', q: 'Das Bild hängt über ___ Sofa. (das)', answers: ['dem'], en: 'The picture is hanging above the sofa.' },
    { type: 'cloze', q: 'Ich hänge die Jacke in ___ Schrank. (der)', answers: ['den'], en: 'I\'m hanging the jacket in the wardrobe.' },
    { type: 'cloze', q: 'Das Auto steht vor ___ Haus. (das)', answers: ['dem'], en: 'The car is in front of the house.' },
    { type: 'cloze', q: 'Setz dich neben ___! (ich)', answers: ['mich'], en: 'Sit down next to me!', explain: 'Movement to a place → Akkusativ.' },
    { type: 'cloze', q: 'Die Kinder spielen zwischen ___ Bäumen. (die, Plural)', answers: ['den'], en: 'The children are playing between the trees.' },
  ],
}

const perfekt: Topic = {
  id: 'a2-perfekt', level: 'A2',
  title: 'Perfekt',
  en: 'The perfect tense in detail',
  summary: 'unregelmäßige Partizipien · trennbar: aufgestanden · -ieren/be-/ver-: ohne ge-',
  lesson: [
    { t: 'p', text: '**haben/sein** (position 2) + **Partizip II** (end). The tricky part is the participle.' },
    { t: 'table', head: ['Verb type', 'Partizip II', 'Beispiele'], rows: [
      ['regular', 'ge…t', 'gemacht, gewohnt, gearbeitet'],
      ['irregular', 'ge…en (often new vowel)', 'gegessen, getrunken, geschrieben, gesprochen, gegangen'],
      ['mixed', 'ge…t with new vowel', 'gebracht, gedacht, gewusst, gekannt'],
      ['separable', 'prefix + **ge** + stem', 'auf**ge**standen, ein**ge**kauft, an**ge**rufen'],
      ['inseparable (be-, ver-, er-, ent-, emp-, ge-, zer-)', '**no ge-**', 'bezahlt, verstanden, erzählt, bekommen'],
      ['-ieren', '**no ge-**', 'studiert, telefoniert, passiert'],
    ] },
    { t: 'h', text: 'sein verbs' },
    { t: 'p', text: '**Movement** (gehen, fahren, fliegen, kommen, laufen, reisen, umziehen), **change of state** (aufstehen, einschlafen, aufwachen, sterben, werden) and **sein, bleiben, passieren**.' },
    { t: 'ex', items: [
      ['Ich **bin** um 6 Uhr **aufgestanden**.', 'I got up at 6.'],
      ['Wir **haben** die Rechnung schon **bezahlt**.', 'We\'ve already paid the bill.'],
      ['Was **ist passiert**?', 'What happened?'],
      ['Er **ist** zu Hause **geblieben**.', 'He stayed at home.'],
    ] },
  ],
  exercises: [
    { type: 'choice', q: 'Ich habe dich nicht ___.', options: ['geverstanden', 'verstanden', 'verstehen'], answer: 1, en: 'I didn\'t understand you.', explain: 'ver- → no ge-.' },
    { type: 'choice', q: 'Er hat Medizin ___.', options: ['gestudiert', 'studiert', 'studieren'], answer: 1, en: 'He studied medicine.', explain: '-ieren → no ge-.' },
    { type: 'choice', q: 'Wann ___ du aufgestanden?', options: ['hast', 'bist', 'ist'], answer: 1, en: 'When did you get up?' },
    { type: 'choice', q: 'Wir haben im Supermarkt ___.', options: ['eingekauft', 'geeinkauft', 'einkaufen'], answer: 0, en: 'We went shopping at the supermarket.' },
    { type: 'cloze', q: 'Ich habe einen Brief ___. (schreiben)', answers: ['geschrieben'], en: 'I wrote a letter.' },
    { type: 'cloze', q: 'Sie hat mich gestern ___. (anrufen)', answers: ['angerufen'], en: 'She called me yesterday.' },
    { type: 'cloze', q: 'Das habe ich nicht ___. (wissen)', answers: ['gewusst'], en: 'I didn\'t know that.' },
    { type: 'cloze', q: 'Wir ___ zwei Wochen in Spanien geblieben.', answers: ['sind'], en: 'We stayed in Spain for two weeks.' },
    { type: 'cloze', q: 'Was hat er dir ___? (erzählen)', answers: ['erzählt'], en: 'What did he tell you?' },
    { type: 'transform', prompt: 'Der Zug kommt pünktlich an. (Perfekt)', answers: ['Der Zug ist pünktlich angekommen.'], en: 'The train arrived on time.' },
  ],
  generators: ['perfekt'],
}

const praetModal: Topic = {
  id: 'a2-praeteritum', level: 'A2',
  title: 'Präteritum: sein, haben, Modalverben',
  en: 'Simple past of the most common verbs',
  summary: 'war, hatte, konnte, musste, wollte, durfte, sollte',
  lesson: [
    { t: 'p', text: 'For **sein, haben** and the **modal verbs**, Germans normally use the **Präteritum** even when speaking — it\'s shorter than the Perfekt.' },
    { t: 'table', head: ['', 'sein', 'haben', 'können', 'müssen', 'wollen', 'dürfen'], rows: [
      ['ich', 'war', 'hatte', 'konnte', 'musste', 'wollte', 'durfte'],
      ['du', 'warst', 'hattest', 'konntest', 'musstest', 'wolltest', 'durftest'],
      ['er/sie/es', 'war', 'hatte', 'konnte', 'musste', 'wollte', 'durfte'],
      ['wir', 'waren', 'hatten', 'konnten', 'mussten', 'wollten', 'durften'],
      ['ihr', 'wart', 'hattet', 'konntet', 'musstet', 'wolltet', 'durftet'],
      ['sie/Sie', 'waren', 'hatten', 'konnten', 'mussten', 'wollten', 'durften'],
    ] },
    { t: 'tip', text: 'Modal verbs **lose their umlaut** in the Präteritum: können → konnte, müssen → musste, dürfen → durfte. ich and er/sie/es are identical.' },
    { t: 'ex', items: [
      ['Gestern **war** ich krank. Ich **konnte** nicht arbeiten.', 'Yesterday I was ill. I couldn\'t work.'],
      ['**Hattest** du Zeit? – Nein, ich **musste** lernen.', 'Did you have time? – No, I had to study.'],
      ['Früher **gab** es hier ein Kino.', 'There used to be a cinema here. (es gab = there was)'],
    ] },
  ],
  exercises: [
    { type: 'choice', q: 'Wo ___ du gestern?', options: ['warst', 'war', 'wart'], answer: 0, en: 'Where were you yesterday?' },
    { type: 'choice', q: 'Wir ___ keine Zeit.', options: ['hatte', 'hatten', 'hattet'], answer: 1, en: 'We didn\'t have time.' },
    { type: 'choice', q: 'Als Kind ___ ich nicht schwimmen.', options: ['kann', 'konnte', 'könnte'], answer: 1, en: 'As a child I couldn\'t swim.' },
    { type: 'cloze', q: 'Ich ___ gestern lange arbeiten. (müssen)', answers: ['musste'], en: 'I had to work late yesterday.' },
    { type: 'cloze', q: 'Ihr ___ nicht draußen spielen. (dürfen)', answers: ['durftet'], en: 'You weren\'t allowed to play outside.' },
    { type: 'cloze', q: 'Sie ___ Ärztin werden. (wollen, sie = she)', answers: ['wollte'], en: 'She wanted to become a doctor.' },
    { type: 'cloze', q: 'Das Wetter ___ schön. (sein)', answers: ['war'], en: 'The weather was nice.' },
    { type: 'transform', prompt: 'Ich habe Hunger. (Präteritum)', answers: ['Ich hatte Hunger.'], en: 'I was hungry.' },
  ],
  generators: ['praetModal'],
}

const komparativ: Topic = {
  id: 'a2-komparativ', level: 'A2',
  title: 'Komparativ & Superlativ',
  en: 'Comparing things',
  summary: 'schnell – schneller – am schnellsten · als / wie',
  lesson: [
    { t: 'table', head: ['Positiv', 'Komparativ (+er)', 'Superlativ (am …sten)'], rows: [
      ['schnell', 'schnell**er**', 'am schnell**sten**'], ['klein', 'klein**er**', 'am klein**sten**'],
      ['alt', 'ä**lter**', 'am ä**ltesten**'], ['groß', 'grö**ßer**', 'am grö**ßten**'], ['jung', 'jü**nger**', 'am jü**ngsten**'],
    ] },
    { t: 'tip', text: 'Short adjectives with a, o, u often take an **umlaut** (alt → älter, kurz → kürzer, warm → wärmer). Endings in -d, -t, -s, -ß, -z add **-e-** in the superlative (am ältesten, am heißesten).' },
    { t: 'table', caption: 'Irregular — learn by heart', head: ['Positiv', 'Komparativ', 'Superlativ'], rows: [
      ['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'], ['gern', 'lieber', 'am liebsten'], ['hoch', 'höher', 'am höchsten'], ['nah', 'näher', 'am nächsten'],
    ] },
    { t: 'h', text: 'als and wie' },
    { t: 'ex', items: [
      ['Mein Bruder ist **größer als** ich.', 'My brother is taller than me. (different → als)'],
      ['Er ist **so groß wie** sein Vater.', 'He is as tall as his father. (same → so … wie)'],
      ['Ich trinke **lieber** Tee **als** Kaffee.', 'I prefer tea to coffee.'],
      ['Im Winter ist es hier **am schönsten**.', 'It\'s nicest here in winter.'],
    ] },
  ],
  exercises: [
    { type: 'choice', q: 'Das Auto ist ___ als das Fahrrad.', options: ['schnell', 'schneller', 'am schnellsten'], answer: 1, en: 'The car is faster than the bike.' },
    { type: 'choice', q: 'Anna ist so alt ___ ich.', options: ['als', 'wie', 'dann'], answer: 1, en: 'Anna is as old as me.' },
    { type: 'choice', q: 'Mein Bruder ist älter ___ ich.', options: ['als', 'wie', 'so'], answer: 0, en: 'My brother is older than me.' },
    { type: 'choice', q: 'Welches Essen magst du am ___?', options: ['liebsten', 'gernsten', 'besten'], answer: 0, en: 'Which food do you like best?' },
    { type: 'cloze', q: 'Heute ist es ___ als gestern. (warm)', answers: ['wärmer'], en: 'It\'s warmer today than yesterday.' },
    { type: 'cloze', q: 'Dieses Handy ist ___ als meins. (gut)', answers: ['besser'], en: 'This mobile is better than mine.' },
    { type: 'cloze', q: 'Das Matterhorn ist hoch, aber der Mont Blanc ist ___. (hoch)', answers: ['höher'], en: 'The Matterhorn is high, but Mont Blanc is higher.' },
    { type: 'cloze', q: 'Wer läuft am ___? (schnell)', answers: ['schnellsten'], en: 'Who runs fastest?' },
    { type: 'cloze', q: 'Ich trinke ___ Tee als Kaffee. (gern)', answers: ['lieber'], en: 'I prefer tea to coffee.' },
  ],
  generators: ['komparativ'],
}

const nebensaetze: Topic = {
  id: 'a2-nebensaetze', level: 'A2',
  title: 'Nebensätze: weil, dass, wenn',
  en: 'Subordinate clauses',
  summary: 'Verb am Ende · weil vs. denn · deshalb',
  lesson: [
    { t: 'p', text: 'After **weil** (because), **dass** (that) and **wenn** (if/when), the **conjugated verb goes to the end** of the clause. The clauses are separated by a comma.' },
    { t: 'ex', items: [
      ['Ich komme nicht, **weil** ich krank **bin**.', 'I\'m not coming because I\'m ill.'],
      ['Ich glaube, **dass** er recht **hat**.', 'I think that he\'s right.'],
      ['**Wenn** das Wetter schön **ist**, gehen wir baden.', 'If the weather is nice, we\'ll go swimming.'],
    ] },
    { t: 'h', text: 'Three ways to give a reason' },
    { t: 'table', head: ['Connector', 'Word order', 'Beispiel'], rows: [
      ['weil', 'verb at the end', 'Ich bleibe zu Hause, weil ich müde **bin**.'],
      ['denn', 'normal order (verb 2nd)', 'Ich bleibe zu Hause, denn ich **bin** müde.'],
      ['deshalb (so)', 'verb right after deshalb', 'Ich bin müde, deshalb **bleibe** ich zu Hause.'],
    ] },
    { t: 'tip', text: 'With modal verbs and the Perfekt, the conjugated verb is the very last word: …, weil ich arbeiten **muss**. …, dass er angerufen **hat**.' },
  ],
  exercises: [
    { type: 'order', words: ['Ich', 'lerne', 'Deutsch,', 'weil', 'ich', 'in', 'Zürich', 'arbeite'], end: '.', en: 'I\'m learning German because I work in Zurich.' },
    { type: 'order', words: ['Er', 'sagt,', 'dass', 'er', 'keine', 'Zeit', 'hat'], end: '.', en: 'He says that he has no time.' },
    { type: 'order', words: ['Wenn', 'ich', 'Zeit', 'habe,', 'besuche', 'ich', 'dich'], end: '.', en: 'If I have time, I\'ll visit you.' },
    { type: 'choice', q: 'Ich gehe früh ins Bett, ___ ich bin müde.', options: ['weil', 'denn', 'dass'], answer: 1, en: 'I\'m going to bed early because I\'m tired.', explain: 'Verb in 2nd position after the connector → denn.' },
    { type: 'choice', q: 'Ich weiß, ___ du recht hast.', options: ['dass', 'weil', 'wenn'], answer: 0, en: 'I know that you\'re right.' },
    { type: 'choice', q: 'Es regnet, ___ nehme ich einen Schirm mit.', options: ['weil', 'deshalb', 'denn'], answer: 1, en: 'It\'s raining, so I\'ll take an umbrella.' },
    { type: 'transform', prompt: 'Ich kann nicht kommen. Ich muss arbeiten. (weil – start with „Ich kann …“)', answers: ['Ich kann nicht kommen, weil ich arbeiten muss.'], en: 'I can\'t come because I have to work.' },
    { type: 'transform', prompt: 'Es ist kalt. Ich ziehe eine Jacke an. (wenn – start with „Wenn …“)', answers: ['Wenn es kalt ist, ziehe ich eine Jacke an.'], en: 'When it\'s cold, I put on a jacket.' },
  ],
  generators: ['konnektoren'],
}

const futur: Topic = {
  id: 'a2-futur', level: 'A2',
  title: 'Futur & werden',
  en: 'Talking about the future',
  summary: 'Präsens + Zeitangabe · werden + Infinitiv · werden = to become',
  lesson: [
    { t: 'p', text: 'German usually expresses the future with the **present tense plus a time expression**: _Morgen **fahre** ich nach Bern._' },
    { t: 'p', text: 'The **Futur I** (**werden** + infinitive at the end) is used for plans, promises and predictions — or to make the future very clear.' },
    { t: 'table', head: ['', 'werden'], rows: [['ich', 'werde'], ['du', '**wirst**'], ['er/sie/es', '**wird**'], ['wir', 'werden'], ['ihr', 'werdet'], ['sie/Sie', 'werden']] },
    { t: 'ex', items: [
      ['Ich **werde** dich morgen **anrufen**.', 'I will call you tomorrow. (promise)'],
      ['Es **wird** bald **regnen**.', 'It\'s going to rain soon. (prediction)'],
      ['Nächstes Jahr **werde** ich in Deutschland **studieren**.', 'Next year I will study in Germany. (plan)'],
    ] },
    { t: 'h', text: 'werden without another verb = to become' },
    { t: 'ex', items: [
      ['Mein Sohn **wird** Arzt.', 'My son is going to be a doctor.'],
      ['Es **wird** dunkel.', 'It\'s getting dark.'],
      ['Ich **werde** morgen 30.', 'I\'ll be 30 tomorrow.'],
    ] },
  ],
  exercises: [
    { type: 'choice', q: 'Du ___ das sicher schaffen.', options: ['werde', 'wirst', 'wird'], answer: 1, en: 'You\'ll definitely manage it.' },
    { type: 'choice', q: 'Im Sommer ___ wir ans Meer fahren.', options: ['werden', 'werdet', 'wird'], answer: 0, en: 'In summer we\'ll go to the sea.' },
    { type: 'choice', q: 'Es ___ langsam kalt.', options: ['wird', 'werdet', 'ist werden'], answer: 0, en: 'It\'s slowly getting cold.' },
    { type: 'cloze', q: 'Ich ___ dir morgen helfen. (werden)', answers: ['werde'], en: 'I\'ll help you tomorrow.' },
    { type: 'cloze', q: 'Meine Schwester ___ nächstes Jahr Lehrerin. (werden)', answers: ['wird'], en: 'My sister will become a teacher next year.' },
    { type: 'order', words: ['Wir', 'werden', 'nächste', 'Woche', 'umziehen'], end: '.', en: 'We\'ll move next week.' },
    { type: 'transform', prompt: 'Ich lerne jeden Tag Deutsch. (Futur I)', answers: ['Ich werde jeden Tag Deutsch lernen.'], en: 'I will learn German every day.' },
  ],
}

export const A2_TOPICS: Topic[] = [dativ, praepositionen, wechsel, perfekt, praetModal, komparativ, nebensaetze, futur]
