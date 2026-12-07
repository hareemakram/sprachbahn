/* Extra vocabulary, grammar sections, gap-fills, reading texts and writing tasks for stations 1–22.
   Merged into each station in core.js. */
const MORE = {};
MORE[1] = {
v:`Entschuldigung|excuse me, sorry
Wie geht's?|how are you?
sehr gut|very good
nicht so gut|not so good
schlecht|bad
auch|also, too
und|and
Freut mich!|nice to meet you!
bis bald|see you soon
bis später|see you later
Herzlich willkommen!|welcome!
mein Name ist|my name is
das Alphabet|alphabet
super|great
toll|great, fantastic
prima|great
müde|tired
Grüß Gott!|hello (southern Germany, Austria)
Servus!|hi / bye (Bavaria, Austria)
Moin!|hi (northern Germany)
viele Grüße|best wishes
die Freundin|friend (female), girlfriend`,
r:`Ein Steckbrief
Hallo! Ich heiße Mia Wagner. Ich bin 24 Jahre alt und komme aus Graz in Österreich. Jetzt wohne ich in Hamburg. Ich bin Studentin. Meine Hobbys sind Musik und Kochen. Tschüss!
Q: Wie ist Mias Nachname?|Wagner|Mia|Graz
Q: Woher kommt Mia?|Aus Österreich|Aus Hamburg|Aus der Schweiz
Q: Was macht Mia?|Sie ist Studentin|Sie ist Lehrerin|Sie ist Köchin`,
w:`Write a short message to introduce yourself to your new German class.
min: 20
- A greeting: hallo/hi/guten/liebe
- Your name: heiße/name ist/ich bin
- Where you're from: komme aus
- Where you live: wohne
- A goodbye: tschüss/grüße/bis bald/bis morgen
model: Hallo! Ich heiße Sara. Ich komme aus Pakistan und wohne jetzt in Berlin. Ich lerne Deutsch. Bis morgen! Viele Grüße, Sara`};

MORE[2] = {
v:`die Türkei|Turkey
Italien|Italy
Spanien|Spain
Frankreich|France
Polen|Poland
Großbritannien|Great Britain
die USA|the USA
Indien|India
Pakistan|Pakistan
China|China
Französisch|French
Spanisch|Spanish
Türkisch|Turkish
Arabisch|Arabic
Urdu|Urdu
ein bisschen|a little
die Hauptstadt|capital city
Europa|Europe
Asien|Asia
Afrika|Africa
die Muttersprache|native language
verstehen|to understand
schreiben|to write
jetzt|now`,
r:`Der Deutschkurs
Im Deutschkurs sind zwölf Personen. Ahmed kommt aus Ägypten und spricht Arabisch und Englisch. Lucía kommt aus Spanien. Sie spricht Spanisch und ein bisschen Französisch. Kenji kommt aus Japan und wohnt seit Mai in München. Alle lernen Deutsch, denn sie möchten in Deutschland arbeiten.
Q: Wie viele Personen sind im Kurs?|Zwölf|Zehn|Zwanzig
Q: Welche Sprachen spricht Ahmed?|Arabisch und Englisch|Spanisch und Französisch|Japanisch
Q: Warum lernen alle Deutsch?|Sie möchten in Deutschland arbeiten|Sie machen Urlaub|Sie wohnen in Japan`,
w:`Write to a new classmate: ask where they come from and which languages they speak, and tell them about yourself.
min: 25
- Ask where they're from: woher
- Ask about languages: sprichst/sprachen
- Say where you're from: komme aus
- Say which languages you speak: spreche
model: Hallo Ahmed! Woher kommst du? Welche Sprachen sprichst du? Ich komme aus Indien und wohne in Köln. Ich spreche Hindi, Englisch und ein bisschen Deutsch. Bis bald!`};

MORE[3] = {
v:`elf|eleven
dreizehn|thirteen
vierzehn|fourteen
fünfzehn|fifteen
sechzehn|sixteen
siebzehn|seventeen
achtzehn|eighteen
neunzehn|nineteen
dreißig|thirty
vierzig|forty
fünfzig|fifty
sechzig|sixty
siebzig|seventy
achtzig|eighty
neunzig|ninety
tausend|thousand
der Dienstag|Tuesday
der Mittwoch|Wednesday
der Donnerstag|Thursday
der Samstag|Saturday
die Woche|week
gestern|yesterday
übermorgen|the day after tomorrow
halb|half
das Viertel|quarter
die Zeit|time
das Jahr|year`,
r:`Öffnungszeiten
Bäckerei Sonnenschein. Montag bis Freitag: 6:30 bis 18:00 Uhr. Samstag: 7:00 bis 13:00 Uhr. Sonntag: geschlossen. Telefon: 040 / 23 45 67.
Q: Wann öffnet die Bäckerei am Montag?|Um halb sieben|Um sieben|Um sechs
Q: Ist die Bäckerei am Sonntag offen?|Nein|Ja, bis 13 Uhr|Ja, den ganzen Tag
Q: Wann schließt sie am Samstag?|Um 13 Uhr|Um 18 Uhr|Um 7 Uhr`,
w:`Write a message to a friend: suggest a day, a time and a place to meet for coffee.
min: 15
- A day: montag/dienstag/mittwoch/donnerstag/freitag/samstag/sonntag/morgen
- A time: uhr
- A place: café/im /in der/bei
- A question: hast du zeit/kannst du/geht das/passt
model: Hallo Lena! Hast du am Freitag Zeit? Wir können um drei Uhr im Café Linde Kaffee trinken. Geht das? Liebe Grüße`};

