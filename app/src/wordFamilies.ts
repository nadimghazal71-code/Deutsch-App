import type { Word } from './types'

/** Verb families: one base verb and its prefixed forms, learned together. */
export interface FamilyMember {
  verb: string
  prefix: string
  sep: boolean // separable (ab|schreiben) or inseparable (beschreiben)
  en: string
  perfekt: string
  ex: string
  exEn: string
  /** the example with the prefix replaced by ___ (for the fill-in drill) */
  gap: string
  /** other prefixes that also fit the gap sentence (never offered as wrong answers) */
  alsoOk?: string[]
}

export interface Family {
  base: string
  en: string
  perfekt: string
  members: FamilyMember[]
}

export const FAMILIES: Family[] = [
  {
    base: 'schreiben', en: 'to write', perfekt: 'hat geschrieben',
    members: [
      { verb: 'abschreiben', prefix: 'ab', sep: true, en: 'to copy (from someone)', perfekt: 'hat abgeschrieben', ex: 'Mein Bruder hat die Lösung von mir abgeschrieben.', exEn: 'My brother copied the answer from me.', gap: 'Mein Bruder hat die Lösung von mir ___geschrieben.' },
      { verb: 'aufschreiben', prefix: 'auf', sep: true, en: 'to write down', perfekt: 'hat aufgeschrieben', ex: 'Ich schreibe mir deine Nummer auf.', exEn: 'I\'ll write down your number.', gap: 'Ich schreibe mir deine Nummer ___.' },
      { verb: 'beschreiben', prefix: 'be', sep: false, en: 'to describe', perfekt: 'hat beschrieben', ex: 'Können Sie mir den Weg beschreiben?', exEn: 'Can you describe the way to me?', gap: 'Können Sie mir den Weg ___schreiben?', alsoOk: ['auf'] },
      { verb: 'unterschreiben', prefix: 'unter', sep: false, en: 'to sign', perfekt: 'hat unterschrieben', ex: 'Bitte unterschreiben Sie hier.', exEn: 'Please sign here.', gap: 'Bitte ___schreiben Sie hier.', alsoOk: ['be'] },
      { verb: 'vorschreiben', prefix: 'vor', sep: true, en: 'to prescribe, to dictate (rules)', perfekt: 'hat vorgeschrieben', ex: 'Das Gesetz schreibt eine Pause nach sechs Stunden vor.', exEn: 'The law requires a break after six hours.', gap: 'Das Gesetz schreibt eine Pause nach sechs Stunden ___.' },
      { verb: 'mitschreiben', prefix: 'mit', sep: true, en: 'to take notes', perfekt: 'hat mitgeschrieben', ex: 'In der Vorlesung schreibe ich alles mit.', exEn: 'In the lecture I take notes on everything.', gap: 'In der Vorlesung schreibe ich alles ___.', alsoOk: ['auf'] },
      { verb: 'umschreiben', prefix: 'um', sep: true, en: 'to rewrite', perfekt: 'hat umgeschrieben', ex: 'Ich muss den Text noch einmal umschreiben.', exEn: 'I have to rewrite the text once more.', gap: 'Ich muss den Text noch einmal ___schreiben.', alsoOk: ['ab', 'auf'] },
      { verb: 'verschreiben', prefix: 'ver', sep: false, en: 'to prescribe (medicine)', perfekt: 'hat verschrieben', ex: 'Der Arzt hat mir ein Medikament gegen Husten verschrieben.', exEn: 'The doctor prescribed me a medicine for my cough.', gap: 'Der Arzt hat mir ein Medikament gegen Husten ___schrieben.' },
    ],
  },
  {
    base: 'kommen', en: 'to come', perfekt: 'ist gekommen',
    members: [
      { verb: 'ankommen', prefix: 'an', sep: true, en: 'to arrive', perfekt: 'ist angekommen', ex: 'Der Zug kommt um 8 Uhr in Bern an.', exEn: 'The train arrives in Bern at 8.', gap: 'Der Zug kommt um 8 Uhr in Bern ___.' },
      { verb: 'bekommen', prefix: 'be', sep: false, en: 'to get, to receive', perfekt: 'hat bekommen', ex: 'Ich habe heute einen Brief bekommen.', exEn: 'I got a letter today.', gap: 'Ich habe heute einen Brief ___kommen.' },
      { verb: 'mitkommen', prefix: 'mit', sep: true, en: 'to come along', perfekt: 'ist mitgekommen', ex: 'Kommst du heute Abend mit ins Kino?', exEn: 'Are you coming to the cinema with us tonight?', gap: 'Kommst du heute Abend ___ ins Kino?' },
      { verb: 'zurückkommen', prefix: 'zurück', sep: true, en: 'to come back', perfekt: 'ist zurückgekommen', ex: 'Wann kommst du aus dem Urlaub zurück?', exEn: 'When are you coming back from holiday?', gap: 'Wann kommst du aus dem Urlaub ___?' },
      { verb: 'vorkommen', prefix: 'vor', sep: true, en: 'to happen, to occur', perfekt: 'ist vorgekommen', ex: 'So ein Fehler kommt bei uns selten vor.', exEn: 'A mistake like that rarely happens here.', gap: 'So ein Fehler kommt bei uns selten ___.' },
      { verb: 'auskommen', prefix: 'aus', sep: true, en: 'to get by; to get along (with)', perfekt: 'ist ausgekommen', ex: 'Ich komme gut mit meinen Kollegen aus.', exEn: 'I get along well with my colleagues.', gap: 'Ich komme gut mit meinen Kollegen ___.' },
      { verb: 'umkommen', prefix: 'um', sep: true, en: 'to die (in an accident or disaster)', perfekt: 'ist umgekommen', ex: 'Bei dem Unglück sind zwei Menschen umgekommen.', exEn: 'Two people died in the disaster.', gap: 'Bei dem Unglück sind zwei Menschen ___gekommen.' },
      { verb: 'entkommen', prefix: 'ent', sep: false, en: 'to escape', perfekt: 'ist entkommen', ex: 'Der Dieb ist der Polizei entkommen.', exEn: 'The thief escaped from the police.', gap: 'Der Dieb ist der Polizei ___kommen.' },
    ],
  },
  {
    base: 'nehmen', en: 'to take', perfekt: 'hat genommen',
    members: [
      { verb: 'annehmen', prefix: 'an', sep: true, en: 'to accept; to assume', perfekt: 'hat angenommen', ex: 'Ich nehme die Einladung gern an.', exEn: 'I\'m happy to accept the invitation.', gap: 'Ich nehme die Einladung gern ___.' },
      { verb: 'abnehmen', prefix: 'ab', sep: true, en: 'to lose weight; to take off; to answer (the phone)', perfekt: 'hat abgenommen', ex: 'Ich habe im Urlaub drei Kilo abgenommen.', exEn: 'I lost three kilos on holiday.', gap: 'Ich habe im Urlaub drei Kilo ___genommen.', alsoOk: ['zu'] },
      { verb: 'zunehmen', prefix: 'zu', sep: true, en: 'to gain weight; to increase', perfekt: 'hat zugenommen', ex: 'Der Verkehr nimmt jedes Jahr zu.', exEn: 'The traffic increases every year.', gap: 'Der Verkehr nimmt jedes Jahr ___.', alsoOk: ['ab'] },
      { verb: 'mitnehmen', prefix: 'mit', sep: true, en: 'to take along', perfekt: 'hat mitgenommen', ex: 'Nimm einen Schirm mit, es regnet.', exEn: 'Take an umbrella with you, it\'s raining.', gap: 'Nimm einen Schirm ___, es regnet.' },
      { verb: 'teilnehmen', prefix: 'teil', sep: true, en: 'to take part (an + Dat)', perfekt: 'hat teilgenommen', ex: 'Ich nehme an einem Deutschkurs teil.', exEn: 'I\'m taking part in a German course.', gap: 'Ich nehme an einem Deutschkurs ___.' },
      { verb: 'aufnehmen', prefix: 'auf', sep: true, en: 'to record; to admit/take in', perfekt: 'hat aufgenommen', ex: 'Wir nehmen das Konzert mit dem Handy auf.', exEn: 'We\'re recording the concert on the phone.', gap: 'Wir nehmen das Konzert mit dem Handy ___.' },
      { verb: 'übernehmen', prefix: 'über', sep: false, en: 'to take over', perfekt: 'hat übernommen', ex: 'Sie übernimmt nächstes Jahr die Firma ihres Vaters.', exEn: 'She\'s taking over her father\'s company next year.', gap: 'Sie ___nimmt nächstes Jahr die Firma ihres Vaters.' },
      { verb: 'unternehmen', prefix: 'unter', sep: false, en: 'to do (an activity), to undertake', perfekt: 'hat unternommen', ex: 'Was unternehmen wir am Wochenende?', exEn: 'What shall we do at the weekend?', gap: 'Was ___nehmen wir am Wochenende?' },
    ],
  },
  {
    base: 'stellen', en: 'to put (upright), to place', perfekt: 'hat gestellt',
    members: [
      { verb: 'bestellen', prefix: 'be', sep: false, en: 'to order', perfekt: 'hat bestellt', ex: 'Ich bestelle eine Pizza.', exEn: 'I\'m ordering a pizza.', gap: 'Ich ___stelle eine Pizza.' },
      { verb: 'vorstellen', prefix: 'vor', sep: true, en: 'to introduce; sich etwas vorstellen: to imagine', perfekt: 'hat vorgestellt', ex: 'Darf ich Ihnen meine Frau vorstellen?', exEn: 'May I introduce my wife to you?', gap: 'Darf ich Ihnen meine Frau ___stellen?' },
      { verb: 'abstellen', prefix: 'ab', sep: true, en: 'to put down; to park; to switch off', perfekt: 'hat abgestellt', ex: 'Du kannst dein Velo im Hof abstellen.', exEn: 'You can leave your bike in the courtyard.', gap: 'Du kannst dein Velo im Hof ___stellen.' },
      { verb: 'einstellen', prefix: 'ein', sep: true, en: 'to hire; to adjust (a device)', perfekt: 'hat eingestellt', ex: 'Die Firma stellt drei neue Mitarbeiter ein.', exEn: 'The company is hiring three new employees.', gap: 'Die Firma stellt drei neue Mitarbeiter ___.' },
      { verb: 'ausstellen', prefix: 'aus', sep: true, en: 'to exhibit; to issue (a document)', perfekt: 'hat ausgestellt', ex: 'Das Museum stellt Bilder von Klee aus.', exEn: 'The museum is exhibiting paintings by Klee.', gap: 'Das Museum stellt Bilder von Klee ___.' },
      { verb: 'feststellen', prefix: 'fest', sep: true, en: 'to notice, to find out', perfekt: 'hat festgestellt', ex: 'Ich habe festgestellt, dass mein Pass abgelaufen ist.', exEn: 'I noticed that my passport has expired.', gap: 'Ich habe ___gestellt, dass mein Pass abgelaufen ist.' },
      { verb: 'herstellen', prefix: 'her', sep: true, en: 'to produce, to manufacture', perfekt: 'hat hergestellt', ex: 'Diese Firma stellt Schokolade her.', exEn: 'This company makes chocolate.', gap: 'Diese Firma stellt Schokolade ___.' },
      { verb: 'umstellen', prefix: 'um', sep: true, en: 'to rearrange; to switch/convert', perfekt: 'hat umgestellt', ex: 'Heute Nacht stellen wir die Uhren um.', exEn: 'Tonight we change the clocks.', gap: 'Heute Nacht stellen wir die Uhren ___.', alsoOk: ['vor'] },
    ],
  },
  {
    base: 'sehen', en: 'to see', perfekt: 'hat gesehen',
    members: [
      { verb: 'ansehen', prefix: 'an', sep: true, en: 'to look at, to watch', perfekt: 'hat angesehen', ex: 'Wir sehen uns heute einen Film an.', exEn: 'We\'re watching a film today.', gap: 'Wir sehen uns heute einen Film ___.' },
      { verb: 'aussehen', prefix: 'aus', sep: true, en: 'to look (appearance)', perfekt: 'hat ausgesehen', ex: 'Du siehst müde aus.', exEn: 'You look tired.', gap: 'Du siehst müde ___.' },
      { verb: 'fernsehen', prefix: 'fern', sep: true, en: 'to watch TV', perfekt: 'hat ferngesehen', ex: 'Am Abend sehen wir oft fern.', exEn: 'We often watch TV in the evening.', gap: 'Am Abend sehen wir oft ___.' },
      { verb: 'nachsehen', prefix: 'nach', sep: true, en: 'to check, to look up', perfekt: 'hat nachgesehen', ex: 'Ich sehe im Fahrplan nach.', exEn: 'I\'ll check the timetable.', gap: 'Ich sehe im Fahrplan ___.' },
      { verb: 'zusehen', prefix: 'zu', sep: true, en: 'to watch (someone doing something)', perfekt: 'hat zugesehen', ex: 'Die Kinder sehen beim Kochen zu.', exEn: 'The children are watching the cooking.', gap: 'Die Kinder sehen beim Kochen ___.' },
      { verb: 'wiedersehen', prefix: 'wieder', sep: true, en: 'to see again', perfekt: 'hat wiedergesehen', ex: 'Wann sehen wir uns wieder?', exEn: 'When will we see each other again?', gap: 'Wann sehen wir uns ___?' },
      { verb: 'übersehen', prefix: 'über', sep: false, en: 'to overlook, to miss', perfekt: 'hat übersehen', ex: 'Ich habe das Schild leider übersehen.', exEn: 'Unfortunately I missed the sign.', gap: 'Ich habe das Schild leider ___sehen.' },
      { verb: 'einsehen', prefix: 'ein', sep: true, en: 'to realise, to accept (that one is wrong)', perfekt: 'hat eingesehen', ex: 'Er sieht endlich ein, dass er einen Fehler gemacht hat.', exEn: 'He finally realises that he made a mistake.', gap: 'Er sieht endlich ___, dass er einen Fehler gemacht hat.' },
    ],
  },
  {
    base: 'geben', en: 'to give', perfekt: 'hat gegeben',
    members: [
      { verb: 'abgeben', prefix: 'ab', sep: true, en: 'to hand in, to drop off', perfekt: 'hat abgegeben', ex: 'Bitte geben Sie den Test um 10 Uhr ab.', exEn: 'Please hand in the test at 10.', gap: 'Bitte geben Sie den Test um 10 Uhr ___.', alsoOk: ['zurück'] },
      { verb: 'angeben', prefix: 'an', sep: true, en: 'to state, to give (details); to show off', perfekt: 'hat angegeben', ex: 'Bitte geben Sie Ihre Adresse an.', exEn: 'Please give your address.', gap: 'Bitte geben Sie Ihre Adresse ___.' },
      { verb: 'aufgeben', prefix: 'auf', sep: true, en: 'to give up; to post (a parcel)', perfekt: 'hat aufgegeben', ex: 'Gib nicht auf, du schaffst das!', exEn: 'Don\'t give up, you can do it!', gap: 'Gib nicht ___, du schaffst das!' },
      { verb: 'ausgeben', prefix: 'aus', sep: true, en: 'to spend (money)', perfekt: 'hat ausgegeben', ex: 'Ich gebe zu viel Geld für Kleider aus.', exEn: 'I spend too much money on clothes.', gap: 'Ich gebe zu viel Geld für Kleider ___.' },
      { verb: 'zugeben', prefix: 'zu', sep: true, en: 'to admit', perfekt: 'hat zugegeben', ex: 'Er gibt zu, dass er zu spät war.', exEn: 'He admits that he was late.', gap: 'Er gibt ___, dass er zu spät war.' },
      { verb: 'zurückgeben', prefix: 'zurück', sep: true, en: 'to give back, to return', perfekt: 'hat zurückgegeben', ex: 'Ich gebe dir das Buch morgen zurück.', exEn: 'I\'ll give you the book back tomorrow.', gap: 'Ich gebe dir das Buch morgen ___.', alsoOk: ['ab'] },
      { verb: 'vergeben', prefix: 'ver', sep: false, en: 'to forgive; to award', perfekt: 'hat vergeben', ex: 'Kannst du mir vergeben?', exEn: 'Can you forgive me?', gap: 'Kannst du mir ___geben?' },
      { verb: 'nachgeben', prefix: 'nach', sep: true, en: 'to give in', perfekt: 'hat nachgegeben', ex: 'Am Ende hat meine Mutter nachgegeben.', exEn: 'In the end my mother gave in.', gap: 'Am Ende hat meine Mutter ___gegeben.', alsoOk: ['auf'] },
    ],
  },
  {
    base: 'fahren', en: 'to drive, to go (by vehicle)', perfekt: 'ist gefahren',
    members: [
      { verb: 'abfahren', prefix: 'ab', sep: true, en: 'to depart', perfekt: 'ist abgefahren', ex: 'Der Bus fährt in fünf Minuten ab.', exEn: 'The bus leaves in five minutes.', gap: 'Der Bus fährt in fünf Minuten ___.', alsoOk: ['los', 'weg'] },
      { verb: 'losfahren', prefix: 'los', sep: true, en: 'to set off', perfekt: 'ist losgefahren', ex: 'Wir fahren um 7 Uhr los.', exEn: 'We\'re setting off at 7.', gap: 'Wir fahren um 7 Uhr ___.', alsoOk: ['ab', 'weg'] },
      { verb: 'mitfahren', prefix: 'mit', sep: true, en: 'to go along, to get a lift', perfekt: 'ist mitgefahren', ex: 'Darf ich bei dir mitfahren?', exEn: 'Can I get a lift with you?', gap: 'Darf ich bei dir ___fahren?' },
      { verb: 'zurückfahren', prefix: 'zurück', sep: true, en: 'to go back, to drive back', perfekt: 'ist zurückgefahren', ex: 'Am Sonntag fahren wir nach Hause zurück.', exEn: 'On Sunday we\'re going back home.', gap: 'Am Sonntag fahren wir nach Hause ___.', alsoOk: ['los', 'ab'] },
      { verb: 'wegfahren', prefix: 'weg', sep: true, en: 'to go away', perfekt: 'ist weggefahren', ex: 'Fahrt ihr in den Ferien weg?', exEn: 'Are you going away in the holidays?', gap: 'Fahrt ihr in den Ferien ___?', alsoOk: ['mit'] },
      { verb: 'vorbeifahren', prefix: 'vorbei', sep: true, en: 'to drive past; to drop by', perfekt: 'ist vorbeigefahren', ex: 'Der Bus ist einfach an uns vorbeigefahren.', exEn: 'The bus just drove past us.', gap: 'Der Bus ist einfach an uns ___gefahren.' },
      { verb: 'erfahren', prefix: 'er', sep: false, en: 'to find out, to learn (news)', perfekt: 'hat erfahren', ex: 'Ich habe es erst gestern erfahren.', exEn: 'I only found out yesterday.', gap: 'Ich habe es erst gestern ___fahren.' },
      { verb: 'überfahren', prefix: 'über', sep: false, en: 'to run over', perfekt: 'hat überfahren', ex: 'Pass auf, dass du die Katze nicht überfährst!', exEn: 'Careful you don\'t run over the cat!', gap: 'Pass auf, dass du die Katze nicht ___fährst!' },
    ],
  },
  {
    base: 'gehen', en: 'to go, to walk', perfekt: 'ist gegangen',
    members: [
      { verb: 'ausgehen', prefix: 'aus', sep: true, en: 'to go out; to go out (light)', perfekt: 'ist ausgegangen', ex: 'Am Samstag gehen wir aus.', exEn: 'On Saturday we\'re going out.', gap: 'Am Samstag gehen wir ___.', alsoOk: ['weg', 'mit'] },
      { verb: 'weggehen', prefix: 'weg', sep: true, en: 'to leave, to go away', perfekt: 'ist weggegangen', ex: 'Geh nicht weg, ich bin gleich zurück!', exEn: 'Don\'t go away, I\'ll be right back!', gap: 'Geh nicht ___, ich bin gleich zurück!' },
      { verb: 'mitgehen', prefix: 'mit', sep: true, en: 'to go along', perfekt: 'ist mitgegangen', ex: 'Ich gehe mit zum Bahnhof.', exEn: 'I\'ll come with you to the station.', gap: 'Ich gehe ___ zum Bahnhof.', alsoOk: ['vor'] },
      { verb: 'vorgehen', prefix: 'vor', sep: true, en: 'to be fast (clock); to go ahead; to proceed', perfekt: 'ist vorgegangen', ex: 'Meine Uhr geht fünf Minuten vor.', exEn: 'My watch is five minutes fast.', gap: 'Meine Uhr geht fünf Minuten ___.', alsoOk: ['nach'] },
      { verb: 'untergehen', prefix: 'unter', sep: true, en: 'to set (sun); to sink', perfekt: 'ist untergegangen', ex: 'Im Winter geht die Sonne früh unter.', exEn: 'In winter the sun sets early.', gap: 'Im Winter geht die Sonne früh ___.' },
      { verb: 'angehen', prefix: 'an', sep: true, en: 'to concern; to come on (light)', perfekt: 'ist angegangen', ex: 'Das geht dich nichts an!', exEn: 'That\'s none of your business!', gap: 'Das geht dich nichts ___!' },
      { verb: 'vergehen', prefix: 'ver', sep: false, en: 'to pass (time)', perfekt: 'ist vergangen', ex: 'Die Zeit vergeht so schnell.', exEn: 'Time passes so quickly.', gap: 'Die Zeit ___geht so schnell.' },
      { verb: 'begehen', prefix: 'be', sep: false, en: 'to commit (a crime, a mistake)', perfekt: 'hat begangen', ex: 'Er hat einen schweren Fehler begangen.', exEn: 'He made a serious mistake.', gap: 'Er hat einen schweren Fehler ___gangen.' },
    ],
  },
  {
    base: 'hören', en: 'to hear, to listen', perfekt: 'hat gehört',
    members: [
      { verb: 'aufhören', prefix: 'auf', sep: true, en: 'to stop', perfekt: 'hat aufgehört', ex: 'Hör auf, das ist nicht lustig!', exEn: 'Stop it, that\'s not funny!', gap: 'Hör ___, das ist nicht lustig!' },
      { verb: 'zuhören', prefix: 'zu', sep: true, en: 'to listen (to someone)', perfekt: 'hat zugehört', ex: 'Du hörst mir nie zu!', exEn: 'You never listen to me!', gap: 'Du hörst mir nie ___!' },
      { verb: 'anhören', prefix: 'an', sep: true, en: 'to listen to (on purpose); to sound', perfekt: 'hat angehört', ex: 'Das hört sich gut an.', exEn: 'That sounds good.', gap: 'Das hört sich gut ___.' },
      { verb: 'gehören', prefix: 'ge', sep: false, en: 'to belong (to)', perfekt: 'hat gehört', ex: 'Wem gehört dieser Schlüssel?', exEn: 'Who does this key belong to?', gap: 'Wem ___hört dieser Schlüssel?' },
      { verb: 'abhören', prefix: 'ab', sep: true, en: 'to listen to (with a stethoscope); to tap (a phone)', perfekt: 'hat abgehört', ex: 'Die Ärztin hört meine Lunge ab.', exEn: 'The doctor listens to my lungs.', gap: 'Die Ärztin hört meine Lunge ___.' },
      { verb: 'weghören', prefix: 'weg', sep: true, en: 'to not listen, to tune out', perfekt: 'hat weggehört', ex: 'Bei langweiligen Themen höre ich einfach weg.', exEn: 'With boring topics I just tune out.', gap: 'Bei langweiligen Themen höre ich einfach ___.', alsoOk: ['auf'] },
    ],
  },
  {
    base: 'machen', en: 'to make, to do', perfekt: 'hat gemacht',
    members: [
      { verb: 'aufmachen', prefix: 'auf', sep: true, en: 'to open', perfekt: 'hat aufgemacht', ex: 'Kannst du bitte das Fenster aufmachen?', exEn: 'Can you open the window, please?', gap: 'Kannst du bitte das Fenster ___machen?', alsoOk: ['zu'] },
      { verb: 'zumachen', prefix: 'zu', sep: true, en: 'to close', perfekt: 'hat zugemacht', ex: 'Mach bitte die Tür zu!', exEn: 'Please close the door!', gap: 'Mach bitte die Tür ___!', alsoOk: ['auf'] },
      { verb: 'anmachen', prefix: 'an', sep: true, en: 'to switch on', perfekt: 'hat angemacht', ex: 'Mach bitte das Licht an.', exEn: 'Please switch on the light.', gap: 'Mach bitte das Licht ___.', alsoOk: ['aus'] },
      { verb: 'ausmachen', prefix: 'aus', sep: true, en: 'to switch off; to arrange; es macht mir nichts aus: I don\'t mind', perfekt: 'hat ausgemacht', ex: 'Wir haben einen Termin für Freitag ausgemacht.', exEn: 'We\'ve arranged an appointment for Friday.', gap: 'Wir haben einen Termin für Freitag ___gemacht.', alsoOk: ['ab'] },
      { verb: 'mitmachen', prefix: 'mit', sep: true, en: 'to join in, to take part', perfekt: 'hat mitgemacht', ex: 'Machst du beim Wettbewerb mit?', exEn: 'Are you taking part in the competition?', gap: 'Machst du beim Wettbewerb ___?' },
      { verb: 'nachmachen', prefix: 'nach', sep: true, en: 'to imitate, to copy', perfekt: 'hat nachgemacht', ex: 'Die Kinder machen alles nach, was die Eltern tun.', exEn: 'Children copy everything their parents do.', gap: 'Die Kinder machen alles ___, was die Eltern tun.' },
      { verb: 'abmachen', prefix: 'ab', sep: true, en: 'to agree (on); to take off', perfekt: 'hat abgemacht', ex: 'Wir haben abgemacht, dass du die Getränke besorgst.', exEn: 'We agreed that you would get the drinks.', gap: 'Wir haben ___gemacht, dass du die Getränke besorgst.', alsoOk: ['aus'] },
      { verb: 'saubermachen', prefix: 'sauber', sep: true, en: 'to clean', perfekt: 'hat saubergemacht', ex: 'Am Samstag mache ich die Wohnung sauber.', exEn: 'On Saturday I clean the flat.', gap: 'Am Samstag mache ich die Wohnung ___.' },
    ],
  },
  {
    base: 'halten', en: 'to hold; to stop', perfekt: 'hat gehalten',
    members: [
      { verb: 'anhalten', prefix: 'an', sep: true, en: 'to stop (a vehicle)', perfekt: 'hat angehalten', ex: 'Das Auto hält vor unserem Haus an.', exEn: 'The car stops in front of our house.', gap: 'Das Auto hält vor unserem Haus ___.' },
      { verb: 'aufhalten', prefix: 'auf', sep: true, en: 'to hold up, to delay; sich aufhalten: to stay', perfekt: 'hat aufgehalten', ex: 'Ich will Sie nicht länger aufhalten.', exEn: 'I don\'t want to keep you any longer.', gap: 'Ich will Sie nicht länger ___halten.', alsoOk: ['fest'] },
      { verb: 'aushalten', prefix: 'aus', sep: true, en: 'to bear, to stand', perfekt: 'hat ausgehalten', ex: 'Ich halte diese Hitze nicht mehr aus.', exEn: 'I can\'t stand this heat any more.', gap: 'Ich halte diese Hitze nicht mehr ___.' },
      { verb: 'behalten', prefix: 'be', sep: false, en: 'to keep', perfekt: 'hat behalten', ex: 'Du kannst das Buch behalten.', exEn: 'You can keep the book.', gap: 'Du kannst das Buch ___halten.', alsoOk: ['er'] },
      { verb: 'enthalten', prefix: 'ent', sep: false, en: 'to contain', perfekt: 'hat enthalten', ex: 'Dieser Saft enthält viel Zucker.', exEn: 'This juice contains a lot of sugar.', gap: 'Dieser Saft ___hält viel Zucker.' },
      { verb: 'erhalten', prefix: 'er', sep: false, en: 'to receive', perfekt: 'hat erhalten', ex: 'Sie erhalten die Rechnung per Post.', exEn: 'You will receive the bill by post.', gap: 'Sie ___halten die Rechnung per Post.' },
      { verb: 'festhalten', prefix: 'fest', sep: true, en: 'to hold on (tight)', perfekt: 'hat festgehalten', ex: 'Halt dich gut fest!', exEn: 'Hold on tight!', gap: 'Halt dich gut ___!' },
      { verb: 'unterhalten', prefix: 'unter', sep: false, en: 'sich unterhalten: to talk, to chat; to entertain', perfekt: 'hat unterhalten', ex: 'Wir haben uns lange unterhalten.', exEn: 'We talked for a long time.', gap: 'Wir haben uns lange ___halten.', alsoOk: ['ent'] },
    ],
  },
  {
    base: 'ziehen', en: 'to pull; to move (house)', perfekt: 'hat gezogen',
    members: [
      { verb: 'anziehen', prefix: 'an', sep: true, en: 'to put on (clothes); sich anziehen: to get dressed', perfekt: 'hat angezogen', ex: 'Zieh dir eine Jacke an, es ist kalt.', exEn: 'Put a jacket on, it\'s cold.', gap: 'Zieh dir eine Jacke ___, es ist kalt.', alsoOk: ['aus'] },
      { verb: 'ausziehen', prefix: 'aus', sep: true, en: 'to move out; to take off (clothes)', perfekt: 'ist ausgezogen', ex: 'Meine Mitbewohnerin zieht nächsten Monat aus.', exEn: 'My flatmate is moving out next month.', gap: 'Meine Mitbewohnerin zieht nächsten Monat ___.', alsoOk: ['um', 'weg', 'ein'] },
      { verb: 'umziehen', prefix: 'um', sep: true, en: 'to move (house); sich umziehen: to get changed', perfekt: 'ist umgezogen', ex: 'Wir sind letztes Jahr nach Zürich umgezogen.', exEn: 'We moved to Zurich last year.', gap: 'Wir sind letztes Jahr nach Zürich ___gezogen.', alsoOk: ['weg'] },
      { verb: 'einziehen', prefix: 'ein', sep: true, en: 'to move in', perfekt: 'ist eingezogen', ex: 'Die neuen Nachbarn ziehen am Montag ein.', exEn: 'The new neighbours are moving in on Monday.', gap: 'Die neuen Nachbarn ziehen am Montag ___.', alsoOk: ['aus', 'um', 'weg'] },
      { verb: 'erziehen', prefix: 'er', sep: false, en: 'to bring up, to raise (children)', perfekt: 'hat erzogen', ex: 'Sie hat ihre Kinder allein erzogen.', exEn: 'She brought up her children on her own.', gap: 'Sie hat ihre Kinder allein ___zogen.' },
      { verb: 'beziehen', prefix: 'be', sep: false, en: 'sich beziehen auf: to refer to; to cover (a bed)', perfekt: 'hat bezogen', ex: 'Worauf bezieht sich deine Frage?', exEn: 'What does your question refer to?', gap: 'Worauf ___zieht sich deine Frage?' },
      { verb: 'vorziehen', prefix: 'vor', sep: true, en: 'to prefer; to bring forward', perfekt: 'hat vorgezogen', ex: 'Ich ziehe Tee dem Kaffee vor.', exEn: 'I prefer tea to coffee.', gap: 'Ich ziehe Tee dem Kaffee ___.' },
      { verb: 'wegziehen', prefix: 'weg', sep: true, en: 'to move away', perfekt: 'ist weggezogen', ex: 'Viele junge Leute ziehen aus dem Dorf weg.', exEn: 'Many young people are moving away from the village.', gap: 'Viele junge Leute ziehen aus dem Dorf ___.', alsoOk: ['aus'] },
    ],
  },
  {
    base: 'legen', en: 'to lay, to put (down flat)', perfekt: 'hat gelegt',
    members: [
      { verb: 'ablegen', prefix: 'ab', sep: true, en: 'to take off (a coat); to take (an exam)', perfekt: 'hat abgelegt', ex: 'Möchten Sie Ihren Mantel ablegen?', exEn: 'Would you like to take off your coat?', gap: 'Möchten Sie Ihren Mantel ___legen?', alsoOk: ['hin'] },
      { verb: 'anlegen', prefix: 'an', sep: true, en: 'to dock; to invest; to create (a file)', perfekt: 'hat angelegt', ex: 'Das Schiff legt im Hafen an.', exEn: 'The ship docks in the harbour.', gap: 'Das Schiff legt im Hafen ___.' },
      { verb: 'auflegen', prefix: 'auf', sep: true, en: 'to hang up (the phone)', perfekt: 'hat aufgelegt', ex: 'Sie hat einfach aufgelegt.', exEn: 'She just hung up.', gap: 'Sie hat einfach ___gelegt.' },
      { verb: 'festlegen', prefix: 'fest', sep: true, en: 'to set, to fix (a date, rules)', perfekt: 'hat festgelegt', ex: 'Wir müssen noch einen Termin festlegen.', exEn: 'We still have to set a date.', gap: 'Wir müssen noch einen Termin ___legen.', alsoOk: ['ver'] },
      { verb: 'hinlegen', prefix: 'hin', sep: true, en: 'to put down; sich hinlegen: to lie down', perfekt: 'hat hingelegt', ex: 'Ich lege mich kurz hin.', exEn: 'I\'m going to lie down for a bit.', gap: 'Ich lege mich kurz ___.' },
      { verb: 'überlegen', prefix: 'über', sep: false, en: 'sich überlegen: to think about, to consider', perfekt: 'hat überlegt', ex: 'Ich muss mir das noch überlegen.', exEn: 'I still have to think about it.', gap: 'Ich muss mir das noch ___legen.', alsoOk: ['zurück'] },
      { verb: 'verlegen', prefix: 'ver', sep: false, en: 'to move, to postpone; to misplace', perfekt: 'hat verlegt', ex: 'Das Meeting wurde auf Freitag verlegt.', exEn: 'The meeting was moved to Friday.', gap: 'Das Meeting wurde auf Freitag ___legt.' },
      { verb: 'zurücklegen', prefix: 'zurück', sep: true, en: 'to put back; to cover (a distance); to put aside', perfekt: 'hat zurückgelegt', ex: 'Wir haben heute 20 Kilometer zurückgelegt.', exEn: 'We covered 20 kilometres today.', gap: 'Wir haben heute 20 Kilometer ___gelegt.' },
    ],
  },
  {
    base: 'setzen', en: 'to put, to set; sich setzen: to sit down', perfekt: 'hat gesetzt',
    members: [
      { verb: 'besetzen', prefix: 'be', sep: false, en: 'to occupy (besetzt: taken, engaged)', perfekt: 'hat besetzt', ex: 'Ist dieser Platz besetzt?', exEn: 'Is this seat taken?', gap: 'Ist dieser Platz ___setzt?' },
      { verb: 'durchsetzen', prefix: 'durch', sep: true, en: 'to push through; sich durchsetzen: to assert oneself', perfekt: 'hat durchgesetzt', ex: 'Sie setzt sich im Team immer durch.', exEn: 'She always gets her way in the team.', gap: 'Sie setzt sich im Team immer ___.' },
      { verb: 'einsetzen', prefix: 'ein', sep: true, en: 'to use, to deploy; to insert', perfekt: 'hat eingesetzt', ex: 'Die Stadt setzt mehr Busse ein.', exEn: 'The city is putting on more buses.', gap: 'Die Stadt setzt mehr Busse ___.' },
      { verb: 'fortsetzen', prefix: 'fort', sep: true, en: 'to continue', perfekt: 'hat fortgesetzt', ex: 'Nach der Pause setzen wir den Kurs fort.', exEn: 'After the break we\'ll continue the course.', gap: 'Nach der Pause setzen wir den Kurs ___.' },
      { verb: 'übersetzen', prefix: 'über', sep: false, en: 'to translate', perfekt: 'hat übersetzt', ex: 'Kannst du mir diesen Brief übersetzen?', exEn: 'Can you translate this letter for me?', gap: 'Kannst du mir diesen Brief ___setzen?' },
      { verb: 'voraussetzen', prefix: 'voraus', sep: true, en: 'to require; to assume', perfekt: 'hat vorausgesetzt', ex: 'Die Stelle setzt gute Deutschkenntnisse voraus.', exEn: 'The job requires good German.', gap: 'Die Stelle setzt gute Deutschkenntnisse ___.' },
      { verb: 'zusammensetzen', prefix: 'zusammen', sep: true, en: 'to put together; sich zusammensetzen: to sit down together', perfekt: 'hat zusammengesetzt', ex: 'Wir setzen uns morgen zusammen und besprechen das.', exEn: 'Let\'s sit down together tomorrow and discuss it.', gap: 'Wir setzen uns morgen ___ und besprechen das.' },
      { verb: 'ersetzen', prefix: 'er', sep: false, en: 'to replace', perfekt: 'hat ersetzt', ex: 'Die neue Maschine ersetzt drei Arbeiter.', exEn: 'The new machine replaces three workers.', gap: 'Die neue Maschine ___setzt drei Arbeiter.' },
    ],
  },
  {
    base: 'stehen', en: 'to stand', perfekt: 'hat gestanden',
    members: [
      { verb: 'aufstehen', prefix: 'auf', sep: true, en: 'to get up', perfekt: 'ist aufgestanden', ex: 'Ich stehe jeden Tag um sechs Uhr auf.', exEn: 'I get up at six every day.', gap: 'Ich stehe jeden Tag um sechs Uhr ___.' },
      { verb: 'bestehen', prefix: 'be', sep: false, en: 'to pass (an exam); bestehen aus: to consist of', perfekt: 'hat bestanden', ex: 'Hast du die Prüfung bestanden?', exEn: 'Did you pass the exam?', gap: 'Hast du die Prüfung ___standen?' },
      { verb: 'entstehen', prefix: 'ent', sep: false, en: 'to arise, to come about', perfekt: 'ist entstanden', ex: 'Wie ist das Problem entstanden?', exEn: 'How did the problem come about?', gap: 'Wie ist das Problem ___standen?' },
      { verb: 'verstehen', prefix: 'ver', sep: false, en: 'to understand', perfekt: 'hat verstanden', ex: 'Ich verstehe die Frage nicht.', exEn: 'I don\'t understand the question.', gap: 'Ich ___stehe die Frage nicht.' },
      { verb: 'gestehen', prefix: 'ge', sep: false, en: 'to confess', perfekt: 'hat gestanden', ex: 'Der Täter hat alles gestanden.', exEn: 'The culprit confessed everything.', gap: 'Der Täter hat alles ___standen.', alsoOk: ['ver'] },
      { verb: 'zustehen', prefix: 'zu', sep: true, en: 'to be entitled to (Dat)', perfekt: 'hat zugestanden', ex: 'Dir stehen 25 Ferientage zu.', exEn: 'You\'re entitled to 25 days of holiday.', gap: 'Dir stehen 25 Ferientage ___.' },
      { verb: 'ausstehen', prefix: 'aus', sep: true, en: 'jemanden nicht ausstehen können: to not be able to stand someone', perfekt: 'hat ausgestanden', ex: 'Ich kann ihn nicht ausstehen.', exEn: 'I can\'t stand him.', gap: 'Ich kann ihn nicht ___stehen.', alsoOk: ['ver'] },
      { verb: 'feststehen', prefix: 'fest', sep: true, en: 'to be certain, to be fixed', perfekt: 'hat festgestanden', ex: 'Der Termin steht noch nicht fest.', exEn: 'The date isn\'t fixed yet.', gap: 'Der Termin steht noch nicht ___.' },
    ],
  },
  {
    base: 'sprechen', en: 'to speak', perfekt: 'hat gesprochen',
    members: [
      { verb: 'absprechen', prefix: 'ab', sep: true, en: 'to agree on, to arrange', perfekt: 'hat abgesprochen', ex: 'Das sollten wir mit dem Chef absprechen.', exEn: 'We should agree that with the boss.', gap: 'Das sollten wir mit dem Chef ___sprechen.', alsoOk: ['be'] },
      { verb: 'ansprechen', prefix: 'an', sep: true, en: 'to speak to, to approach; to raise (a topic)', perfekt: 'hat angesprochen', ex: 'Ein Fremder hat mich auf der Straße angesprochen.', exEn: 'A stranger spoke to me in the street.', gap: 'Ein Fremder hat mich auf der Straße ___gesprochen.' },
      { verb: 'aussprechen', prefix: 'aus', sep: true, en: 'to pronounce', perfekt: 'hat ausgesprochen', ex: 'Wie spricht man deinen Namen richtig aus?', exEn: 'How do you pronounce your name correctly?', gap: 'Wie spricht man deinen Namen richtig ___?' },
      { verb: 'besprechen', prefix: 'be', sep: false, en: 'to discuss', perfekt: 'hat besprochen', ex: 'Das besprechen wir morgen im Meeting.', exEn: 'We\'ll discuss that tomorrow in the meeting.', gap: 'Das ___sprechen wir morgen im Meeting.' },
      { verb: 'versprechen', prefix: 'ver', sep: false, en: 'to promise', perfekt: 'hat versprochen', ex: 'Ich verspreche dir, dass ich pünktlich bin.', exEn: 'I promise you I\'ll be on time.', gap: 'Ich ___spreche dir, dass ich pünktlich bin.' },
      { verb: 'widersprechen', prefix: 'wider', sep: false, en: 'to contradict', perfekt: 'hat widersprochen', ex: 'Da muss ich dir widersprechen.', exEn: 'I have to disagree with you there.', gap: 'Da muss ich dir ___sprechen.' },
      { verb: 'entsprechen', prefix: 'ent', sep: false, en: 'to correspond to, to meet (expectations)', perfekt: 'hat entsprochen', ex: 'Das Hotel entsprach nicht unseren Erwartungen.', exEn: 'The hotel didn\'t meet our expectations.', gap: 'Das Hotel ___sprach nicht unseren Erwartungen.' },
      { verb: 'nachsprechen', prefix: 'nach', sep: true, en: 'to repeat (after someone)', perfekt: 'hat nachgesprochen', ex: 'Bitte sprechen Sie nach: Guten Morgen!', exEn: 'Please repeat after me: Good morning!', gap: 'Bitte sprechen Sie ___: Guten Morgen!', alsoOk: ['aus'] },
    ],
  },
  {
    base: 'rufen', en: 'to call, to shout', perfekt: 'hat gerufen',
    members: [
      { verb: 'anrufen', prefix: 'an', sep: true, en: 'to call (on the phone)', perfekt: 'hat angerufen', ex: 'Ich rufe dich heute Abend an.', exEn: 'I\'ll call you this evening.', gap: 'Ich rufe dich heute Abend ___.', alsoOk: ['zurück'] },
      { verb: 'zurückrufen', prefix: 'zurück', sep: true, en: 'to call back', perfekt: 'hat zurückgerufen', ex: 'Können Sie mich bitte zurückrufen?', exEn: 'Could you call me back, please?', gap: 'Können Sie mich bitte ___rufen?', alsoOk: ['an', 'auf'] },
      { verb: 'aufrufen', prefix: 'auf', sep: true, en: 'to call (a name); to open (a web page)', perfekt: 'hat aufgerufen', ex: 'Die Ärztin ruft den nächsten Patienten auf.', exEn: 'The doctor calls the next patient.', gap: 'Die Ärztin ruft den nächsten Patienten ___.' },
      { verb: 'ausrufen', prefix: 'aus', sep: true, en: 'to call out; to declare', perfekt: 'hat ausgerufen', ex: 'Die Regierung hat den Notstand ausgerufen.', exEn: 'The government declared a state of emergency.', gap: 'Die Regierung hat den Notstand ___gerufen.' },
      { verb: 'abrufen', prefix: 'ab', sep: true, en: 'to retrieve, to check (data, e-mails)', perfekt: 'hat abgerufen', ex: 'Du kannst deine E-Mails auch unterwegs abrufen.', exEn: 'You can check your e-mails on the go too.', gap: 'Du kannst deine E-Mails auch unterwegs ___rufen.', alsoOk: ['auf'] },
      { verb: 'hervorrufen', prefix: 'hervor', sep: true, en: 'to cause, to provoke', perfekt: 'hat hervorgerufen', ex: 'Stress kann Kopfschmerzen hervorrufen.', exEn: 'Stress can cause headaches.', gap: 'Stress kann Kopfschmerzen ___rufen.' },
    ],
  },
  {
    base: 'fallen', en: 'to fall', perfekt: 'ist gefallen',
    members: [
      { verb: 'ausfallen', prefix: 'aus', sep: true, en: 'to be cancelled; to break down', perfekt: 'ist ausgefallen', ex: 'Der Unterricht fällt heute aus.', exEn: 'Today\'s lesson is cancelled.', gap: 'Der Unterricht fällt heute ___.', alsoOk: ['weg'] },
      { verb: 'auffallen', prefix: 'auf', sep: true, en: 'to be noticed, to strike (someone)', perfekt: 'ist aufgefallen', ex: 'Mir ist aufgefallen, dass du müde bist.', exEn: 'I noticed that you\'re tired.', gap: 'Mir ist ___gefallen, dass du müde bist.', alsoOk: ['ein'] },
      { verb: 'einfallen', prefix: 'ein', sep: true, en: 'to occur to, to come to mind', perfekt: 'ist eingefallen', ex: 'Mir fällt sein Name nicht ein.', exEn: 'I can\'t think of his name.', gap: 'Mir fällt sein Name nicht ___.' },
      { verb: 'gefallen', prefix: 'ge', sep: false, en: 'to please (mir gefällt …: I like …)', perfekt: 'hat gefallen', ex: 'Wie gefällt dir die Stadt?', exEn: 'How do you like the city?', gap: 'Wie ___fällt dir die Stadt?' },
      { verb: 'hinfallen', prefix: 'hin', sep: true, en: 'to fall down', perfekt: 'ist hingefallen', ex: 'Ich bin auf dem Eis hingefallen.', exEn: 'I fell over on the ice.', gap: 'Ich bin auf dem Eis ___gefallen.' },
      { verb: 'zufallen', prefix: 'zu', sep: true, en: 'to shut by itself (die Augen fallen mir zu: I can\'t keep my eyes open)', perfekt: 'ist zugefallen', ex: 'Mir fallen gleich die Augen zu.', exEn: 'I can barely keep my eyes open.', gap: 'Mir fallen gleich die Augen ___.' },
      { verb: 'überfallen', prefix: 'über', sep: false, en: 'to rob, to attack', perfekt: 'hat überfallen', ex: 'Die Bank wurde gestern überfallen.', exEn: 'The bank was robbed yesterday.', gap: 'Die Bank wurde gestern ___fallen.' },
      { verb: 'wegfallen', prefix: 'weg', sep: true, en: 'to be dropped, to no longer apply', perfekt: 'ist weggefallen', ex: 'Die Gebühr fällt ab Januar weg.', exEn: 'The fee will be dropped from January.', gap: 'Die Gebühr fällt ab Januar ___.' },
    ],
  },
  {
    base: 'laufen', en: 'to run, to walk', perfekt: 'ist gelaufen',
    members: [
      { verb: 'ablaufen', prefix: 'ab', sep: true, en: 'to expire; to go, to proceed', perfekt: 'ist abgelaufen', ex: 'Mein Pass läuft nächsten Monat ab.', exEn: 'My passport expires next month.', gap: 'Mein Pass läuft nächsten Monat ___.', alsoOk: ['aus'] },
      { verb: 'anlaufen', prefix: 'an', sep: true, en: 'to start (film, campaign); to steam up (glasses)', perfekt: 'ist angelaufen', ex: 'Der Film läuft nächste Woche in den Kinos an.', exEn: 'The film opens in cinemas next week.', gap: 'Der Film läuft nächste Woche in den Kinos ___.' },
      { verb: 'auslaufen', prefix: 'aus', sep: true, en: 'to leak (out); to run out (contract)', perfekt: 'ist ausgelaufen', ex: 'Das Öl ist aus dem Tank ausgelaufen.', exEn: 'The oil leaked out of the tank.', gap: 'Das Öl ist aus dem Tank ___gelaufen.' },
      { verb: 'einlaufen', prefix: 'ein', sep: true, en: 'to shrink (clothes)', perfekt: 'ist eingelaufen', ex: 'Der Pullover ist beim Waschen eingelaufen.', exEn: 'The jumper shrank in the wash.', gap: 'Der Pullover ist beim Waschen ___gelaufen.' },
      { verb: 'verlaufen', prefix: 'ver', sep: false, en: 'sich verlaufen: to get lost; to go (well/badly)', perfekt: 'hat sich verlaufen', ex: 'Ich habe mich in der Altstadt verlaufen.', exEn: 'I got lost in the old town.', gap: 'Ich habe mich in der Altstadt ___laufen.' },
      { verb: 'weglaufen', prefix: 'weg', sep: true, en: 'to run away', perfekt: 'ist weggelaufen', ex: 'Unser Hund ist weggelaufen.', exEn: 'Our dog has run away.', gap: 'Unser Hund ist ___gelaufen.' },
      { verb: 'herumlaufen', prefix: 'herum', sep: true, en: 'to walk around', perfekt: 'ist herumgelaufen', ex: 'Er läuft den ganzen Tag im Pyjama herum.', exEn: 'He walks around in his pyjamas all day.', gap: 'Er läuft den ganzen Tag im Pyjama ___.' },
    ],
  },
  {
    base: 'bringen', en: 'to bring, to take', perfekt: 'hat gebracht',
    members: [
      { verb: 'beibringen', prefix: 'bei', sep: true, en: 'to teach (someone something)', perfekt: 'hat beigebracht', ex: 'Mein Vater hat mir das Schwimmen beigebracht.', exEn: 'My father taught me to swim.', gap: 'Mein Vater hat mir das Schwimmen ___gebracht.' },
      { verb: 'mitbringen', prefix: 'mit', sep: true, en: 'to bring along', perfekt: 'hat mitgebracht', ex: 'Soll ich etwas zum Essen mitbringen?', exEn: 'Shall I bring something to eat?', gap: 'Soll ich etwas zum Essen ___bringen?' },
      { verb: 'umbringen', prefix: 'um', sep: true, en: 'to kill', perfekt: 'hat umgebracht', ex: 'In dem Krimi wird der Gärtner umgebracht.', exEn: 'In the crime novel the gardener is killed.', gap: 'In dem Krimi wird der Gärtner ___gebracht.' },
      { verb: 'verbringen', prefix: 'ver', sep: false, en: 'to spend (time)', perfekt: 'hat verbracht', ex: 'Wir verbringen die Ferien am See.', exEn: 'We\'re spending the holidays by the lake.', gap: 'Wir ___bringen die Ferien am See.' },
      { verb: 'zurückbringen', prefix: 'zurück', sep: true, en: 'to bring back, to return', perfekt: 'hat zurückgebracht', ex: 'Bring bitte die leeren Flaschen zurück.', exEn: 'Please take the empty bottles back.', gap: 'Bring bitte die leeren Flaschen ___.', alsoOk: ['mit'] },
      { verb: 'unterbringen', prefix: 'unter', sep: true, en: 'to accommodate, to put up', perfekt: 'hat untergebracht', ex: 'Die Gäste werden im Hotel untergebracht.', exEn: 'The guests are being put up in the hotel.', gap: 'Die Gäste werden im Hotel ___gebracht.' },
      { verb: 'anbringen', prefix: 'an', sep: true, en: 'to attach, to put up (on a wall)', perfekt: 'hat angebracht', ex: 'Wir bringen das Regal an der Wand an.', exEn: 'We\'re putting the shelf up on the wall.', gap: 'Wir bringen das Regal an der Wand ___.' },
    ],
  },
  {
    base: 'tragen', en: 'to carry; to wear', perfekt: 'hat getragen',
    members: [
      { verb: 'beitragen', prefix: 'bei', sep: true, en: 'to contribute (zu + Dat)', perfekt: 'hat beigetragen', ex: 'Jeder kann etwas zum Umweltschutz beitragen.', exEn: 'Everyone can contribute something to protecting the environment.', gap: 'Jeder kann etwas zum Umweltschutz ___tragen.' },
      { verb: 'eintragen', prefix: 'ein', sep: true, en: 'to enter, to write in (a list, a form)', perfekt: 'hat eingetragen', ex: 'Bitte tragen Sie sich in die Liste ein.', exEn: 'Please put your name on the list.', gap: 'Bitte tragen Sie sich in die Liste ___.' },
      { verb: 'übertragen', prefix: 'über', sep: false, en: 'to broadcast; to transfer', perfekt: 'hat übertragen', ex: 'Das Spiel wird live im Fernsehen übertragen.', exEn: 'The match is being broadcast live on TV.', gap: 'Das Spiel wird live im Fernsehen ___tragen.' },
      { verb: 'vertragen', prefix: 'ver', sep: false, en: 'to tolerate (food); sich vertragen: to get on', perfekt: 'hat vertragen', ex: 'Ich vertrage keine Milch.', exEn: 'Milk doesn\'t agree with me.', gap: 'Ich ___trage keine Milch.', alsoOk: ['er'] },
      { verb: 'ertragen', prefix: 'er', sep: false, en: 'to bear, to endure', perfekt: 'hat ertragen', ex: 'Ich kann den Lärm nicht mehr ertragen.', exEn: 'I can\'t bear the noise any more.', gap: 'Ich kann den Lärm nicht mehr ___tragen.', alsoOk: ['ver'] },
      { verb: 'auftragen', prefix: 'auf', sep: true, en: 'to apply (cream, paint)', perfekt: 'hat aufgetragen', ex: 'Trag vor dem Sonnenbad Sonnencreme auf.', exEn: 'Put on sun cream before sunbathing.', gap: 'Trag vor dem Sonnenbad Sonnencreme ___.' },
      { verb: 'austragen', prefix: 'aus', sep: true, en: 'to deliver (newspapers, post)', perfekt: 'hat ausgetragen', ex: 'Als Schüler habe ich Zeitungen ausgetragen.', exEn: 'As a schoolboy I delivered newspapers.', gap: 'Als Schüler habe ich Zeitungen ___getragen.' },
      { verb: 'vortragen', prefix: 'vor', sep: true, en: 'to present; to recite', perfekt: 'hat vorgetragen', ex: 'Sie trägt ein Gedicht vor.', exEn: 'She recites a poem.', gap: 'Sie trägt ein Gedicht ___.' },
    ],
  },
  {
    base: 'finden', en: 'to find', perfekt: 'hat gefunden',
    members: [
      { verb: 'herausfinden', prefix: 'heraus', sep: true, en: 'to find out', perfekt: 'hat herausgefunden', ex: 'Ich habe herausgefunden, wo er wohnt.', exEn: 'I found out where he lives.', gap: 'Ich habe ___gefunden, wo er wohnt.' },
      { verb: 'stattfinden', prefix: 'statt', sep: true, en: 'to take place', perfekt: 'hat stattgefunden', ex: 'Das Konzert findet im Park statt.', exEn: 'The concert takes place in the park.', gap: 'Das Konzert findet im Park ___.' },
      { verb: 'empfinden', prefix: 'emp', sep: false, en: 'to feel, to perceive', perfekt: 'hat empfunden', ex: 'Wie empfindest du die Situation?', exEn: 'How do you feel about the situation?', gap: 'Wie ___findest du die Situation?' },
      { verb: 'erfinden', prefix: 'er', sep: false, en: 'to invent', perfekt: 'hat erfunden', ex: 'Wer hat das Telefon erfunden?', exEn: 'Who invented the telephone?', gap: 'Wer hat das Telefon ___funden?' },
      { verb: 'befinden', prefix: 'be', sep: false, en: 'sich befinden: to be (located)', perfekt: 'hat befunden', ex: 'Wo befindet sich der Ausgang?', exEn: 'Where is the exit?', gap: 'Wo ___findet sich der Ausgang?' },
      { verb: 'abfinden', prefix: 'ab', sep: true, en: 'sich abfinden mit: to come to terms with', perfekt: 'hat abgefunden', ex: 'Ich habe mich damit abgefunden.', exEn: 'I\'ve come to terms with it.', gap: 'Ich habe mich damit ___gefunden.', alsoOk: ['zurecht'] },
      { verb: 'wiederfinden', prefix: 'wieder', sep: true, en: 'to find again', perfekt: 'hat wiedergefunden', ex: 'Ich habe meinen Schlüssel wiedergefunden.', exEn: 'I\'ve found my key again.', gap: 'Ich habe meinen Schlüssel ___gefunden.' },
      { verb: 'zurechtfinden', prefix: 'zurecht', sep: true, en: 'sich zurechtfinden: to find one\'s way around', perfekt: 'hat zurechtgefunden', ex: 'Ich finde mich in der neuen Stadt gut zurecht.', exEn: 'I\'m finding my way around the new city well.', gap: 'Ich finde mich in der neuen Stadt gut ___.' },
    ],
  },
  {
    base: 'lassen', en: 'to let; to leave', perfekt: 'hat gelassen',
    members: [
      { verb: 'verlassen', prefix: 'ver', sep: false, en: 'to leave (a place, a person)', perfekt: 'hat verlassen', ex: 'Er verlässt jeden Tag um 7 Uhr das Haus.', exEn: 'He leaves the house at 7 every day.', gap: 'Er ___lässt jeden Tag um 7 Uhr das Haus.' },
      { verb: 'zulassen', prefix: 'zu', sep: true, en: 'to allow; to register (a car)', perfekt: 'hat zugelassen', ex: 'Das kann ich nicht zulassen.', exEn: 'I can\'t allow that.', gap: 'Das kann ich nicht ___lassen.', alsoOk: ['los'] },
      { verb: 'loslassen', prefix: 'los', sep: true, en: 'to let go', perfekt: 'hat losgelassen', ex: 'Lass das Seil nicht los!', exEn: 'Don\'t let go of the rope!', gap: 'Lass das Seil nicht ___!' },
      { verb: 'weglassen', prefix: 'weg', sep: true, en: 'to leave out', perfekt: 'hat weggelassen', ex: 'Den letzten Satz kannst du weglassen.', exEn: 'You can leave out the last sentence.', gap: 'Den letzten Satz kannst du ___lassen.', alsoOk: ['aus'] },
      { verb: 'auslassen', prefix: 'aus', sep: true, en: 'to leave out, to skip; to take out (anger) on', perfekt: 'hat ausgelassen', ex: 'Er lässt seine Wut immer an mir aus.', exEn: 'He always takes his anger out on me.', gap: 'Er lässt seine Wut immer an mir ___.' },
      { verb: 'entlassen', prefix: 'ent', sep: false, en: 'to dismiss (from a job); to discharge', perfekt: 'hat entlassen', ex: 'Sie wurde gestern aus dem Spital entlassen.', exEn: 'She was discharged from hospital yesterday.', gap: 'Sie wurde gestern aus dem Spital ___lassen.' },
      { verb: 'einlassen', prefix: 'ein', sep: true, en: 'sich einlassen auf: to get involved in, to agree to', perfekt: 'hat eingelassen', ex: 'Lass dich nicht auf so etwas ein!', exEn: 'Don\'t get mixed up in something like that!', gap: 'Lass dich nicht auf so etwas ___!' },
      { verb: 'hinterlassen', prefix: 'hinter', sep: false, en: 'to leave (a message); to leave behind', perfekt: 'hat hinterlassen', ex: 'Sie können eine Nachricht hinterlassen.', exEn: 'You can leave a message.', gap: 'Sie können eine Nachricht ___lassen.' },
    ],
  },
  {
    base: 'schlagen', en: 'to hit, to beat', perfekt: 'hat geschlagen',
    members: [
      { verb: 'vorschlagen', prefix: 'vor', sep: true, en: 'to suggest', perfekt: 'hat vorgeschlagen', ex: 'Ich schlage vor, dass wir morgen gehen.', exEn: 'I suggest we go tomorrow.', gap: 'Ich schlage ___, dass wir morgen gehen.' },
      { verb: 'nachschlagen', prefix: 'nach', sep: true, en: 'to look up (in a book)', perfekt: 'hat nachgeschlagen', ex: 'Schlag das Wort im Wörterbuch nach.', exEn: 'Look the word up in the dictionary.', gap: 'Schlag das Wort im Wörterbuch ___.' },
      { verb: 'aufschlagen', prefix: 'auf', sep: true, en: 'to open (a book)', perfekt: 'hat aufgeschlagen', ex: 'Schlagt bitte das Buch auf Seite 20 auf.', exEn: 'Please open the book at page 20.', gap: 'Schlagt bitte das Buch auf Seite 20 ___.' },
      { verb: 'zuschlagen', prefix: 'zu', sep: true, en: 'to slam (shut); to strike', perfekt: 'hat zugeschlagen', ex: 'Der Wind hat die Tür zugeschlagen.', exEn: 'The wind slammed the door shut.', gap: 'Der Wind hat die Tür ___geschlagen.', alsoOk: ['auf'] },
      { verb: 'abschlagen', prefix: 'ab', sep: true, en: 'to refuse, to turn down (a request)', perfekt: 'hat abgeschlagen', ex: 'Diese Bitte kann ich dir nicht abschlagen.', exEn: 'I can\'t refuse you this request.', gap: 'Diese Bitte kann ich dir nicht ___schlagen.' },
      { verb: 'einschlagen', prefix: 'ein', sep: true, en: 'to strike (lightning); to smash; to take (a direction)', perfekt: 'hat eingeschlagen', ex: 'Der Blitz hat in den Baum eingeschlagen.', exEn: 'Lightning struck the tree.', gap: 'Der Blitz hat in den Baum ___geschlagen.' },
    ],
  },
  {
    base: 'steigen', en: 'to climb; to rise', perfekt: 'ist gestiegen',
    members: [
      { verb: 'einsteigen', prefix: 'ein', sep: true, en: 'to get on/in (a vehicle)', perfekt: 'ist eingestiegen', ex: 'Bitte steigen Sie schnell ein.', exEn: 'Please get on quickly.', gap: 'Bitte steigen Sie schnell ___.', alsoOk: ['aus', 'um'] },
      { verb: 'aussteigen', prefix: 'aus', sep: true, en: 'to get off/out (of a vehicle)', perfekt: 'ist ausgestiegen', ex: 'Wir müssen an der nächsten Haltestelle aussteigen.', exEn: 'We have to get off at the next stop.', gap: 'Wir müssen an der nächsten Haltestelle ___steigen.', alsoOk: ['um', 'ein'] },
      { verb: 'umsteigen', prefix: 'um', sep: true, en: 'to change (trains, buses)', perfekt: 'ist umgestiegen', ex: 'In Olten musst du in den Zug nach Basel umsteigen.', exEn: 'In Olten you have to change to the train to Basel.', gap: 'In Olten musst du in den Zug nach Basel ___steigen.', alsoOk: ['ein'] },
      { verb: 'aufsteigen', prefix: 'auf', sep: true, en: 'to be promoted; to get on (a bike); to rise', perfekt: 'ist aufgestiegen', ex: 'Die Mannschaft ist in die erste Liga aufgestiegen.', exEn: 'The team has been promoted to the first division.', gap: 'Die Mannschaft ist in die erste Liga ___gestiegen.', alsoOk: ['ab'] },
      { verb: 'absteigen', prefix: 'ab', sep: true, en: 'to get off (a bike, a horse); to be relegated', perfekt: 'ist abgestiegen', ex: 'Am Berg musste ich vom Velo absteigen.', exEn: 'On the hill I had to get off my bike.', gap: 'Am Berg musste ich vom Velo ___steigen.', alsoOk: ['aus'] },
      { verb: 'besteigen', prefix: 'be', sep: false, en: 'to climb (a mountain)', perfekt: 'hat bestiegen', ex: 'Letzten Sommer haben wir das Matterhorn bestiegen.', exEn: 'Last summer we climbed the Matterhorn.', gap: 'Letzten Sommer haben wir das Matterhorn ___stiegen.' },
    ],
  },
  {
    base: 'schließen', en: 'to close; to conclude', perfekt: 'hat geschlossen',
    members: [
      { verb: 'abschließen', prefix: 'ab', sep: true, en: 'to lock; to complete (studies, a contract)', perfekt: 'hat abgeschlossen', ex: 'Hast du die Tür abgeschlossen?', exEn: 'Did you lock the door?', gap: 'Hast du die Tür ___geschlossen?', alsoOk: ['auf'] },
      { verb: 'aufschließen', prefix: 'auf', sep: true, en: 'to unlock', perfekt: 'hat aufgeschlossen', ex: 'Ich schließe dir die Tür auf.', exEn: 'I\'ll unlock the door for you.', gap: 'Ich schließe dir die Tür ___.', alsoOk: ['ab'] },
      { verb: 'anschließen', prefix: 'an', sep: true, en: 'to connect; sich anschließen: to join', perfekt: 'hat angeschlossen', ex: 'Kannst du den Drucker anschließen?', exEn: 'Can you connect the printer?', gap: 'Kannst du den Drucker ___schließen?' },
      { verb: 'ausschließen', prefix: 'aus', sep: true, en: 'to exclude, to rule out', perfekt: 'hat ausgeschlossen', ex: 'Einen Fehler kann ich nicht ausschließen.', exEn: 'I can\'t rule out a mistake.', gap: 'Einen Fehler kann ich nicht ___schließen.' },
      { verb: 'beschließen', prefix: 'be', sep: false, en: 'to decide (formally)', perfekt: 'hat beschlossen', ex: 'Wir haben beschlossen, nach Genf zu ziehen.', exEn: 'We\'ve decided to move to Geneva.', gap: 'Wir haben ___schlossen, nach Genf zu ziehen.' },
      { verb: 'entschließen', prefix: 'ent', sep: false, en: 'sich entschließen: to make up one\'s mind', perfekt: 'hat sich entschlossen', ex: 'Ich habe mich entschlossen, mehr Sport zu machen.', exEn: 'I\'ve made up my mind to do more sport.', gap: 'Ich habe mich ___schlossen, mehr Sport zu machen.' },
      { verb: 'einschließen', prefix: 'ein', sep: true, en: 'to include; to lock in', perfekt: 'hat eingeschlossen', ex: 'Das Frühstück ist im Preis eingeschlossen.', exEn: 'Breakfast is included in the price.', gap: 'Das Frühstück ist im Preis ___geschlossen.', alsoOk: ['aus'] },
    ],
  },
  {
    base: 'zahlen', en: 'to pay', perfekt: 'hat gezahlt',
    members: [
      { verb: 'bezahlen', prefix: 'be', sep: false, en: 'to pay (for)', perfekt: 'hat bezahlt', ex: 'Kann ich mit Karte bezahlen?', exEn: 'Can I pay by card?', gap: 'Kann ich mit Karte ___zahlen?', alsoOk: ['ein'] },
      { verb: 'einzahlen', prefix: 'ein', sep: true, en: 'to pay in, to deposit', perfekt: 'hat eingezahlt', ex: 'Ich zahle das Geld auf mein Konto ein.', exEn: 'I\'m paying the money into my account.', gap: 'Ich zahle das Geld auf mein Konto ___.' },
      { verb: 'auszahlen', prefix: 'aus', sep: true, en: 'to pay out; sich auszahlen: to pay off', perfekt: 'hat ausgezahlt', ex: 'Die Versicherung hat das Geld schon ausgezahlt.', exEn: 'The insurance has already paid out the money.', gap: 'Die Versicherung hat das Geld schon ___gezahlt.', alsoOk: ['zurück', 'ein'] },
      { verb: 'zurückzahlen', prefix: 'zurück', sep: true, en: 'to pay back', perfekt: 'hat zurückgezahlt', ex: 'Ich zahle dir das Geld nächste Woche zurück.', exEn: 'I\'ll pay you back next week.', gap: 'Ich zahle dir das Geld nächste Woche ___.', alsoOk: ['aus'] },
      { verb: 'abzahlen', prefix: 'ab', sep: true, en: 'to pay off (in instalments)', perfekt: 'hat abgezahlt', ex: 'Wir zahlen das Auto in Raten ab.', exEn: 'We\'re paying off the car in instalments.', gap: 'Wir zahlen das Auto in Raten ___.' },
      { verb: 'nachzahlen', prefix: 'nach', sep: true, en: 'to pay extra, to pay later', perfekt: 'hat nachgezahlt', ex: 'Für das Gepäck musste ich 30 Franken nachzahlen.', exEn: 'I had to pay an extra 30 francs for the luggage.', gap: 'Für das Gepäck musste ich 30 Franken ___zahlen.', alsoOk: ['be'] },
    ],
  },
  {
    base: 'führen', en: 'to lead; to run (a business)', perfekt: 'hat geführt',
    members: [
      { verb: 'durchführen', prefix: 'durch', sep: true, en: 'to carry out, to conduct', perfekt: 'hat durchgeführt', ex: 'Wir führen eine Umfrage durch.', exEn: 'We\'re carrying out a survey.', gap: 'Wir führen eine Umfrage ___.' },
      { verb: 'einführen', prefix: 'ein', sep: true, en: 'to introduce; to import', perfekt: 'hat eingeführt', ex: 'Die Regierung führt ein neues Gesetz ein.', exEn: 'The government is introducing a new law.', gap: 'Die Regierung führt ein neues Gesetz ___.' },
      { verb: 'ausführen', prefix: 'aus', sep: true, en: 'to carry out; to take out (the dog); to export', perfekt: 'hat ausgeführt', ex: 'Ich führe abends den Hund aus.', exEn: 'I take the dog out in the evening.', gap: 'Ich führe abends den Hund ___.' },
      { verb: 'vorführen', prefix: 'vor', sep: true, en: 'to demonstrate, to show', perfekt: 'hat vorgeführt', ex: 'Der Verkäufer führt uns das neue Handy vor.', exEn: 'The salesman demonstrates the new phone to us.', gap: 'Der Verkäufer führt uns das neue Handy ___.' },
      { verb: 'verführen', prefix: 'ver', sep: false, en: 'to tempt, to seduce', perfekt: 'hat verführt', ex: 'Die Werbung verführt uns zum Kaufen.', exEn: 'Advertising tempts us to buy.', gap: 'Die Werbung ___führt uns zum Kaufen.' },
      { verb: 'entführen', prefix: 'ent', sep: false, en: 'to kidnap, to hijack', perfekt: 'hat entführt', ex: 'Das Flugzeug wurde entführt.', exEn: 'The plane was hijacked.', gap: 'Das Flugzeug wurde ___führt.' },
      { verb: 'zurückführen', prefix: 'zurück', sep: true, en: 'zurückführen auf: to attribute to, to put down to', perfekt: 'hat zurückgeführt', ex: 'Der Unfall ist auf Müdigkeit zurückzuführen.', exEn: 'The accident was due to tiredness.', gap: 'Der Unfall ist auf Müdigkeit ___zuführen.' },
    ],
  },
  {
    base: 'suchen', en: 'to look for, to search', perfekt: 'hat gesucht',
    members: [
      { verb: 'besuchen', prefix: 'be', sep: false, en: 'to visit', perfekt: 'hat besucht', ex: 'Am Wochenende besuche ich meine Eltern.', exEn: 'At the weekend I\'m visiting my parents.', gap: 'Am Wochenende ___suche ich meine Eltern.' },
      { verb: 'versuchen', prefix: 'ver', sep: false, en: 'to try', perfekt: 'hat versucht', ex: 'Ich versuche, mehr Deutsch zu sprechen.', exEn: 'I\'m trying to speak more German.', gap: 'Ich ___suche, mehr Deutsch zu sprechen.' },
      { verb: 'aussuchen', prefix: 'aus', sep: true, en: 'to choose, to pick', perfekt: 'hat ausgesucht', ex: 'Such dir ein Dessert aus!', exEn: 'Pick a dessert!', gap: 'Such dir ein Dessert ___!' },
      { verb: 'untersuchen', prefix: 'unter', sep: false, en: 'to examine, to investigate', perfekt: 'hat untersucht', ex: 'Der Arzt untersucht mein Knie.', exEn: 'The doctor examines my knee.', gap: 'Der Arzt ___sucht mein Knie.' },
      { verb: 'absuchen', prefix: 'ab', sep: true, en: 'to search (an area)', perfekt: 'hat abgesucht', ex: 'Die Polizei sucht den Wald ab.', exEn: 'The police are searching the forest.', gap: 'Die Polizei sucht den Wald ___.' },
      { verb: 'aufsuchen', prefix: 'auf', sep: true, en: 'to go and see, to consult (a doctor)', perfekt: 'hat aufgesucht', ex: 'Sie sollten einen Arzt aufsuchen.', exEn: 'You should see a doctor.', gap: 'Sie sollten einen Arzt ___suchen.', alsoOk: ['be'] },
    ],
  },
  {
    base: 'denken', en: 'to think', perfekt: 'hat gedacht',
    members: [
      { verb: 'nachdenken', prefix: 'nach', sep: true, en: 'to think about, to reflect (über + Akk)', perfekt: 'hat nachgedacht', ex: 'Ich muss darüber nachdenken.', exEn: 'I have to think about it.', gap: 'Ich muss darüber ___denken.' },
      { verb: 'ausdenken', prefix: 'aus', sep: true, en: 'sich ausdenken: to make up, to come up with', perfekt: 'hat ausgedacht', ex: 'Die Geschichte hat er sich nur ausgedacht.', exEn: 'He just made the story up.', gap: 'Die Geschichte hat er sich nur ___gedacht.' },
      { verb: 'bedenken', prefix: 'be', sep: false, en: 'to consider, to bear in mind', perfekt: 'hat bedacht', ex: 'Bedenke, dass die Geschäfte am Sonntag geschlossen sind.', exEn: 'Bear in mind that the shops are closed on Sunday.', gap: '___denke, dass die Geschäfte am Sonntag geschlossen sind.' },
      { verb: 'umdenken', prefix: 'um', sep: true, en: 'to rethink, to change one\'s thinking', perfekt: 'hat umgedacht', ex: 'Beim Klimaschutz müssen wir umdenken.', exEn: 'When it comes to climate protection we have to rethink.', gap: 'Beim Klimaschutz müssen wir ___denken.', alsoOk: ['nach'] },
      { verb: 'zurückdenken', prefix: 'zurück', sep: true, en: 'to think back (an + Akk)', perfekt: 'hat zurückgedacht', ex: 'Ich denke gern an meine Kindheit zurück.', exEn: 'I like thinking back to my childhood.', gap: 'Ich denke gern an meine Kindheit ___.' },
      { verb: 'mitdenken', prefix: 'mit', sep: true, en: 'to think along, to think ahead', perfekt: 'hat mitgedacht', ex: 'Danke, dass du mitdenkst!', exEn: 'Thanks for thinking along!', gap: 'Danke, dass du ___denkst!', alsoOk: ['nach', 'um'] },
    ],
  },
  {
    base: 'holen', en: 'to fetch, to get', perfekt: 'hat geholt',
    members: [
      { verb: 'abholen', prefix: 'ab', sep: true, en: 'to pick up, to collect', perfekt: 'hat abgeholt', ex: 'Ich hole dich um acht am Bahnhof ab.', exEn: 'I\'ll pick you up at the station at eight.', gap: 'Ich hole dich um acht am Bahnhof ___.' },
      { verb: 'nachholen', prefix: 'nach', sep: true, en: 'to make up for, to catch up on', perfekt: 'hat nachgeholt', ex: 'Die ausgefallene Stunde holen wir nächste Woche nach.', exEn: 'We\'ll make up the cancelled lesson next week.', gap: 'Die ausgefallene Stunde holen wir nächste Woche ___.' },
      { verb: 'einholen', prefix: 'ein', sep: true, en: 'to catch up with; to obtain (information)', perfekt: 'hat eingeholt', ex: 'Lauf schneller, sonst holen sie uns ein!', exEn: 'Run faster, or they\'ll catch up with us!', gap: 'Lauf schneller, sonst holen sie uns ___!' },
      { verb: 'überholen', prefix: 'über', sep: false, en: 'to overtake', perfekt: 'hat überholt', ex: 'Auf dieser Strasse darf man nicht überholen.', exEn: 'You\'re not allowed to overtake on this road.', gap: 'Auf dieser Strasse darf man nicht ___holen.' },
      { verb: 'wiederholen', prefix: 'wieder', sep: false, en: 'to repeat; to revise', perfekt: 'hat wiederholt', ex: 'Können Sie das bitte wiederholen?', exEn: 'Could you repeat that, please?', gap: 'Können Sie das bitte ___holen?', alsoOk: ['ab'] },
      { verb: 'aufholen', prefix: 'auf', sep: true, en: 'to catch up (on lost time, work)', perfekt: 'hat aufgeholt', ex: 'Nach der Krankheit muss sie viel Stoff aufholen.', exEn: 'After her illness she has a lot of material to catch up on.', gap: 'Nach der Krankheit muss sie viel Stoff ___holen.', alsoOk: ['nach'] },
      { verb: 'erholen', prefix: 'er', sep: false, en: 'sich erholen: to recover, to relax', perfekt: 'hat sich erholt', ex: 'In den Ferien habe ich mich gut erholt.', exEn: 'I had a good rest during the holidays.', gap: 'In den Ferien habe ich mich gut ___holt.' },
    ],
  },
  {
    base: 'laden', en: 'to load', perfekt: 'hat geladen',
    members: [
      { verb: 'einladen', prefix: 'ein', sep: true, en: 'to invite; to load (into)', perfekt: 'hat eingeladen', ex: 'Ich lade dich zu meinem Geburtstag ein.', exEn: 'I\'m inviting you to my birthday.', gap: 'Ich lade dich zu meinem Geburtstag ___.' },
      { verb: 'ausladen', prefix: 'aus', sep: true, en: 'to unload; to uninvite', perfekt: 'hat ausgeladen', ex: 'Die Arbeiter laden den Lastwagen aus.', exEn: 'The workers unload the lorry.', gap: 'Die Arbeiter laden den Lastwagen ___.', alsoOk: ['ab'] },
      { verb: 'aufladen', prefix: 'auf', sep: true, en: 'to charge (a battery); to load up', perfekt: 'hat aufgeladen', ex: 'Ich muss mein Handy aufladen.', exEn: 'I need to charge my phone.', gap: 'Ich muss mein Handy ___laden.' },
      { verb: 'herunterladen', prefix: 'herunter', sep: true, en: 'to download', perfekt: 'hat heruntergeladen', ex: 'Du kannst die App kostenlos herunterladen.', exEn: 'You can download the app for free.', gap: 'Du kannst die App kostenlos ___laden.' },
      { verb: 'hochladen', prefix: 'hoch', sep: true, en: 'to upload', perfekt: 'hat hochgeladen', ex: 'Ich habe die Fotos in die Cloud hochgeladen.', exEn: 'I\'ve uploaded the photos to the cloud.', gap: 'Ich habe die Fotos in die Cloud ___geladen.' },
      { verb: 'abladen', prefix: 'ab', sep: true, en: 'to unload, to dump', perfekt: 'hat abgeladen', ex: 'Hier darf man keinen Müll abladen.', exEn: 'You\'re not allowed to dump rubbish here.', gap: 'Hier darf man keinen Müll ___laden.' },
    ],
  },
  {
    base: 'melden', en: 'to report; sich melden: to get in touch', perfekt: 'hat gemeldet',
    members: [
      { verb: 'anmelden', prefix: 'an', sep: true, en: 'to register, to sign up', perfekt: 'hat angemeldet', ex: 'Ich habe mich für den Deutschkurs angemeldet.', exEn: 'I\'ve signed up for the German course.', gap: 'Ich habe mich für den Deutschkurs ___gemeldet.', alsoOk: ['ab'] },
      { verb: 'abmelden', prefix: 'ab', sep: true, en: 'to deregister; to log out', perfekt: 'hat abgemeldet', ex: 'Vor dem Umzug musst du dich bei der Gemeinde abmelden.', exEn: 'Before moving you have to deregister with the municipality.', gap: 'Vor dem Umzug musst du dich bei der Gemeinde ___melden.', alsoOk: ['an', 'um'] },
      { verb: 'ummelden', prefix: 'um', sep: true, en: 'to change one\'s registration (address, car)', perfekt: 'hat umgemeldet', ex: 'Nach dem Umzug musst du dein Auto ummelden.', exEn: 'After moving you have to re-register your car.', gap: 'Nach dem Umzug musst du dein Auto ___melden.', alsoOk: ['an', 'ab'] },
      { verb: 'krankmelden', prefix: 'krank', sep: true, en: 'sich krankmelden: to call in sick', perfekt: 'hat sich krankgemeldet', ex: 'Ich fühle mich nicht gut und melde mich heute krank.', exEn: 'I don\'t feel well and I\'m calling in sick today.', gap: 'Ich fühle mich nicht gut und melde mich heute ___.', alsoOk: ['ab'] },
      { verb: 'zurückmelden', prefix: 'zurück', sep: true, en: 'sich zurückmelden: to get back to someone', perfekt: 'hat sich zurückgemeldet', ex: 'Ich melde mich morgen bei Ihnen zurück.', exEn: 'I\'ll get back to you tomorrow.', gap: 'Ich melde mich morgen bei Ihnen ___.' },
    ],
  },
  {
    base: 'füllen', en: 'to fill', perfekt: 'hat gefüllt',
    members: [
      { verb: 'ausfüllen', prefix: 'aus', sep: true, en: 'to fill in (a form)', perfekt: 'hat ausgefüllt', ex: 'Bitte füllen Sie das Formular aus.', exEn: 'Please fill in the form.', gap: 'Bitte füllen Sie das Formular ___.' },
      { verb: 'auffüllen', prefix: 'auf', sep: true, en: 'to top up, to restock', perfekt: 'hat aufgefüllt', ex: 'Ich fülle den Kühlschrank wieder auf.', exEn: 'I\'m restocking the fridge.', gap: 'Ich fülle den Kühlschrank wieder ___.' },
      { verb: 'nachfüllen', prefix: 'nach', sep: true, en: 'to refill, to top up', perfekt: 'hat nachgefüllt', ex: 'Kann ich Ihnen Wasser nachfüllen?', exEn: 'Can I top up your water?', gap: 'Kann ich Ihnen Wasser ___füllen?', alsoOk: ['ein'] },
      { verb: 'einfüllen', prefix: 'ein', sep: true, en: 'to pour in, to fill in', perfekt: 'hat eingefüllt', ex: 'Zuerst das Wasser in den Topf einfüllen.', exEn: 'First pour the water into the pot.', gap: 'Zuerst das Wasser in den Topf ___füllen.' },
      { verb: 'erfüllen', prefix: 'er', sep: false, en: 'to fulfil; to meet (requirements)', perfekt: 'hat erfüllt', ex: 'Er hat sich einen Traum erfüllt.', exEn: 'He made a dream come true.', gap: 'Er hat sich einen Traum ___füllt.' },
      { verb: 'abfüllen', prefix: 'ab', sep: true, en: 'to bottle, to fill (into containers)', perfekt: 'hat abgefüllt', ex: 'Hier wird das Mineralwasser abgefüllt.', exEn: 'This is where the mineral water is bottled.', gap: 'Hier wird das Mineralwasser ___gefüllt.' },
    ],
  },
  {
    base: 'weisen', en: 'to point, to show', perfekt: 'hat gewiesen',
    members: [
      { verb: 'hinweisen', prefix: 'hin', sep: true, en: 'to point out (auf + Akk)', perfekt: 'hat hingewiesen', ex: 'Ich möchte darauf hinweisen, dass morgen kein Unterricht ist.', exEn: 'I\'d like to point out that there\'s no class tomorrow.', gap: 'Ich möchte darauf ___weisen, dass morgen kein Unterricht ist.' },
      { verb: 'überweisen', prefix: 'über', sep: false, en: 'to transfer (money); to refer (a patient)', perfekt: 'hat überwiesen', ex: 'Ich überweise dir das Geld morgen.', exEn: 'I\'ll transfer the money to you tomorrow.', gap: 'Ich ___weise dir das Geld morgen.' },
      { verb: 'beweisen', prefix: 'be', sep: false, en: 'to prove', perfekt: 'hat bewiesen', ex: 'Kannst du das beweisen?', exEn: 'Can you prove that?', gap: 'Kannst du das ___weisen?', alsoOk: ['nach'] },
      { verb: 'nachweisen', prefix: 'nach', sep: true, en: 'to prove, to provide evidence of', perfekt: 'hat nachgewiesen', ex: 'Sie müssen Ihre Deutschkenntnisse nachweisen.', exEn: 'You have to provide proof of your German skills.', gap: 'Sie müssen Ihre Deutschkenntnisse ___weisen.', alsoOk: ['be'] },
      { verb: 'ausweisen', prefix: 'aus', sep: true, en: 'sich ausweisen: to show ID; to expel', perfekt: 'hat ausgewiesen', ex: 'Können Sie sich ausweisen?', exEn: 'Can you show some ID?', gap: 'Können Sie sich ___weisen?' },
      { verb: 'anweisen', prefix: 'an', sep: true, en: 'to instruct', perfekt: 'hat angewiesen', ex: 'Der Chef hat mich angewiesen, die Kunden anzurufen.', exEn: 'The boss instructed me to call the customers.', gap: 'Der Chef hat mich ___gewiesen, die Kunden anzurufen.' },
      { verb: 'zurückweisen', prefix: 'zurück', sep: true, en: 'to reject, to deny', perfekt: 'hat zurückgewiesen', ex: 'Die Firma weist alle Vorwürfe zurück.', exEn: 'The company rejects all the accusations.', gap: 'Die Firma weist alle Vorwürfe ___.' },
    ],
  },
  {
    base: 'brechen', en: 'to break', perfekt: 'hat gebrochen',
    members: [
      { verb: 'abbrechen', prefix: 'ab', sep: true, en: 'to break off, to abandon (studies, a trip)', perfekt: 'hat abgebrochen', ex: 'Sie hat ihr Studium abgebrochen.', exEn: 'She dropped out of university.', gap: 'Sie hat ihr Studium ___gebrochen.' },
      { verb: 'aufbrechen', prefix: 'auf', sep: true, en: 'to set off; to break open', perfekt: 'ist aufgebrochen', ex: 'Wir brechen morgen früh auf.', exEn: 'We\'re setting off early tomorrow.', gap: 'Wir brechen morgen früh ___.' },
      { verb: 'ausbrechen', prefix: 'aus', sep: true, en: 'to break out', perfekt: 'ist ausgebrochen', ex: 'Im Hotel ist ein Feuer ausgebrochen.', exEn: 'A fire broke out in the hotel.', gap: 'Im Hotel ist ein Feuer ___gebrochen.' },
      { verb: 'einbrechen', prefix: 'ein', sep: true, en: 'to break in, to burgle', perfekt: 'ist eingebrochen', ex: 'Heute Nacht sind Diebe bei unseren Nachbarn eingebrochen.', exEn: 'Last night burglars broke into our neighbours\' house.', gap: 'Heute Nacht sind Diebe bei unseren Nachbarn ___gebrochen.' },
      { verb: 'unterbrechen', prefix: 'unter', sep: false, en: 'to interrupt', perfekt: 'hat unterbrochen', ex: 'Bitte unterbrich mich nicht!', exEn: 'Please don\'t interrupt me!', gap: 'Bitte ___brich mich nicht!' },
      { verb: 'zerbrechen', prefix: 'zer', sep: false, en: 'to break (into pieces), to shatter', perfekt: 'ist zerbrochen', ex: 'Die Vase ist zerbrochen.', exEn: 'The vase broke.', gap: 'Die Vase ist ___brochen.' },
      { verb: 'zusammenbrechen', prefix: 'zusammen', sep: true, en: 'to collapse', perfekt: 'ist zusammengebrochen', ex: 'Nach dem Marathon ist er zusammengebrochen.', exEn: 'After the marathon he collapsed.', gap: 'Nach dem Marathon ist er ___gebrochen.' },
    ],
  },
  {
    base: 'treten', en: 'to step; to kick', perfekt: 'ist getreten',
    members: [
      { verb: 'auftreten', prefix: 'auf', sep: true, en: 'to perform; to occur', perfekt: 'ist aufgetreten', ex: 'Die Band tritt heute Abend im Park auf.', exEn: 'The band is playing in the park tonight.', gap: 'Die Band tritt heute Abend im Park ___.' },
      { verb: 'austreten', prefix: 'aus', sep: true, en: 'to leave (a club, church)', perfekt: 'ist ausgetreten', ex: 'Er ist aus der Kirche ausgetreten.', exEn: 'He left the church.', gap: 'Er ist aus der Kirche ___getreten.' },
      { verb: 'eintreten', prefix: 'ein', sep: true, en: 'to enter, to come in; to join', perfekt: 'ist eingetreten', ex: 'Bitte treten Sie ein!', exEn: 'Please come in!', gap: 'Bitte treten Sie ___!' },
      { verb: 'betreten', prefix: 'be', sep: false, en: 'to enter, to step onto', perfekt: 'hat betreten', ex: 'Bitte betreten Sie den Raum nur mit Schutzkleidung.', exEn: 'Please only enter the room wearing protective clothing.', gap: 'Bitte ___treten Sie den Raum nur mit Schutzkleidung.' },
      { verb: 'vertreten', prefix: 'ver', sep: false, en: 'to stand in for; to represent', perfekt: 'hat vertreten', ex: 'Wer vertritt dich, wenn du in den Ferien bist?', exEn: 'Who covers for you when you\'re on holiday?', gap: 'Wer ___tritt dich, wenn du in den Ferien bist?' },
      { verb: 'zurücktreten', prefix: 'zurück', sep: true, en: 'to resign; to step back', perfekt: 'ist zurückgetreten', ex: 'Der Minister ist gestern zurückgetreten.', exEn: 'The minister resigned yesterday.', gap: 'Der Minister ist gestern ___getreten.', alsoOk: ['aus'] },
      { verb: 'antreten', prefix: 'an', sep: true, en: 'to start (a job, a journey); to compete', perfekt: 'hat angetreten', ex: 'Sie tritt im Oktober ihre neue Stelle an.', exEn: 'She starts her new job in October.', gap: 'Sie tritt im Oktober ihre neue Stelle ___.' },
    ],
  },
  {
    base: 'bauen', en: 'to build', perfekt: 'hat gebaut',
    members: [
      { verb: 'abbauen', prefix: 'ab', sep: true, en: 'to take down, to dismantle; to reduce', perfekt: 'hat abgebaut', ex: 'Nach dem Festival bauen sie die Bühne ab.', exEn: 'After the festival they take the stage down.', gap: 'Nach dem Festival bauen sie die Bühne ___.', alsoOk: ['auf', 'um'] },
      { verb: 'aufbauen', prefix: 'auf', sep: true, en: 'to set up, to put up; to build up', perfekt: 'hat aufgebaut', ex: 'Kannst du mir helfen, das Zelt aufzubauen?', exEn: 'Can you help me put up the tent?', gap: 'Kannst du mir helfen, das Zelt ___zubauen?', alsoOk: ['ab'] },
      { verb: 'ausbauen', prefix: 'aus', sep: true, en: 'to expand, to extend; to remove', perfekt: 'hat ausgebaut', ex: 'Die Stadt baut das Velonetz aus.', exEn: 'The city is expanding its cycle network.', gap: 'Die Stadt baut das Velonetz ___.' },
      { verb: 'einbauen', prefix: 'ein', sep: true, en: 'to install, to fit', perfekt: 'hat eingebaut', ex: 'Wir lassen eine neue Küche einbauen.', exEn: 'We\'re having a new kitchen fitted.', gap: 'Wir lassen eine neue Küche ___bauen.' },
      { verb: 'umbauen', prefix: 'um', sep: true, en: 'to renovate, to convert', perfekt: 'hat umgebaut', ex: 'Die alte Fabrik wurde zu Wohnungen umgebaut.', exEn: 'The old factory was converted into flats.', gap: 'Die alte Fabrik wurde zu Wohnungen ___gebaut.' },
      { verb: 'anbauen', prefix: 'an', sep: true, en: 'to grow (crops); to build an extension', perfekt: 'hat angebaut', ex: 'Im Wallis baut man Wein an.', exEn: 'In Valais they grow wine.', gap: 'Im Wallis baut man Wein ___.' },
    ],
  },
  {
    base: 'arbeiten', en: 'to work', perfekt: 'hat gearbeitet',
    members: [
      { verb: 'bearbeiten', prefix: 'be', sep: false, en: 'to deal with, to process; to edit', perfekt: 'hat bearbeitet', ex: 'Wir bearbeiten Ihren Antrag so schnell wie möglich.', exEn: 'We\'ll process your application as quickly as possible.', gap: 'Wir ___arbeiten Ihren Antrag so schnell wie möglich.' },
      { verb: 'mitarbeiten', prefix: 'mit', sep: true, en: 'to collaborate; to participate (in class)', perfekt: 'hat mitgearbeitet', ex: 'Er arbeitet im Unterricht gut mit.', exEn: 'He participates well in class.', gap: 'Er arbeitet im Unterricht gut ___.' },
      { verb: 'zusammenarbeiten', prefix: 'zusammen', sep: true, en: 'to work together', perfekt: 'hat zusammengearbeitet', ex: 'Wir arbeiten seit Jahren eng zusammen.', exEn: 'We\'ve been working closely together for years.', gap: 'Wir arbeiten seit Jahren eng ___.' },
      { verb: 'einarbeiten', prefix: 'ein', sep: true, en: 'to train (someone) in; sich einarbeiten: to get familiar with', perfekt: 'hat eingearbeitet', ex: 'Am Anfang arbeite ich mich in das neue Programm ein.', exEn: 'At first I\'m getting to grips with the new software.', gap: 'Am Anfang arbeite ich mich in das neue Programm ___.' },
      { verb: 'überarbeiten', prefix: 'über', sep: false, en: 'to revise, to rework; sich überarbeiten: to overwork', perfekt: 'hat überarbeitet', ex: 'Du solltest den Text noch einmal überarbeiten.', exEn: 'You should revise the text once more.', gap: 'Du solltest den Text noch einmal ___arbeiten.', alsoOk: ['be'] },
      { verb: 'verarbeiten', prefix: 'ver', sep: false, en: 'to process; to come to terms with', perfekt: 'hat verarbeitet', ex: 'Ich muss diese Nachricht erst verarbeiten.', exEn: 'I need to process this news first.', gap: 'Ich muss diese Nachricht erst ___arbeiten.', alsoOk: ['be'] },
      { verb: 'ausarbeiten', prefix: 'aus', sep: true, en: 'to work out, to draw up (a plan)', perfekt: 'hat ausgearbeitet', ex: 'Wir arbeiten einen Plan aus.', exEn: 'We\'re drawing up a plan.', gap: 'Wir arbeiten einen Plan ___.' },
    ],
  },
  {
    base: 'lesen', en: 'to read', perfekt: 'hat gelesen',
    members: [
      { verb: 'vorlesen', prefix: 'vor', sep: true, en: 'to read aloud', perfekt: 'hat vorgelesen', ex: 'Ich lese meiner Tochter jeden Abend eine Geschichte vor.', exEn: 'I read my daughter a story every evening.', gap: 'Ich lese meiner Tochter jeden Abend eine Geschichte ___.' },
      { verb: 'nachlesen', prefix: 'nach', sep: true, en: 'to look up, to read up on', perfekt: 'hat nachgelesen', ex: 'Die Regeln kannst du im Internet nachlesen.', exEn: 'You can look up the rules online.', gap: 'Die Regeln kannst du im Internet ___lesen.', alsoOk: ['durch'] },
      { verb: 'ablesen', prefix: 'ab', sep: true, en: 'to read (a meter); to read off', perfekt: 'hat abgelesen', ex: 'Der Techniker liest den Stromzähler ab.', exEn: 'The technician reads the electricity meter.', gap: 'Der Techniker liest den Stromzähler ___.' },
      { verb: 'durchlesen', prefix: 'durch', sep: true, en: 'to read through', perfekt: 'hat durchgelesen', ex: 'Lies den Vertrag genau durch, bevor du unterschreibst.', exEn: 'Read the contract carefully before you sign.', gap: 'Lies den Vertrag genau ___, bevor du unterschreibst.' },
      { verb: 'verlesen', prefix: 'ver', sep: false, en: 'sich verlesen: to misread', perfekt: 'hat sich verlesen', ex: 'Entschuldigung, ich habe mich verlesen.', exEn: 'Sorry, I misread that.', gap: 'Entschuldigung, ich habe mich ___lesen.' },
      { verb: 'überlesen', prefix: 'über', sep: false, en: 'to overlook (while reading)', perfekt: 'hat überlesen', ex: 'Diesen Satz habe ich wohl überlesen.', exEn: 'I must have missed that sentence.', gap: 'Diesen Satz habe ich wohl ___lesen.', alsoOk: ['ver'] },
      { verb: 'auslesen', prefix: 'aus', sep: true, en: 'to finish reading', perfekt: 'hat ausgelesen', ex: 'Hast du das Buch schon ausgelesen?', exEn: 'Have you finished the book yet?', gap: 'Hast du das Buch schon ___gelesen?', alsoOk: ['durch', 'vor'] },
    ],
  },
  {
    base: 'sagen', en: 'to say', perfekt: 'hat gesagt',
    members: [
      { verb: 'absagen', prefix: 'ab', sep: true, en: 'to cancel; to decline', perfekt: 'hat abgesagt', ex: 'Ich muss den Termin leider absagen.', exEn: 'Unfortunately I have to cancel the appointment.', gap: 'Ich muss den Termin leider ___sagen.', alsoOk: ['zu'] },
      { verb: 'zusagen', prefix: 'zu', sep: true, en: 'to accept (an invitation), to confirm', perfekt: 'hat zugesagt', ex: 'Sie hat für die Party zugesagt.', exEn: 'She said yes to the party.', gap: 'Sie hat für die Party ___gesagt.', alsoOk: ['ab'] },
      { verb: 'ansagen', prefix: 'an', sep: true, en: 'to announce; to forecast', perfekt: 'hat angesagt', ex: 'Im Zug wird die nächste Haltestelle angesagt.', exEn: 'On the train the next stop is announced.', gap: 'Im Zug wird die nächste Haltestelle ___gesagt.' },
      { verb: 'aussagen', prefix: 'aus', sep: true, en: 'to testify; to state', perfekt: 'hat ausgesagt', ex: 'Die Zeugin hat vor Gericht ausgesagt.', exEn: 'The witness testified in court.', gap: 'Die Zeugin hat vor Gericht ___gesagt.' },
      { verb: 'versagen', prefix: 'ver', sep: false, en: 'to fail', perfekt: 'hat versagt', ex: 'Vor Aufregung hat seine Stimme versagt.', exEn: 'His voice failed him from nerves.', gap: 'Vor Aufregung hat seine Stimme ___sagt.' },
      { verb: 'vorhersagen', prefix: 'vorher', sep: true, en: 'to forecast, to predict', perfekt: 'hat vorhergesagt', ex: 'Für morgen ist Regen vorhergesagt.', exEn: 'Rain is forecast for tomorrow.', gap: 'Für morgen ist Regen ___gesagt.', alsoOk: ['an'] },
      { verb: 'nachsagen', prefix: 'nach', sep: true, en: 'to say (of someone), to claim', perfekt: 'hat nachgesagt', ex: 'Man sagt ihm nach, dass er nie pünktlich ist.', exEn: 'People say of him that he\'s never on time.', gap: 'Man sagt ihm ___, dass er nie pünktlich ist.' },
      { verb: 'untersagen', prefix: 'unter', sep: false, en: 'to prohibit', perfekt: 'hat untersagt', ex: 'Rauchen ist hier untersagt.', exEn: 'Smoking is prohibited here.', gap: 'Rauchen ist hier ___sagt.' },
    ],
  },
  {
    base: 'stimmen', en: 'to be right; to vote', perfekt: 'hat gestimmt',
    members: [
      { verb: 'abstimmen', prefix: 'ab', sep: true, en: 'to vote (über + Akk); to coordinate', perfekt: 'hat abgestimmt', ex: 'Am Sonntag stimmen wir über die Initiative ab.', exEn: 'On Sunday we vote on the initiative.', gap: 'Am Sonntag stimmen wir über die Initiative ___.' },
      { verb: 'bestimmen', prefix: 'be', sep: false, en: 'to decide, to determine', perfekt: 'hat bestimmt', ex: 'Wer bestimmt hier, was wir machen?', exEn: 'Who decides what we do here?', gap: 'Wer ___stimmt hier, was wir machen?' },
      { verb: 'zustimmen', prefix: 'zu', sep: true, en: 'to agree (with) (Dat)', perfekt: 'hat zugestimmt', ex: 'Da stimme ich dir völlig zu.', exEn: 'I completely agree with you there.', gap: 'Da stimme ich dir völlig ___.' },
      { verb: 'übereinstimmen', prefix: 'überein', sep: true, en: 'to agree, to match', perfekt: 'hat übereingestimmt', ex: 'Die Angaben stimmen nicht überein.', exEn: 'The details don\'t match.', gap: 'Die Angaben stimmen nicht ___.' },
      { verb: 'umstimmen', prefix: 'um', sep: true, en: 'to change someone\'s mind', perfekt: 'hat umgestimmt', ex: 'Ich konnte sie nicht umstimmen.', exEn: 'I couldn\'t change her mind.', gap: 'Ich konnte sie nicht ___stimmen.' },
      { verb: 'einstimmen', prefix: 'ein', sep: true, en: 'to join in (singing); to get in the mood', perfekt: 'hat eingestimmt', ex: 'Alle stimmten in das Lied ein.', exEn: 'Everyone joined in the song.', gap: 'Alle stimmten in das Lied ___.' },
    ],
  },
  {
    base: 'hängen', en: 'to hang', perfekt: 'hat gehangen',
    members: [
      { verb: 'abhängen', prefix: 'ab', sep: true, en: 'abhängen von: to depend on; to hang out (colloquial)', perfekt: 'hat abgehangen', ex: 'Das hängt vom Wetter ab.', exEn: 'That depends on the weather.', gap: 'Das hängt vom Wetter ___.' },
      { verb: 'aufhängen', prefix: 'auf', sep: true, en: 'to hang up (washing, a picture)', perfekt: 'hat aufgehängt', ex: 'Häng bitte die Wäsche auf.', exEn: 'Please hang up the washing.', gap: 'Häng bitte die Wäsche ___.', alsoOk: ['ab'] },
      { verb: 'anhängen', prefix: 'an', sep: true, en: 'to attach', perfekt: 'hat angehängt', ex: 'Ich habe die Datei an die E-Mail angehängt.', exEn: 'I\'ve attached the file to the e-mail.', gap: 'Ich habe die Datei an die E-Mail ___gehängt.' },
      { verb: 'zusammenhängen', prefix: 'zusammen', sep: true, en: 'to be connected', perfekt: 'hat zusammengehangen', ex: 'Die beiden Probleme hängen eng zusammen.', exEn: 'The two problems are closely connected.', gap: 'Die beiden Probleme hängen eng ___.' },
      { verb: 'aushängen', prefix: 'aus', sep: true, en: 'to be posted up (a notice); to put up', perfekt: 'hat ausgehangen', ex: 'Der neue Plan hängt am Schwarzen Brett aus.', exEn: 'The new schedule is up on the noticeboard.', gap: 'Der neue Plan hängt am Schwarzen Brett ___.' },
    ],
  },
  {
    base: 'richten', en: 'to direct, to aim; sich richten nach: to go by', perfekt: 'hat gerichtet',
    members: [
      { verb: 'ausrichten', prefix: 'aus', sep: true, en: 'to pass on (a message); to organise', perfekt: 'hat ausgerichtet', ex: 'Kannst du ihm Grüße ausrichten?', exEn: 'Can you give him my regards?', gap: 'Kannst du ihm Grüße ___richten?' },
      { verb: 'einrichten', prefix: 'ein', sep: true, en: 'to furnish; to set up', perfekt: 'hat eingerichtet', ex: 'Wir haben die Wohnung neu eingerichtet.', exEn: 'We\'ve refurnished the flat.', gap: 'Wir haben die Wohnung neu ___gerichtet.' },
      { verb: 'berichten', prefix: 'be', sep: false, en: 'to report', perfekt: 'hat berichtet', ex: 'Die Zeitung berichtet über den Unfall.', exEn: 'The newspaper is reporting on the accident.', gap: 'Die Zeitung ___richtet über den Unfall.' },
      { verb: 'unterrichten', prefix: 'unter', sep: false, en: 'to teach', perfekt: 'hat unterrichtet', ex: 'Sie unterrichtet Deutsch an einer Schule.', exEn: 'She teaches German at a school.', gap: 'Sie ___richtet Deutsch an einer Schule.' },
      { verb: 'errichten', prefix: 'er', sep: false, en: 'to erect, to build', perfekt: 'hat errichtet', ex: 'Hier wird ein neues Stadion errichtet.', exEn: 'A new stadium is being built here.', gap: 'Hier wird ein neues Stadion ___richtet.' },
    ],
  },
  {
    base: 'teilen', en: 'to share, to divide', perfekt: 'hat geteilt',
    members: [
      { verb: 'aufteilen', prefix: 'auf', sep: true, en: 'to split, to divide up', perfekt: 'hat aufgeteilt', ex: 'Wir teilen die Rechnung auf.', exEn: 'We\'re splitting the bill.', gap: 'Wir teilen die Rechnung ___.' },
      { verb: 'einteilen', prefix: 'ein', sep: true, en: 'to divide (into); to plan (one\'s time)', perfekt: 'hat eingeteilt', ex: 'Du musst dir die Zeit besser einteilen.', exEn: 'You need to plan your time better.', gap: 'Du musst dir die Zeit besser ___teilen.' },
      { verb: 'mitteilen', prefix: 'mit', sep: true, en: 'to inform, to let know', perfekt: 'hat mitgeteilt', ex: 'Bitte teilen Sie uns Ihre neue Adresse mit.', exEn: 'Please let us know your new address.', gap: 'Bitte teilen Sie uns Ihre neue Adresse ___.' },
      { verb: 'verteilen', prefix: 'ver', sep: false, en: 'to hand out, to distribute', perfekt: 'hat verteilt', ex: 'Die Lehrerin verteilt die Prüfungen.', exEn: 'The teacher hands out the exams.', gap: 'Die Lehrerin ___teilt die Prüfungen.' },
      { verb: 'erteilen', prefix: 'er', sep: false, en: 'to give, to grant (permission, lessons)', perfekt: 'hat erteilt', ex: 'Die Behörde hat die Erlaubnis erteilt.', exEn: 'The authority granted permission.', gap: 'Die Behörde hat die Erlaubnis ___teilt.' },
      { verb: 'zuteilen', prefix: 'zu', sep: true, en: 'to allocate, to assign', perfekt: 'hat zugeteilt', ex: 'Jedem Kind wird ein Platz zugeteilt.', exEn: 'Each child is assigned a place.', gap: 'Jedem Kind wird ein Platz ___geteilt.' },
    ],
  },
  {
    base: 'werfen', en: 'to throw', perfekt: 'hat geworfen',
    members: [
      { verb: 'einwerfen', prefix: 'ein', sep: true, en: 'to post (a letter); to insert (a coin)', perfekt: 'hat eingeworfen', ex: 'Kannst du diesen Brief für mich einwerfen?', exEn: 'Can you post this letter for me?', gap: 'Kannst du diesen Brief für mich ___werfen?', alsoOk: ['weg'] },
      { verb: 'wegwerfen', prefix: 'weg', sep: true, en: 'to throw away', perfekt: 'hat weggeworfen', ex: 'Wirf das alte Brot nicht weg!', exEn: 'Don\'t throw the old bread away!', gap: 'Wirf das alte Brot nicht ___!' },
      { verb: 'vorwerfen', prefix: 'vor', sep: true, en: 'to accuse, to reproach (someone for something)', perfekt: 'hat vorgeworfen', ex: 'Sie wirft mir vor, dass ich nie zuhöre.', exEn: 'She accuses me of never listening.', gap: 'Sie wirft mir ___, dass ich nie zuhöre.' },
      { verb: 'umwerfen', prefix: 'um', sep: true, en: 'to knock over; to bowl over', perfekt: 'hat umgeworfen', ex: 'Pass auf, du wirfst gleich die Tasse um!', exEn: 'Careful, you\'re about to knock the cup over!', gap: 'Pass auf, du wirfst gleich die Tasse ___!' },
      { verb: 'rauswerfen', prefix: 'raus', sep: true, en: 'to throw out, to kick out', perfekt: 'hat rausgeworfen', ex: 'Der Wirt hat die Betrunkenen rausgeworfen.', exEn: 'The landlord threw the drunks out.', gap: 'Der Wirt hat die Betrunkenen ___geworfen.' },
      { verb: 'verwerfen', prefix: 'ver', sep: false, en: 'to reject, to drop (an idea)', perfekt: 'hat verworfen', ex: 'Wir haben den Plan wieder verworfen.', exEn: 'We dropped the plan again.', gap: 'Wir haben den Plan wieder ___worfen.' },
      { verb: 'abwerfen', prefix: 'ab', sep: true, en: 'to yield (a profit); to throw off', perfekt: 'hat abgeworfen', ex: 'Das Geschäft wirft kaum Gewinn ab.', exEn: 'The shop hardly makes any profit.', gap: 'Das Geschäft wirft kaum Gewinn ___.' },
    ],
  },
  {
    base: 'schneiden', en: 'to cut', perfekt: 'hat geschnitten',
    members: [
      { verb: 'abschneiden', prefix: 'ab', sep: true, en: 'to cut off; to do (well/badly in a test)', perfekt: 'hat abgeschnitten', ex: 'Sie hat bei der Prüfung gut abgeschnitten.', exEn: 'She did well in the exam.', gap: 'Sie hat bei der Prüfung gut ___geschnitten.' },
      { verb: 'aufschneiden', prefix: 'auf', sep: true, en: 'to cut open, to slice', perfekt: 'hat aufgeschnitten', ex: 'Kannst du das Brot aufschneiden?', exEn: 'Can you slice the bread?', gap: 'Kannst du das Brot ___schneiden?', alsoOk: ['durch', 'ab', 'zer'] },
      { verb: 'ausschneiden', prefix: 'aus', sep: true, en: 'to cut out', perfekt: 'hat ausgeschnitten', ex: 'Ich schneide den Artikel aus der Zeitung aus.', exEn: 'I\'m cutting the article out of the newspaper.', gap: 'Ich schneide den Artikel aus der Zeitung ___.' },
      { verb: 'zerschneiden', prefix: 'zer', sep: false, en: 'to cut up (into pieces)', perfekt: 'hat zerschnitten', ex: 'Er hat das Foto in kleine Stücke zerschnitten.', exEn: 'He cut the photo into little pieces.', gap: 'Er hat das Foto in kleine Stücke ___schnitten.' },
      { verb: 'durchschneiden', prefix: 'durch', sep: true, en: 'to cut through', perfekt: 'hat durchgeschnitten', ex: 'Die Bürgermeisterin schneidet das Band durch.', exEn: 'The mayor cuts the ribbon.', gap: 'Die Bürgermeisterin schneidet das Band ___.' },
      { verb: 'überschneiden', prefix: 'über', sep: false, en: 'sich überschneiden: to overlap, to clash', perfekt: 'hat sich überschnitten', ex: 'Die beiden Kurse überschneiden sich.', exEn: 'The two courses clash.', gap: 'Die beiden Kurse ___schneiden sich.' },
    ],
  },
  {
    base: 'packen', en: 'to pack; to grab', perfekt: 'hat gepackt',
    members: [
      { verb: 'auspacken', prefix: 'aus', sep: true, en: 'to unpack; to unwrap', perfekt: 'hat ausgepackt', ex: 'Hast du deinen Koffer schon ausgepackt?', exEn: 'Have you unpacked your suitcase yet?', gap: 'Hast du deinen Koffer schon ___gepackt?', alsoOk: ['ein'] },
      { verb: 'einpacken', prefix: 'ein', sep: true, en: 'to pack; to wrap up', perfekt: 'hat eingepackt', ex: 'Soll ich es als Geschenk einpacken?', exEn: 'Shall I gift-wrap it?', gap: 'Soll ich es als Geschenk ___packen?', alsoOk: ['ver'] },
      { verb: 'verpacken', prefix: 'ver', sep: false, en: 'to package, to wrap', perfekt: 'hat verpackt', ex: 'Die Ware wird sorgfältig verpackt.', exEn: 'The goods are carefully packaged.', gap: 'Die Ware wird sorgfältig ___packt.' },
      { verb: 'anpacken', prefix: 'an', sep: true, en: 'to tackle; mit anpacken: to lend a hand', perfekt: 'hat angepackt', ex: 'Wenn alle mit anpacken, sind wir schnell fertig.', exEn: 'If everyone lends a hand, we\'ll be done quickly.', gap: 'Wenn alle mit ___packen, sind wir schnell fertig.' },
      { verb: 'zusammenpacken', prefix: 'zusammen', sep: true, en: 'to pack up', perfekt: 'hat zusammengepackt', ex: 'Wir packen unsere Sachen zusammen und gehen.', exEn: 'We pack up our things and leave.', gap: 'Wir packen unsere Sachen ___ und gehen.', alsoOk: ['ein'] },
    ],
  },
  {
    base: 'schauen', en: 'to look', perfekt: 'hat geschaut',
    members: [
      { verb: 'anschauen', prefix: 'an', sep: true, en: 'to look at, to watch', perfekt: 'hat angeschaut', ex: 'Schauen wir uns heute Abend einen Film an?', exEn: 'Shall we watch a film tonight?', gap: 'Schauen wir uns heute Abend einen Film ___?' },
      { verb: 'zuschauen', prefix: 'zu', sep: true, en: 'to watch (someone doing something)', perfekt: 'hat zugeschaut', ex: 'Beim Fussball schaue ich lieber zu, als selbst zu spielen.', exEn: 'With football I\'d rather watch than play myself.', gap: 'Beim Fussball schaue ich lieber ___, als selbst zu spielen.' },
      { verb: 'nachschauen', prefix: 'nach', sep: true, en: 'to check, to look up', perfekt: 'hat nachgeschaut', ex: 'Ich schaue schnell nach, ob der Zug pünktlich ist.', exEn: 'I\'ll quickly check whether the train is on time.', gap: 'Ich schaue schnell ___, ob der Zug pünktlich ist.' },
      { verb: 'umschauen', prefix: 'um', sep: true, en: 'sich umschauen: to look around', perfekt: 'hat sich umgeschaut', ex: 'Ich schaue mich nur ein bisschen um.', exEn: 'I\'m just having a look around.', gap: 'Ich schaue mich nur ein bisschen ___.' },
      { verb: 'vorbeischauen', prefix: 'vorbei', sep: true, en: 'to drop by', perfekt: 'hat vorbeigeschaut', ex: 'Schau doch am Wochenende mal bei uns vorbei!', exEn: 'Why don\'t you drop by at the weekend!', gap: 'Schau doch am Wochenende mal bei uns ___!' },
      { verb: 'durchschauen', prefix: 'durch', sep: false, en: 'to see through (someone, a trick)', perfekt: 'hat durchschaut', ex: 'Ich habe deinen Trick durchschaut.', exEn: 'I\'ve seen through your trick.', gap: 'Ich habe deinen Trick ___schaut.' },
    ],
  },
  {
    base: 'fassen', en: 'to grasp, to hold', perfekt: 'hat gefasst',
    members: [
      { verb: 'anfassen', prefix: 'an', sep: true, en: 'to touch', perfekt: 'hat angefasst', ex: 'Bitte nichts anfassen!', exEn: 'Please don\'t touch anything!', gap: 'Bitte nichts ___fassen!' },
      { verb: 'zusammenfassen', prefix: 'zusammen', sep: true, en: 'to summarise', perfekt: 'hat zusammengefasst', ex: 'Kannst du den Text kurz zusammenfassen?', exEn: 'Can you summarise the text briefly?', gap: 'Kannst du den Text kurz ___fassen?' },
      { verb: 'erfassen', prefix: 'er', sep: false, en: 'to record (data); to grasp', perfekt: 'hat erfasst', ex: 'Alle Daten werden elektronisch erfasst.', exEn: 'All data is recorded electronically.', gap: 'Alle Daten werden elektronisch ___fasst.' },
      { verb: 'verfassen', prefix: 'ver', sep: false, en: 'to write, to compose (a text)', perfekt: 'hat verfasst', ex: 'Sie hat einen Brief an die Gemeinde verfasst.', exEn: 'She wrote a letter to the municipality.', gap: 'Sie hat einen Brief an die Gemeinde ___fasst.' },
      { verb: 'auffassen', prefix: 'auf', sep: true, en: 'to take, to interpret', perfekt: 'hat aufgefasst', ex: 'Fass das bitte nicht falsch auf.', exEn: 'Please don\'t take it the wrong way.', gap: 'Fass das bitte nicht falsch ___.' },
      { verb: 'umfassen', prefix: 'um', sep: false, en: 'to comprise, to include', perfekt: 'hat umfasst', ex: 'Der Kurs umfasst zwanzig Lektionen.', exEn: 'The course comprises twenty lessons.', gap: 'Der Kurs ___fasst zwanzig Lektionen.' },
    ],
  },
]

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9äöüß]+/g, '-')

/** Card id for a family verb: the word list's own entry if it exists, otherwise a family-only word. */
export function familyWordId(m: FamilyMember, byLemma: Map<string, Word>): string {
  return byLemma.get(m.verb)?.id ?? `fam-${slug(m.verb)}`
}

/** Word entries for family verbs that the word list doesn't contain, so they can be reviewed like any card. */
export function familyOnlyWords(existing: Word[]): Word[] {
  const verbs = new Set(existing.filter((w) => w.pos === 'verb').map((w) => w.de))
  const out: Word[] = []
  for (const f of FAMILIES) {
    for (const m of f.members) {
      if (verbs.has(m.verb)) continue
      const [aux, ...pp] = m.perfekt.split(' ')
      out.push({
        id: `fam-${slug(m.verb)}`, de: m.verb, pos: 'verb', en: m.en, senses: [m.en],
        level: 'B1', source: 'family', lists: [], tatoeba: 0, order: 100000,
        verb: { pp: pp.join(' '), aux, separable: m.sep },
        examples: [{ de: m.ex, en: m.exEn, src: 'family' }],
      })
    }
  }
  return out
}