MORE[4] = {
v:`der Großvater|grandfather
die Großmutter|grandmother
die Großeltern|grandparents
der Onkel|uncle
die Tante|aunt
der Cousin|cousin (male)
die Cousine|cousin (female)
der Enkel|grandson
die Enkelin|granddaughter
der Ehemann|husband
die Ehefrau|wife
geschieden|divorced
der Partner|partner
das Baby|baby
der Junge|boy
das Mädchen|girl
die Leute|people
unser|our
wer|who
heiraten|to marry
lieben|to love
das Foto|photo`,
r:`Meine Familie
Ich heiße Jonas und bin 30 Jahre alt. Ich bin verheiratet. Meine Frau heißt Lea. Wir haben zwei Kinder: Paul ist fünf und Emma ist zwei. Meine Eltern wohnen in Köln, nicht weit von uns. Meine Schwester lebt in Berlin. Sie ist ledig und arbeitet als Ärztin.
Q: Wie viele Kinder hat Jonas?|Zwei|Eins|Drei
Q: Wo wohnen seine Eltern?|In Köln|In Berlin|Bei Jonas
Q: Was stimmt über die Schwester?|Sie ist Ärztin|Sie ist verheiratet|Sie wohnt in Köln`,
w:`Describe your family in a short text: who is in your family, their names and ages, and where they live.
min: 30
- Family members: mutter/vater/bruder/schwester/eltern/kind/sohn/tochter/oma/opa
- Names: heißt/heißen
- Ages: jahre alt
- Where they live: wohn/leb
model: Meine Familie ist klein. Mein Vater heißt Imran und meine Mutter heißt Sana. Ich habe einen Bruder, er ist 17 Jahre alt. Meine Eltern wohnen in Karachi. Mein Bruder und ich leben jetzt in Hamburg.`};

MORE[5] = {
gx:`## nicht or kein?
Use **kein** for nouns that would have **ein** or no article. Use **nicht** for everything else: verbs, adjectives, and nouns with der/die/das or mein.
* Ich habe kein Auto. = I don't have a car.
* Ich trinke keinen Kaffee. = I don't drink coffee.
* Das ist nicht mein Kaffee. = That isn't my coffee.
* Die Suppe ist nicht heiß. = The soup isn't hot.`,
cx:`Ich habe ___ Hunger.|keinen|nicht,kein
Das Essen ist ___ scharf.|nicht|kein,keine
Ich esse ___ Fisch.|keinen|nicht,kein
Das ist ___ Apfel, das ist eine Birne.|kein|nicht,keine`,
v:`das Mittagessen|lunch
das Abendessen|dinner
die Butter|butter
die Marmelade|jam
die Wurst|sausage
das Hähnchen|chicken
die Kartoffel|potato
die Tomate|tomato
die Zwiebel|onion
der Salat|salad
die Suppe|soup
die Nudeln|pasta, noodles
die Pizza|pizza
das Obst|fruit
die Banane|banana
die Orange|orange
die Schokolade|chocolate
der Zucker|sugar
das Salz|salt
der Kuchen|cake
das Glas|glass
die Tasse|cup
die Flasche|bottle
der Teller|plate
das Messer|knife
die Gabel|fork
der Löffel|spoon
die Speisekarte|menu
der Kellner|waiter
bezahlen|to pay
Guten Appetit!|enjoy your meal!
satt|full (after eating)
Hunger haben|to be hungry
Durst haben|to be thirsty
scharf|spicy
süß|sweet`,
r:`Café Linde – Mittagstisch
Tomatensuppe mit Brot: 4,90 €. Spaghetti mit Gemüse: 8,50 €. Hähnchen mit Reis und Salat: 11,20 €. Apfelkuchen: 3,20 €. Getränke: Wasser 2,00 €, Apfelsaft 2,80 €, Kaffee 2,50 €.
Q: Was kostet die Suppe?|4,90 €|3,20 €|8,50 €
Q: Was ist vegetarisch?|Spaghetti mit Gemüse|Hähnchen mit Reis und Salat|Fisch mit Kartoffeln
Q: Was kostet ein Kaffee?|2,50 €|2,00 €|2,80 €`,
w:`You're in a café. Write what you order: a drink, something to eat, and ask for the bill.
min: 15
- A drink: kaffee/tee/wasser/saft/milch/cola
- Something to eat: suppe/salat/pizza/brot/kuchen/reis/nudeln/fisch/hähnchen/spaghetti
- Order politely: möchte/hätte gern/nehme
- Ask for the bill: rechnung/bezahlen/zahlen
model: Guten Tag! Ich möchte einen Tee mit Milch, bitte. Und ich nehme die Tomatensuppe mit Brot. Später: Die Rechnung, bitte!`};

MORE[6] = {
gx:`## Noun plurals: the main patterns
|# Pattern | Singular | Plural |
| -e | der Tisch | die Tische |
| ¨-e | der Stuhl | die Stühle |
| -(e)n | die Lampe, die Wohnung | die Lampen, die Wohnungen |
| -er / ¨-er | das Kind, das Haus | die Kinder, die Häuser |
| -s | das Sofa, das Auto | die Sofas, die Autos |
| no change | das Zimmer, der Lehrer | die Zimmer, die Lehrer |
> Almost all feminine nouns take **-(e)n**. Words from English and words ending in a vowel often take **-s**. Learn every noun with its plural: der Tisch, die Tische.`,
cx:`ein Tisch, zwei ___|Tische|Tischen,Tischs
eine Lampe, drei ___|Lampen|Lampes,Lampe
ein Zimmer, vier ___|Zimmer|Zimmern,Zimmers
ein Haus, zwei ___|Häuser|Hause,Hausen
ein Sofa, zwei ___|Sofas|Sofen,Sofe`,
v:`das Wohnzimmer|living room
die Toilette|toilet
der Flur|hallway
der Keller|cellar, basement
der Garten|garden
die Treppe|stairs
der Aufzug|lift, elevator
der Stock|floor, storey
die Tür|door
die Wand|wall
der Herd|stove
die Waschmaschine|washing machine
die Dusche|shower
die Badewanne|bathtub
der Spiegel|mirror
der Teppich|carpet, rug
die Heizung|heating
der Schlüssel|key
die Nebenkosten|utility costs
ruhig|quiet
laut|loud, noisy
modern|modern
gemütlich|cosy
möbliert|furnished
mieten|to rent
umziehen|to move house
der Nachbar|neighbour`,
r:`Wohnungsanzeige
Schöne 2-Zimmer-Wohnung in Leipzig: 55 m², 3. Stock, mit Balkon. Helle Küche, neues Bad. Miete: 520 € plus 130 € Nebenkosten. In der Nähe von Park und U-Bahn. Keine Haustiere. Kontakt: wohnung.leipzig@email.de
Q: Wie viele Zimmer hat die Wohnung?|Zwei|Drei|Fünf
Q: Wie hoch ist die Miete ohne Nebenkosten?|520 €|650 €|130 €
Q: Darf man einen Hund haben?|Nein|Ja|Nur einen kleinen Hund`,
w:`Describe your flat or house to a friend: the rooms, what's big or small, and what you like.
min: 30
- Name rooms: zimmer/küche/bad/schlafzimmer/wohnzimmer/balkon
- Describe them: groß/klein/hell/dunkel/ruhig/laut/modern/alt/gemütlich
- Use es gibt or hat: gibt/hat
- Give your opinion: gefällt/mag/finde/schön
model: Meine Wohnung hat zwei Zimmer, eine Küche und ein Bad. Das Wohnzimmer ist groß und hell, aber die Küche ist sehr klein. Es gibt auch einen Balkon. Die Wohnung gefällt mir, weil sie gemütlich ist.`};

MORE[7] = {
v:`aufwachen|to wake up
duschen|to shower
Zähne putzen|to brush your teeth
Feierabend|end of the working day
nach Hause|(to) home
zu Hause|at home
ins Bett gehen|to go to bed
zuerst|first
später|later
jeden Tag|every day
morgens|in the morning
mittags|at midday
abends|in the evening
nachts|at night
der Vormittag|late morning
der Nachmittag|afternoon
die Pause|break
putzen|to clean
aufräumen|to tidy up
die Arbeit|work
das Bett|bed`,
r:`Der Tag von Frau Becker
Frau Becker ist Krankenschwester. Sie steht jeden Tag um fünf Uhr auf. Um sechs fährt sie mit dem Fahrrad zum Krankenhaus. Ihre Arbeit beginnt um halb sieben. Mittags hat sie eine kurze Pause. Um 15 Uhr hat sie Feierabend. Am Nachmittag kauft sie ein und am Abend sieht sie fern. Sie geht schon um neun ins Bett.
Q: Wann steht Frau Becker auf?|Um fünf Uhr|Um sechs Uhr|Um halb sieben
Q: Wie fährt sie zur Arbeit?|Mit dem Fahrrad|Mit dem Bus|Mit dem Auto
Q: Was macht sie am Abend?|Sie sieht fern|Sie kauft ein|Sie arbeitet`,
w:`Describe your typical day: at least four activities with times.
min: 35
- Getting up: stehe/auf/wache
- Times: uhr
- Work or study: arbeit/schule/kurs/uni/lerne/büro
- The evening: abend/abends
- Order words: dann/danach/zuerst/später
model: Ich stehe um sieben Uhr auf. Zuerst dusche ich und dann frühstücke ich. Um acht Uhr fahre ich zur Arbeit. Mittags mache ich eine Pause. Um fünf Uhr habe ich Feierabend. Abends koche ich und danach sehe ich fern.`};

MORE[8] = {
v:`die Straßenbahn|tram
das Taxi|taxi
das Krankenhaus|hospital
die Kirche|church
die Moschee|mosque
das Rathaus|town hall
der Park|park
der Platz|square, place
die Ecke|corner
die Ampel|traffic light
die Kreuzung|crossroads
die Brücke|bridge
das Zentrum|centre
in der Nähe|nearby
gegenüber|opposite
abbiegen|to turn (off)
überqueren|to cross
das Restaurant|restaurant
das Café|café
die Bäckerei|bakery
die Bibliothek|library
der Markt|market
das Geschäft|shop
einsteigen|to get on
aussteigen|to get off
zu Fuß|on foot`,
r:`Der Weg zur Sprachschule
Liebe Sara, so kommst du zur Sprachschule: Nimm am Bahnhof die U2 bis zur Haltestelle Marktplatz. Dort steigst du aus. Geh dann geradeaus bis zur Ampel und dann links. Die Sprachschule ist neben der Apotheke, gegenüber vom Café Mond. Bis Montag! Tom
Q: Wo steigt Sara aus?|Am Marktplatz|Am Bahnhof|An der Apotheke
Q: Wo ist die Sprachschule?|Neben der Apotheke|Neben dem Café Mond|Am Bahnhof
Q: Wie fährt Sara?|Mit der U-Bahn|Mit dem Bus|Mit dem Taxi`,
w:`Explain to a visitor how to get from the station to your favourite café: transport and directions.
min: 30
- Transport: bus/u-bahn/straßenbahn/fuß/fahr
- Directions: links/rechts/geradeaus
- Place words: neben/gegenüber/an der/bei/zur/zum
- Instructions: gehen sie/nehmen sie/fahren sie/geh/nimm/fahr
model: Nehmen Sie am Bahnhof den Bus Nummer 5. Fahren Sie bis zum Rathaus. Dann gehen Sie geradeaus und an der Ampel rechts. Das Café ist neben der Bank, gegenüber vom Park.`};

MORE[9] = {
v:`fotografieren|to take photos
malen|to paint
wandern|to hike
Rad fahren|to cycle
joggen|to jog
das Klavier|piano
die Gitarre|guitar
das Konzert|concert
das Theater|theatre
die Serie|series
das Videospiel|video game
der Verein|club
die Mannschaft|team
gewinnen|to win
verlieren|to lose
treffen|to meet
Lust haben|to feel like
spannend|exciting
lieber|rather, prefer
am liebsten|most of all
das Schwimmbad|swimming pool
hören|to hear, to listen`,
r:`Kursprogramm der Volkshochschule
Freizeitkurse im Herbst. Yoga für Anfänger: Montag, 18:00 bis 19:30 Uhr, 60 €. Gitarre lernen: Mittwoch, 19:00 bis 20:00 Uhr, 80 €. Italienisch kochen: Samstag, 10:00 bis 14:00 Uhr, 45 €. Anmeldung bis 15. September im Büro oder online.
Q: Wann ist der Gitarrenkurs?|Am Mittwochabend|Am Montagabend|Am Samstagmorgen
Q: Welcher Kurs ist am günstigsten?|Italienisch kochen|Yoga für Anfänger|Gitarre lernen
Q: Bis wann muss man sich anmelden?|Bis zum 15. September|Bis Samstag|Bis Mittwoch`,
w:`Write to a friend about your hobbies: what you like doing, what you can do well, and what you want to learn.
min: 30
- Use gern: gern
- Use können: kann
- Use wollen or möchten: will/möchte
- Name a hobby: spiel/lese/schwimm/tanz/sing/koch/reise/sport/musik/fußball/mal/wander
model: In meiner Freizeit lese ich gern und ich spiele oft Fußball. Ich kann sehr gut kochen. Ich möchte Gitarre lernen, und im Sommer will ich schwimmen gehen. Was machst du gern?`};

MORE[10] = {
gx:`## Replacing things: ihn, sie, es
As an object, a masculine noun becomes **ihn**. Feminine **sie** and neuter **es** don't change.
|# | subject | object |
| der Pullover | er | **ihn** |
| die Jacke | sie | sie |
| das Kleid | es | es |
| die Schuhe | sie | sie |
* Der Pullover ist schön. Ich nehme ihn. = The sweater is nice. I'll take it.
## People as objects
mich (me), dich (you), ihn (him), sie (her), uns (us), euch (you all), sie / Sie (them / you formal)
* Kannst du mich hören? = Can you hear me?`,
cx:`Der Rock ist schön. Ich kaufe ___.|ihn|er,sie
Die Bluse ist zu teuer. Ich nehme ___ nicht.|sie|ihn,es
Das T-Shirt gefällt mir. Ich nehme ___.|es|ihn,er
Ich liebe ___. (you, informal)|dich|dir,du
Besuchst du ___ bald? (us)|uns|wir,unser`,
v:`gelb|yellow
grau|grey
braun|brown
rosa|pink
bunt|colourful
der Rock|skirt
die Bluse|blouse
das T-Shirt|T-shirt
der Mantel|coat
die Mütze|woolly hat
der Schal|scarf
die Socke|sock
die Tasche|bag
die Brille|glasses
anprobieren|to try on
die Umkleidekabine|changing room
das Angebot|offer
der Rabatt|discount
günstig|good value
die Kasse|checkout
das Kaufhaus|department store
der Kunde|customer
die Verkäuferin|shop assistant
umtauschen|to exchange`,
r:`Angebot der Woche
Modehaus Krone – nur diese Woche! Alle Jacken 30 Prozent billiger. T-Shirts: 2 Stück für 15 €. Schuhe ab 25 €. Montag bis Samstag von 9 bis 20 Uhr. Umtausch mit Kassenbon innerhalb von 14 Tagen.
Q: Was kosten zwei T-Shirts?|15 €|30 €|25 €
Q: Was ist 30 Prozent billiger?|Jacken|Schuhe|T-Shirts
Q: Was braucht man für den Umtausch?|Den Kassenbon|Die Tasche|Einen Ausweis`,
w:`You bought a jacket online but it's too small. Write to the shop: what you bought, the problem, and what you want.
min: 25
- What you bought: jacke
- The problem: zu klein/passt nicht
- What you want: möchte/umtauschen/größe/zurück
- A polite greeting or closing: sehr geehrte/guten tag/grüße/danke
model: Sehr geehrte Damen und Herren, ich habe letzte Woche eine Jacke in Größe S gekauft. Leider ist sie zu klein. Ich möchte sie gern gegen Größe M umtauschen. Vielen Dank! Mit freundlichen Grüßen, Sara Ali`};

MORE[11] = {
v:`der Zahn|tooth
das Ohr|ear
die Nase|nose
der Mund|mouth
das Gesicht|face
der Körper|body
das Knie|knee
die Erkältung|cold (illness)
der Husten|cough
der Schnupfen|runny nose
die Grippe|flu
die Allergie|allergy
das Medikament|medicine
das Rezept|prescription
die Krankenkasse|health insurance
der Zahnarzt|dentist
der Notarzt|emergency doctor
die Gesundheit|health; bless you!
sich ausruhen|to rest
bleiben|to stay
verletzt|injured
der Unfall|accident
Hilfe!|help!
die Versichertenkarte|health insurance card
die Salbe|ointment`,
r:`Praxis Dr. Klein
Sprechzeiten: Montag bis Freitag 8 bis 12 Uhr, Dienstag und Donnerstag auch 15 bis 18 Uhr. Bitte bringen Sie Ihre Versichertenkarte mit. Bei Fieber über 39 Grad rufen Sie bitte vorher an. Im Notfall: 112.
Q: Wann ist die Praxis am Dienstagnachmittag offen?|Von 15 bis 18 Uhr|Gar nicht|Von 8 bis 12 Uhr
Q: Was soll man mitbringen?|Die Versichertenkarte|Ein Rezept|Tabletten
Q: Was macht man bei hohem Fieber?|Vorher anrufen|Sofort ohne Anruf kommen|Nichts`,
w:`Write to your teacher: you're sick today and can't come to class. Say what's wrong and when you'll come back.
min: 25
- A greeting: liebe/lieber/hallo/sehr geehrte
- Say you're sick: krank/fieber/schmerzen/erkältung/tut weh/grippe
- Say you can't come: kann nicht/nicht kommen
- Say when you'll be back: morgen/montag/nächste woche/wieder
model: Liebe Frau Schmidt, leider kann ich heute nicht zum Kurs kommen. Ich bin krank und habe Fieber und Halsschmerzen. Ich komme hoffentlich am Montag wieder. Viele Grüße, Omar`};

MORE[12] = {
v:`gewohnt|lived
gelernt|learned
gekocht|cooked
gehört|heard
gesagt|said
gefragt|asked
geantwortet|answered
getanzt|danced
gereist|travelled
geschwommen|swum
gelaufen|run, walked
gesprochen|spoken
genommen|taken
gegeben|given
gefunden|found
geholfen|helped
gewesen|been
gehabt|had
vorgestern|the day before yesterday
letztes Jahr|last year
letzten Monat|last month
schon|already
noch nicht|not yet`,
r:`Eine Postkarte aus Wien
Liebe Oma, wir sind seit Montag in Wien. Gestern haben wir das Schloss Schönbrunn besucht und viele Fotos gemacht. Am Abend haben wir Schnitzel gegessen. Heute ist es leider kalt, deshalb sind wir ins Museum gegangen. Morgen fahren wir nach Salzburg. Viele Grüße, deine Lena
Q: Was haben sie gestern gemacht?|Ein Schloss besucht|Ein Museum besucht|Sie sind nach Salzburg gefahren
Q: Warum sind sie heute ins Museum gegangen?|Es ist kalt|Es regnet|Die Oma möchte das
Q: Wohin fahren sie morgen?|Nach Salzburg|Nach Wien|Nach Hause`,
w:`Write about your last weekend: at least three things you did. Use the Perfekt with haben and sein.
min: 30
- Perfekt with haben: habe/haben/hat
- Perfekt with sein: bin/sind/ist
- A past participle: ge
- When: samstag/sonntag/wochenende/gestern
model: Am Wochenende habe ich viel gemacht. Am Samstag habe ich meine Wohnung geputzt und dann habe ich mit Freunden Pizza gegessen. Am Sonntag bin ich in den Park gegangen und abends habe ich einen Film gesehen.`};

MORE[13] = {
v:`eingeladen|invited
angekommen|arrived
abgefahren|departed
ausgegangen|gone out
zurückgekommen|come back
besichtigt|visited (sights)
fotografiert|photographed
erlebt|experienced
bekommen|received, got
verloren|lost
gewonnen|won
geboren|born
umgezogen|moved (house)
der Ausflug|trip, excursion
die Sehenswürdigkeit|sight, attraction
das Abenteuer|adventure
der Strand|beach
die Unterkunft|accommodation
die Erinnerung|memory
unvergesslich|unforgettable
anstrengend|exhausting`,
r:`Mein Jahr in Spanien
Letztes Jahr habe ich in Valencia gewohnt. Am Anfang habe ich nicht viel verstanden, aber ich habe jeden Tag Spanisch gelernt. Ich habe viele nette Leute kennengelernt und am Wochenende sind wir oft an den Strand gefahren. Einmal haben wir einen Ausflug in die Berge gemacht und sind sechs Stunden gewandert. Das war anstrengend, aber unvergesslich!
Q: Wo hat die Person gewohnt?|In Valencia|In Madrid|In den Bergen
Q: Was war am Anfang schwer?|Die Sprache verstehen|Leute kennenlernen|Wandern
Q: Wie lange sind sie gewandert?|Sechs Stunden|Einen ganzen Tag|Zwei Stunden`,
w:`Write an email to a friend about your last holiday: where you went, how you travelled, what you did and how it was.
min: 40
- Where: in /nach
- How you travelled: geflogen/gefahren/zug/auto/flugzeug/bus
- What you did (Perfekt): habe/haben/bin/sind
- How it was: war/schön/toll/super/langweilig/anstrengend
- A greeting: liebe/lieber/hallo
model: Liebe Jana, im August bin ich mit meiner Familie nach Italien geflogen. Wir haben zwei Wochen in einem Hotel am Meer gewohnt. Jeden Tag sind wir geschwommen und abends haben wir Pizza gegessen. Einmal haben wir Rom besichtigt. Der Urlaub war wunderschön! Liebe Grüße, Aisha`};

MORE[14] = {
gx:`## Regular verbs in the simple past
In stories and writing, regular verbs add **-te**: wohnen → wohn**te**, spielen → spiel**te**, arbeiten → arbeit**ete**.
| ich wohnte | du wohntest | er/sie/es wohnte |
| wir wohnten | ihr wohntet | sie/Sie wohnten |
* Als Kind spielte ich oft im Garten. = As a child I often played in the garden.`,
cx:`Früher ___ ich viel Fußball. (spielen)|spielte|spielt,gespielt
Wir ___ damals in Lahore. (wohnen)|wohnten|wohnen,wohnte
Sie ___ zehn Jahre bei Siemens. (arbeiten)|arbeitete|arbeitet,arbeitte`,
v:`die Jugend|youth
das Dorf|village
aufwachsen|to grow up
der Kindergarten|kindergarten
die Grundschule|primary school
der Schüler|pupil, school student
die Lehrerin|teacher (female)
der Spielplatz|playground
die Puppe|doll
schüchtern|shy
frech|cheeky
brav|well-behaved
der Traum|dream
der Traumberuf|dream job
erzählen|to tell
die Geschichte|story; history
das Märchen|fairy tale
wohnte|lived
spielte|played
arbeitete|worked
der Bauernhof|farm`,
r:`Früher und heute
Mein Opa erzählt gern von früher. Als Kind wohnte er auf einem Bauernhof. Er musste jeden Morgen um fünf Uhr aufstehen und bei den Tieren helfen. Einen Fernseher hatten sie nicht. Am Abend konnte er nur lesen oder mit seinen Geschwistern spielen. Heute wohnt er in der Stadt und sagt: „Damals hatten wir weniger, aber wir waren sehr glücklich.“
Q: Wo wohnte der Opa als Kind?|Auf einem Bauernhof|In der Stadt|In einem Hotel
Q: Was hatten sie nicht?|Einen Fernseher|Geschwister|Tiere
Q: Wie war die Zeit früher für den Opa?|Glücklich|Langweilig|Schrecklich`,
w:`Write about your childhood: where you lived, what you could or had to do, and what you wanted to become.
min: 40
- Use war or hatte: war/hatte
- Use a modal in the past: konnte/musste/durfte/wollte
- Talk about the past: als kind/früher/damals
- Your dream: wollte/werden
model: Als Kind wohnte ich in einem kleinen Dorf in Pakistan. Wir hatten einen großen Garten. Ich musste jeden Tag zur Schule laufen, aber nachmittags durfte ich mit meinen Freunden spielen. Damals wollte ich Pilotin werden.`};

MORE[15] = {
v:`mit|with
nach|after; to
bei|at, near, at someone's place
von|from, of
zu|to
seit|since, for
antworten|to answer
gratulieren|to congratulate
leihen|to lend
empfehlen|to recommend
erklären|to explain
bringen|to bring
schicken|to send
der Ring|ring
die Kette|necklace
das Parfüm|perfume
der Gutschein|voucher
die Überraschung|surprise
euch|(to) you all
Ihnen|(to) you (formal)`,
r:`Geschenkideen im Forum
Frage von Tina: Mein Freund hat nächste Woche Geburtstag. Was kann ich ihm schenken? Er mag Musik und kocht gern. Antwort von Max: Schenk ihm doch Konzertkarten! Dann könnt ihr zusammen gehen. Antwort von Pia: Ein Kochbuch mit Rezepten aus Italien gefällt ihm bestimmt.
Q: Was mag Tinas Freund?|Musik und Kochen|Sport und Reisen|Bücher und Filme
Q: Was empfiehlt Max?|Konzertkarten|Ein Kochbuch|Einen Gutschein
Q: Wem gefällt das Kochbuch bestimmt, sagt Pia?|Tinas Freund|Pia|Max`,
w:`Write to a friend: you need help choosing a birthday present for your mother. Describe what she likes and ask for ideas.
min: 35
- Use the dative: meiner mutter/ihr/mir/dir
- Say what she likes: mag/gern/interessiert/gefällt
- Ask for ideas: kannst du/hast du/idee/was soll
- Mention the present: geschenk/schenken
model: Hallo Maria, meine Mutter hat bald Geburtstag und ich brauche ein Geschenk. Sie liest gern und mag Blumen. Was soll ich ihr schenken? Hast du eine Idee? Kannst du mir am Samstag beim Einkaufen helfen? Liebe Grüße, Hina`};

MORE[16] = {
v:`der Schreibtisch|desk
der Sessel|armchair
das Kissen|cushion, pillow
die Decke|blanket; ceiling
das Bild|picture
der Vorhang|curtain
die Schublade|drawer
der Haken|hook
oben|up, upstairs
unten|down, downstairs
drinnen|inside
draußen|outside
die Garage|garage
der Dachboden|attic
aufhängen|to hang up
wegräumen|to put away
die Kiste|box
das Geschirr|dishes
die Ordnung|order, tidiness`,
r:`Der Umzug
Hallo Ben, danke für deine Hilfe beim Umzug! Bitte stell die Bücher ins Regal im Wohnzimmer. Der Fernseher kommt an die Wand neben das Fenster. Die Kisten mit Geschirr gehören in die Küche. Leg bitte die Kissen aufs Sofa. Den großen Spiegel hängen wir zusammen ins Bad. Danke! Jana
Q: Wohin kommen die Bücher?|Ins Regal im Wohnzimmer|In die Küche|Ins Bad
Q: Wo hängt der Spiegel am Ende?|Im Bad|Neben dem Fenster|Im Wohnzimmer
Q: Was soll Ben aufs Sofa legen?|Die Kissen|Die Kisten|Die Bücher`,
w:`Describe your room: where at least four things are. Use Wo? + dative and the verbs stehen, liegen, hängen.
min: 35
- Prepositions + dative: auf dem/auf der/neben dem/neben der/unter dem/an der/im /vor dem/hinter dem/zwischen
- Position verbs: steht/liegt/hängt/stehen/liegen/hängen
- Objects: tisch/bett/schrank/lampe/bild/regal/sofa/stuhl/fenster
model: In meinem Zimmer steht das Bett neben dem Fenster. Der Schreibtisch steht an der Wand und auf dem Schreibtisch liegt mein Laptop. Über dem Bett hängt ein großes Bild. Meine Bücher stehen im Regal.`};

MORE[17] = {
v:`bevor|before
nachdem|after
während|while; during
seitdem|since (then)
sobald|as soon as
bis|until
außerdem|besides, also
zum Beispiel|for example
eigentlich|actually
natürlich|of course
leider|unfortunately
hoffentlich|hopefully
wahrscheinlich|probably
die Meinung|opinion
finden|to think, to find
der Grund|reason
also|so, therefore
sondern|but rather
entweder … oder|either … or`,
r:`Umfrage: Warum lernst du Deutsch?
Ana (25): „Ich lerne Deutsch, weil mein Freund aus Berlin kommt.“ Yusuf (31): „Ich glaube, dass Deutsch für meine Karriere wichtig ist.“ Li (19): „Wenn ich gut Deutsch spreche, kann ich in Deutschland studieren.“ Marta (45): „Obwohl die Grammatik schwer ist, macht mir Deutsch Spaß.“
Q: Warum lernt Ana Deutsch?|Ihr Freund kommt aus Berlin|Für die Karriere|Sie möchte studieren
Q: Wer findet die Grammatik schwer?|Marta|Li|Yusuf
Q: Was möchte Li machen?|In Deutschland studieren|In Berlin arbeiten|Einen Freund finden`,
w:`Write why you are learning German and what you hope for. Use weil, dass and wenn.
min: 40
- Use weil: weil
- Use dass: dass
- Use wenn: wenn
- A hope or plan: hoffe/möchte/will/werde
model: Ich lerne Deutsch, weil ich in Deutschland studieren möchte. Ich glaube, dass Deutsch nicht so schwer ist. Wenn ich jeden Tag übe, kann ich bald gut sprechen. Ich hoffe, dass ich nächstes Jahr die B1-Prüfung mache.`};

MORE[18] = {
v:`hübsch|pretty
dick|fat, thick
dünn|thin
lockig|curly
glatt|straight (hair)
der Bart|beard
ehrlich|honest
höflich|polite
klug|clever
dumm|stupid
fleißig|hard-working
faul|lazy
nervös|nervous
sympathisch|likeable
unsympathisch|unpleasant
aussehen|to look (appearance)
der Charakter|personality
hilfsbereit|helpful
die Figur|figure`,
r:`Vermisst!
Wer hat unsere Katze gesehen? Minka ist klein und schlank. Sie hat ein weißes Fell mit schwarzen Flecken und große grüne Augen. Sie trägt ein rotes Halsband. Seit Montag ist sie weg. Bitte rufen Sie uns an: 0176 / 555 23 41. Familie Roth
Q: Welche Farbe haben Minkas Augen?|Grün|Schwarz|Blau
Q: Was trägt die Katze?|Ein rotes Halsband|Ein weißes Halsband|Nichts
Q: Seit wann ist Minka weg?|Seit Montag|Seit Sonntag|Seit einer Woche`,
w:`Describe your best friend: what they look like and what they're like. Use adjectives before nouns (e.g. "kurze Haare", "ein netter Mensch").
min: 40
- Appearance: haare/augen/groß/klein/schlank/bart/brille
- Personality: nett/lustig/freundlich/ehrlich/klug/ruhig/hilfsbereit/sympathisch/fleißig
- Use hat: hat
- Your friend: freund/freundin
model: Meine beste Freundin heißt Laila. Sie ist groß und schlank und hat lange, dunkle Haare und braune Augen. Sie ist ein sehr ehrlicher und hilfsbereiter Mensch. Sie hat immer gute Ideen und ist total lustig.`};

MORE[19] = {
v:`gleich|same
anders|different
ähnlich|similar
schlechter|worse
am schlechtesten|worst
wärmer|warmer
kälter|colder
höher|higher
am höchsten|highest
länger|longer
kürzer|shorter
näher|closer
weiter|further
weniger|less
am wenigsten|least
genauso … wie|just as … as
viel|much
die Einwohner|inhabitants
der Vergleich|comparison`,
r:`Stadt oder Land?
Nina wohnt in Frankfurt. Sie findet die Stadt spannender als das Land, weil es mehr Kinos und Restaurants gibt. Ihr Bruder Felix wohnt in einem Dorf. Dort ist es ruhiger und die Mieten sind billiger. Aber er braucht länger zur Arbeit. Beide sagen: Am schönsten ist es im Sommer am See bei den Eltern.
Q: Wo sind die Mieten billiger?|Im Dorf|In Frankfurt|Bei den Eltern
Q: Wer braucht länger zur Arbeit?|Felix|Nina|Beide gleich lang
Q: Wo ist es am schönsten?|Am See bei den Eltern|In Frankfurt|Im Dorf`,
w:`Compare two cities or places you know. Use the comparative (-er … als) and at least one superlative (am …sten).
min: 40
- A comparative with als: als
- A superlative: am
- An opinion: finde/meiner meinung/glaube
- Places: stadt/dorf/land/ in
model: Ich vergleiche Lahore und Berlin. Lahore ist größer und wärmer als Berlin. Berlin ist ruhiger und hat mehr Parks. Ich finde, das Essen ist in Lahore am besten. Aber im Winter ist es in Berlin am kältesten!`};

MORE[20] = {
v:`sich duschen|to shower
sich setzen|to sit down
sich kämmen|to comb one's hair
sich langweilen|to be bored
sich verlieben|to fall in love
sich entschuldigen|to apologise
sich vorstellen|to introduce oneself
sich unterhalten|to chat
sich kümmern um|to take care of
sich verabreden|to arrange to meet
sich streiten|to argue
sich verstehen|to get along
sich beschweren über|to complain about
sich gewöhnen an|to get used to
teilnehmen an|to take part in
träumen von|to dream of
woran|of what
worüber|about what
wofür|for what
daran|of it`,
r:`Eine Nachricht
Hi Sophie! Ich freue mich schon so auf Samstag! Wollen wir uns um zehn vor dem Kino treffen? Ich interessiere mich übrigens sehr für den neuen Film mit Lena Klein. Ärgere dich nicht, wenn ich ein bisschen später komme, denn ich muss vorher noch auf meinen Bruder warten. Bis dann! Clara
Q: Wo wollen sie sich treffen?|Vor dem Kino|Im Café|Bei Clara
Q: Auf wen muss Clara warten?|Auf ihren Bruder|Auf Sophie|Auf Lena Klein
Q: Worauf freut sich Clara?|Auf Samstag|Auf ihren Bruder|Auf Sonntag`,
w:`Write to a friend: what you're looking forward to, what you're interested in, and arrange to meet. Use reflexive verbs.
min: 35
- Use sich freuen: freue mich
- Use sich interessieren: interessiere mich
- Arrange to meet: treffen uns/treffen wir
- A preposition with the verb: auf/für
model: Hallo Ben! Ich freue mich sehr auf die Ferien. Ich interessiere mich gerade für Fotografie und möchte viele Fotos machen. Wollen wir uns am Sonntag im Park treffen? Dann können wir zusammen fotografieren. Bis bald!`};

MORE[21] = {
v:`arbeitslos|unemployed
der Arbeitsplatz|workplace, job
die Stelle|job, position
die Anzeige|advert
der Lebenslauf|CV, résumé
das Vorstellungsgespräch|job interview
der Vertrag|contract
die Erfahrung|experience
die Ausbildung|vocational training
der Lohn|wage
Vollzeit|full-time
Teilzeit|part-time
sich krankmelden|to call in sick
die Kollegin|colleague (female)
die Kundin|customer (female)
der Ingenieur|engineer
die Ärztin|doctor (female)
der Programmierer|programmer
die Krankenpflegerin|nurse (female)
der Verkäufer|salesman, shop assistant
die Kantine|canteen
die Überstunde|hour of overtime
verdienen|to earn
sich bewerben|to apply`,
r:`Stellenanzeige
Café Morgenrot sucht eine Servicekraft (m/w/d). Teilzeit, 20 Stunden pro Woche, auch am Wochenende. Wir bieten: 14 € pro Stunde, ein nettes Team und kostenloses Essen. Sie haben: Erfahrung im Service und gute Deutschkenntnisse (B1). Bewerbung mit Lebenslauf an: jobs@morgenrot.de
Q: Wie viele Stunden pro Woche arbeitet man?|20|40|14
Q: Was bekommt man kostenlos?|Essen|Einen Kaffee pro Tag|Ein Bahnticket
Q: Was muss man mit der Bewerbung schicken?|Einen Lebenslauf|Ein Foto|Ein Zeugnis`,
w:`Write a short application email for the café job: introduce yourself, your experience, when you can work, and ask for an interview. Use würde or könnte.
min: 50
- A formal greeting: sehr geehrte/guten tag
- Your experience: erfahrung/gearbeitet
- When you can work: kann/zeit/wochenende/montag/stunden
- Polite Konjunktiv: würde/könnte/hätte
- A formal closing: freundlichen grüßen/grüße
model: Sehr geehrte Damen und Herren, ich habe Ihre Anzeige gelesen und interessiere mich für die Stelle als Servicekraft. Ich heiße Nadia Malik und habe zwei Jahre in einem Restaurant in Lahore gearbeitet. Ich kann auch am Wochenende arbeiten. Ich würde mich sehr über ein Vorstellungsgespräch freuen. Mit freundlichen Grüßen, Nadia Malik`};

MORE[22] = {
v:`das Gepäck|luggage
der Rucksack|backpack
die Reservierung|reservation
das Einzelzimmer|single room
das Doppelzimmer|double room
die Rezeption|reception
die Halbpension|half board
die Jugendherberge|youth hostel
der Campingplatz|campsite
die Autobahn|motorway
der Stau|traffic jam
tanken|to fill up (fuel)
der Mietwagen|rental car
landen|to land
fliegen|to fly
der Abflug|departure (flight)
der Sitzplatz|seat
der Ausgang|exit
der Eingang|entrance
die Grenze|border
der Stadtplan|city map
die Touristeninformation|tourist information`,
r:`Ihre Hotelbuchung
Hotel Seeblick, Konstanz. Ihre Buchung: 2 Nächte, 14. bis 16. August. Doppelzimmer mit Seeblick und Frühstück: 189 € pro Nacht. Check-in ab 15 Uhr, Check-out bis 11 Uhr. Der Bahnhof ist nur 5 Minuten zu Fuß entfernt. Parkplätze kosten 12 € pro Tag.
Q: Wie lange bleiben die Gäste?|Zwei Nächte|Eine Woche|Drei Nächte
Q: Ab wann kann man ins Zimmer?|Ab 15 Uhr|Ab 11 Uhr|Ab 14 Uhr
Q: Was kostet extra?|Der Parkplatz|Das Frühstück|Der Seeblick`,
w:`Write an email to a hotel: book a room (dates, number of people, type of room) and ask one question as an indirect question (e.g. "Können Sie mir sagen, ob …").
min: 45
- A formal greeting: sehr geehrte/guten tag
- Dates: vom/bis/nächte/am
- The room: zimmer
- An indirect question: ob /wann /wie /wo
- A formal closing: grüßen/grüße
model: Sehr geehrte Damen und Herren, ich möchte ein Doppelzimmer für zwei Personen vom 3. bis 5. Mai reservieren. Können Sie mir sagen, ob das Frühstück inklusive ist? Und wissen Sie, wie weit das Hotel vom Bahnhof entfernt ist? Mit freundlichen Grüßen, Ali Raza`};

/* extra A2 vocabulary to reach the full A2 word range */
const addV = (id, s) => { MORE[id] = MORE[id] || {}; MORE[id].v = (MORE[id].v ? MORE[id].v + "\n" : "") + s; };
addV(13, `die Ferien|(school) holidays
verbringen|to spend (time)
kennenlernen|to get to know
die Landschaft|landscape
das Ausland|abroad
der Tourist|tourist
die Kamera|camera
das Souvenir|souvenir
die Postkarte|postcard
die Fahrt|journey, ride
zelten|to camp
sich erholen|to relax, to recover
der Sonnenbrand|sunburn`);
addV(14, `die Vergangenheit|the past
der Unterricht|lessons, class
ängstlich|fearful
mutig|brave
der Lieblingslehrer|favourite teacher
das Lieblingsessen|favourite food
sammeln|to collect
klettern|to climb
die Freundschaft|friendship
vermissen|to miss (someone)`);
addV(15, `die Hilfe|help
die Idee|idea
der Rat|advice
fehlen|to be missing; to be missed
vertrauen|to trust
zuhören|to listen to
begegnen|to meet (by chance)
das Kochbuch|cookbook
die Konzertkarte|concert ticket
der Blumenstrauß|bouquet
verpacken|to wrap`);
addV(16, `die Kommode|chest of drawers
der Kleiderschrank|wardrobe
das Waschbecken|washbasin
die Mitte|middle
daneben|next to it
dahinter|behind it
davor|in front of it
stecken|to put (into)
setzen|to set down, to seat
die Steckdose|socket`);
addV(17, `der Vorteil|advantage
der Nachteil|disadvantage
die Lösung|solution
das Problem|problem
das Argument|argument
zustimmen|to agree
bestimmt|certainly
vermutlich|presumably
überzeugt|convinced
die Ahnung|idea, clue
ehrlich gesagt|to be honest`);
addV(18, `die Frisur|hairstyle
die Haut|skin
der Schnurrbart|moustache
blass|pale
die Farbe|colour
kariert|checked
gestreift|striped
elegant|elegant
sportlich|sporty
bequem|comfortable
altmodisch|old-fashioned
modisch|fashionable
der Anzug|suit
die Krawatte|tie
der Stiefel|boot
die Sonnenbrille|sunglasses`);
addV(19, `die Großstadt|big city
die Kleinstadt|small town
die Umgebung|surroundings
das Verkehrsmittel|means of transport
preiswert|inexpensive
der Unterschied|difference
vergleichen|to compare
besonders|especially
ziemlich|quite, fairly
genug|enough
fast|almost
die Mehrheit|majority
die Hälfte|half
das Prozent|percent`);
addV(20, `sich bedanken|to say thank you
sich wundern|to be surprised
sich erkälten|to catch a cold
sich verletzen|to hurt oneself
sich umziehen|to get changed
sich schminken|to put on make-up
sich rasieren|to shave
sich konzentrieren|to concentrate
sich informieren|to find out (about)
aufpassen auf|to look after
bitten um|to ask for
achten auf|to pay attention to`);
addV(21, `der Betrieb|company, business
der Mitarbeiter|employee
die Mitarbeiterin|employee (female)
der Angestellte|(salaried) employee
selbstständig|self-employed
die Sitzung|meeting
das Projekt|project
die Aufgabe|task
kündigen|to quit, to give notice
einstellen|to hire
die Branche|industry, sector
der Schichtdienst|shift work
das Praktikum|internship`);
addV(22, `der Fahrplan|timetable
die Durchsage|announcement
der Bahnsteig|platform
die Rückfahrkarte|return ticket
die Ermäßigung|discount (ticket)
das Abteil|compartment
der Speisewagen|dining car
verpassen|to miss (a train)
der Anschluss|connection
der Schaffner|ticket inspector
die Bahn|railway
die Verbindung|connection, route
der Reiseführer|travel guide
das Ticket|ticket`);
addV(26, `die Kontonummer|account number
die Geheimzahl|PIN number
die Frist|deadline
die Steuer|tax
das Finanzamt|tax office
die Polizei|police
das Fundbüro|lost property office
die Ausländerbehörde|immigration office`);
addV(27, `die Klasse|class
der Professor|professor
die Vorlesung|lecture
der Hörsaal|lecture hall
die Mensa|university canteen
das Seminar|seminar
der Laptop|laptop
die Tastatur|keyboard
die Datei|file
anklicken|to click
das Programm|programme, software
die Werbung|advertising`);
addV(28, `die Erde|earth
der Stern|star
der Mond|moon
der Schmetterling|butterfly
die Biene|bee
die Ente|duck
das Huhn|chicken (animal)
die Ziege|goat
der Löwe|lion
der Elefant|elephant
der Affe|monkey
das Insekt|insect
der Naturschutz|nature conservation
der Plastikmüll|plastic waste`);
