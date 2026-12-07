const UNITS = [];
const U = (o) => UNITS.push(o);

U({id:1, lvl:"A1", t:"Hallo!", s:"Greetings & introducing yourself", vb:"sein,heißen",
g:`## Saying hello and goodbye
German greetings change with the time of day. **Hallo** works almost any time with anyone.
* Guten Morgen! = Good morning!
* Guten Tag! = Good day! / Hello! (polite)
* Guten Abend! = Good evening!
* Tschüss! = Bye! (informal)
* Auf Wiedersehen! = Goodbye! (polite)
## Introducing yourself
* Ich heiße Anna. = My name is Anna.
* Ich bin Tom. = I am Tom.
* Wie heißt du? = What's your name? (informal)
* Wie heißen Sie? = What's your name? (formal)
## Two key verbs: sein (to be) and heißen (to be called)
|# Person | sein | heißen |
| ich | bin | heiße |
| du | bist | heißt |
| er / sie / es | ist | heißt |
| wir | sind | heißen |
| ihr | seid | heißt |
| sie / Sie | sind | heißen |
> **du** is for friends, family and children. **Sie** (always with a capital S) is the polite form for strangers, shop staff and officials.`,
v:`hallo|hello
guten Morgen|good morning
guten Tag|good day, hello
guten Abend|good evening
gute Nacht|good night
tschüss|bye
auf Wiedersehen|goodbye
danke|thank you
bitte|please
ja|yes
nein|no
ich|I
du|you (informal)
Sie|you (formal)
der Name|name
die Frau|woman, Mrs
der Herr|Mr, gentleman
gut|good
wie|how
heißen|to be called`,
x:`Ich heiße Anna.|My name is Anna.
Wie heißt du?|What is your name?
Wie geht es dir?|How are you?
Mir geht es gut, danke.|I'm fine, thanks.
Guten Morgen, Frau Müller!|Good morning, Mrs Müller!
Ich bin Tom.|I am Tom.
Wie heißen Sie?|What is your name? (formal)
Und dir?|And you?
Freut mich!|Nice to meet you!
Bis morgen!|See you tomorrow!`,
c:`Ich ___ Anna.|heiße|heißt,heißen
Wie ___ du?|heißt|heiße,heißen
Ich ___ Tom.|bin|bist,ist
Du ___ Lisa.|bist|bin,sind
Wie heißen ___? (formal)|Sie|du,ich
Er ___ Max.|ist|bin,sind
Wir ___ Freunde.|sind|seid,ist
Wie geht es ___?|dir|du,ich
___ Morgen!|Guten|Gute,Gut
Mir geht es ___, danke.|gut|gute,guten`,
d:`A: Hallo! Ich heiße Lena. Wie heißt du?
B: Hallo Lena! Ich bin Jonas.
A: Freut mich, Jonas! Wie geht es dir?
B: Gut, danke. Und dir?
A: Auch gut!
Q: Der Mann heißt Jonas.|T
Q: Lena geht es schlecht.|F`});

U({id:2, lvl:"A1", t:"Woher kommst du?", s:"Countries, languages & regular verbs", vb:"kommen,wohnen,lernen,sprechen",
g:`## Regular verbs: one pattern for hundreds of verbs
Take the infinitive (**wohnen**), remove **-en** to get the stem (**wohn-**), then add the ending:
|# Person | Ending | wohnen | kommen |
| ich | -e | wohne | komme |
| du | -st | wohnst | kommst |
| er / sie / es | -t | wohnt | kommt |
| wir | -en | wohnen | kommen |
| ihr | -t | wohnt | kommt |
| sie / Sie | -en | wohnen | kommen |
> Memory trick: **e – st – t – en – t – en**.
## The verb is always in position 2
* Ich komme aus Pakistan. = I come from Pakistan.
* Wo wohnst du? = Where do you live?
## Yes/no questions start with the verb
* Sprichst du Deutsch? = Do you speak German?
* Kommt ihr aus der Schweiz? = Are you from Switzerland?
> **sprechen** changes its vowel: du **sprichst**, er **spricht**. Only the du and er/sie/es forms change.`,
v:`kommen|to come
wohnen|to live (reside)
sprechen|to speak
lernen|to learn
woher|where from
wo|where
aus|from, out of
in|in
Deutschland|Germany
Österreich|Austria
die Schweiz|Switzerland
Deutsch|German (language)
Englisch|English
die Sprache|language
das Land|country
die Stadt|city
er|he
sie|she, they
wir|we
ihr|you (plural, informal)`,
x:`Woher kommst du?|Where do you come from?
Ich komme aus Pakistan.|I come from Pakistan.
Wo wohnst du?|Where do you live?
Ich wohne in Berlin.|I live in Berlin.
Sprichst du Deutsch?|Do you speak German?
Ich spreche ein bisschen Deutsch.|I speak a little German.
Sie kommt aus Österreich.|She comes from Austria.
Wir lernen Deutsch.|We are learning German.
Er wohnt in Hamburg.|He lives in Hamburg.
Kommt ihr aus der Schweiz?|Do you come from Switzerland?`,
c:`Ich ___ aus Spanien.|komme|kommst,kommt
Wo ___ du?|wohnst|wohne,wohnt
Er ___ in Wien.|wohnt|wohnst,wohnen
Wir ___ Deutsch.|lernen|lernt,lernst
Ihr ___ aus Italien.|kommt|kommen,kommst
Sie (they) ___ in Köln.|wohnen|wohnt,wohnst
___ kommst du?|Woher|Wo,Wie
Du ___ gut Deutsch.|sprichst|sprechst,spricht
Sie (she) ___ Englisch.|spricht|sprecht,sprichst
Ich wohne ___ München.|in|aus,nach`,
d:`A: Woher kommst du, Sara?
B: Ich komme aus Pakistan, aus Lahore.
A: Und wo wohnst du jetzt?
B: Jetzt wohne ich in Berlin. Ich lerne Deutsch.
A: Du sprichst schon sehr gut!
Q: Sara kommt aus Lahore.|T
Q: Sara wohnt jetzt in Lahore.|F`});

U({id:3, lvl:"A1", t:"Zahlen & Zeit", s:"Numbers, time & days", vb:"",
g:`## Numbers 0–20
| 0 null | 1 eins | 2 zwei | 3 drei |
| 4 vier | 5 fünf | 6 sechs | 7 sieben |
| 8 acht | 9 neun | 10 zehn | 11 elf |
| 12 zwölf | 13 dreizehn | 16 sechzehn | 17 siebzehn |
## Tens, and numbers like 21
20 zwanzig, 30 dreißig, 40 vierzig, 50 fünfzig, 60 sechzig, 70 siebzig, 80 achtzig, 90 neunzig, 100 hundert.
German says the **ones first**: 21 = one-and-twenty.
* einundzwanzig = 21
* fünfunddreißig = 35
## Telling the time
* Wie spät ist es? = What time is it?
* Es ist drei Uhr. = It's three o'clock.
* Es ist Viertel nach drei. = It's quarter past three.
* Es ist Viertel vor vier. = It's quarter to four.
> Watch out: **halb vier** means half-way **to** four, so 3:30, not 4:30.
## Days and times
* am Montag = on Monday
* um acht Uhr = at eight o'clock`,
v:`null|zero
eins|one
zwei|two
drei|three
vier|four
fünf|five
sechs|six
sieben|seven
acht|eight
neun|nine
zehn|ten
zwölf|twelve
zwanzig|twenty
hundert|hundred
die Uhr|clock, o'clock
die Stunde|hour
die Minute|minute
der Montag|Monday
der Freitag|Friday
der Sonntag|Sunday
heute|today
morgen|tomorrow`,
x:`Wie spät ist es?|What time is it?
Es ist drei Uhr.|It's three o'clock.
Es ist halb vier.|It's half past three.
Der Kurs beginnt um neun Uhr.|The course starts at nine o'clock.
Am Montag arbeite ich.|I work on Monday.
Ich bin dreiundzwanzig Jahre alt.|I am twenty-three years old.
Wie alt bist du?|How old are you?
Heute ist Freitag.|Today is Friday.
Es ist Viertel nach acht.|It's quarter past eight.
Bis Sonntag!|See you on Sunday!`,
c:`3:30 = Es ist ___ vier.|halb|Viertel,um
8:15 = Es ist Viertel ___ acht.|nach|vor,um
7:45 = Es ist Viertel ___ acht.|vor|nach,halb
21 = ___|einundzwanzig|zwanzigeins,zweiundzwanzig
16 = ___|sechzehn|sechszehn,sechzig
70 = ___|siebzig|siebenzig,siebzehn
Der Film beginnt ___ acht Uhr.|um|am,im
___ Sonntag schlafe ich lange.|Am|Um,Im
Wie alt ___ du?|bist|bin,ist
Ich bin 30 ___ alt.|Jahre|Jahr,Uhr`,
d:`A: Entschuldigung, wie spät ist es?
B: Es ist halb neun.
A: Oh nein! Mein Kurs beginnt um neun Uhr.
B: Kein Problem, Sie haben noch dreißig Minuten.
Q: Es ist 8:30 Uhr.|T
Q: Der Kurs beginnt um zehn Uhr.|F`});

U({id:4, lvl:"A1", t:"Meine Familie", s:"Family, haben & my/your", vb:"haben",
g:`## haben (to have)
| ich habe | du hast | er/sie/es hat |
| wir haben | ihr habt | sie/Sie haben |
## Every noun has a gender
**der** (masculine), **die** (feminine), **das** (neuter). Plural is always **die**. Always learn a noun with its article.
* der Vater, die Mutter, das Kind
## my and your
Possessives follow the gender of the noun that comes after them.
|# | masculine / neuter | feminine / plural |
| my | mein Vater, mein Kind | meine Mutter, meine Eltern |
| your | dein Bruder | deine Schwester |
| his | sein Sohn | seine Tochter |
| her | ihr Mann | ihre Familie |
* Das ist meine Schwester. = This is my sister.
* Ist das dein Sohn? = Is that your son?
> After **haben**, a masculine noun takes **einen**: Ich habe **einen** Bruder. You'll learn why in unit 5.`,
v:`die Familie|family
die Mutter|mother
der Vater|father
die Eltern|parents
der Bruder|brother
die Schwester|sister
die Geschwister|siblings
der Sohn|son
die Tochter|daughter
das Kind|child
die Oma|grandma
der Opa|grandpa
der Mann|man, husband
verheiratet|married
ledig|single
haben|to have
mein|my
dein|your`,
x:`Das ist meine Mutter.|This is my mother.
Ich habe einen Bruder.|I have a brother.
Hast du Geschwister?|Do you have siblings?
Mein Vater ist Lehrer.|My father is a teacher.
Wir haben zwei Kinder.|We have two children.
Meine Schwester heißt Maria.|My sister is called Maria.
Ist das dein Sohn?|Is that your son?
Meine Eltern wohnen in Lahore.|My parents live in Lahore.
Sie ist verheiratet.|She is married.
Meine Oma ist achtzig Jahre alt.|My grandma is eighty years old.`,
c:`Ich ___ eine Schwester.|habe|hast,hat
___ du Kinder?|Hast|Habe,Hat
Er ___ zwei Brüder.|hat|habt,hast
Das ist ___ Vater.|mein|meine,meinen
Das ist ___ Mutter.|meine|mein,meiner
Wie heißt ___ Bruder?|dein|deine,du
Wir ___ einen Hund.|haben|habt,hat
Ihr ___ ein Auto.|habt|haben,hat
___ Eltern wohnen in Wien.|Meine|Mein,Meinen
Das ist ___ Kind.|mein|meine,meiner`,
d:`A: Ist das ein Foto von deiner Familie?
B: Ja! Das ist mein Vater und das ist meine Mutter.
A: Und wer ist das?
B: Das ist mein Bruder Ali. Er ist zwanzig.
A: Hast du auch eine Schwester?
B: Nein, ich habe keine Schwester.
Q: Ali ist der Bruder.|T
Q: Die Person hat eine Schwester.|F`});

U({id:5, lvl:"A1", t:"Essen & Trinken", s:"Food, ordering & the accusative", vb:"essen,trinken,möchten,nehmen",
g:`## Ordering politely with möchten (would like)
| ich möchte | du möchtest | er/sie/es möchte |
| wir möchten | ihr möchtet | sie/Sie möchten |
* Ich möchte einen Kaffee, bitte. = I'd like a coffee, please.
## The accusative: only masculine changes
The thing you eat, drink, buy or have is the **object** (accusative). Only masculine words change:
|# | masculine | feminine | neuter |
| subject | der / ein / kein | die / eine / keine | das / ein / kein |
| object | **den / einen / keinen** | die / eine / keine | das / ein / kein |
* Ich nehme den Fisch. = I'll have the fish.
* Ich trinke keinen Alkohol. = I don't drink alcohol.
## Verbs that change their vowel
|# | essen | nehmen |
| ich | esse | nehme |
| du | **isst** | **nimmst** |
| er/sie/es | **isst** | **nimmt** |
> **kein** means "no / not a": Ich esse **kein** Fleisch. = I don't eat meat.`,
v:`das Essen|food, meal
das Wasser|water
der Kaffee|coffee
der Tee|tea
die Milch|milk
der Saft|juice
das Brot|bread
der Käse|cheese
das Ei|egg
der Apfel|apple
das Fleisch|meat
der Fisch|fish
das Gemüse|vegetables
der Reis|rice
essen|to eat
trinken|to drink
möchten|would like
lecker|delicious
die Rechnung|bill`,
x:`Ich möchte einen Kaffee, bitte.|I'd like a coffee, please.
Was möchtest du trinken?|What would you like to drink?
Ich esse gern Reis.|I like eating rice.
Ich trinke keinen Alkohol.|I don't drink alcohol.
Das Brot ist sehr lecker.|The bread is very tasty.
Ich nehme den Fisch.|I'll have the fish.
Die Rechnung, bitte!|The bill, please!
Er isst kein Fleisch.|He doesn't eat meat.
Möchten Sie einen Tee?|Would you like a tea?
Zum Frühstück esse ich ein Ei.|For breakfast I eat an egg.`,
c:`Ich möchte ___ Kaffee.|einen|ein,eine
Ich möchte ___ Wasser.|ein|einen,eine
Ich esse ___ Apfel.|einen|ein,eine
Er isst ___ Fleisch.|kein|keinen,keine
Ich trinke ___ Saft.|keinen|kein,keine
Was ___ du essen?|möchtest|möchte,möchtet
Er ___ einen Tee.|möchte|möchtet,möchten
Du ___ zu viel Schokolade.|isst|esst,esse
Ich ___ den Fisch.|nehme|nimmst,nimmt
Sie (she) ___ eine Pizza.|nimmt|nehmt,nehme`,
d:`A: Guten Tag! Was möchten Sie trinken?
B: Ich möchte ein Wasser, bitte.
A: Und was möchten Sie essen?
B: Ich nehme den Reis mit Gemüse.
A: Gern. Sonst noch etwas?
B: Nein, danke.
Q: Der Gast möchte ein Wasser.|T
Q: Der Gast nimmt den Fisch.|F`});

U({id:6, lvl:"A1", t:"Meine Wohnung", s:"Home, furniture & der/die/das", vb:"",
g:`## Guessing der, die or das
There is no perfect rule, but these patterns help:
|# die | das | der |
| -ung, -heit, -keit, -e (often) | -chen, -lein, -um | days, months, seasons |
| die Wohnung, die Lampe | das Mädchen, das Museum | der Montag, der Mai |
## es gibt = there is / there are
**es gibt** is followed by the accusative, so masculine nouns take **einen**.
* Es gibt einen Balkon. = There is a balcony.
* Es gibt keine Küche. = There's no kitchen.
## Describing with sein + adjective
After sein, the adjective has **no ending**.
* Die Küche ist klein. = The kitchen is small.
* Die Zimmer sind hell. = The rooms are bright.
> To replace a noun, use its gender: der Tisch → **er**, die Lampe → **sie**, das Bett → **es**. Die Lampe ist neu. **Sie** ist schön.`,
v:`die Wohnung|apartment, flat
das Haus|house
das Zimmer|room
die Küche|kitchen
das Bad|bathroom
das Schlafzimmer|bedroom
der Balkon|balcony
der Tisch|table
der Stuhl|chair
das Bett|bed
das Sofa|sofa
der Schrank|wardrobe, cupboard
die Lampe|lamp
das Fenster|window
groß|big
klein|small
hell|bright
teuer|expensive
billig|cheap
die Miete|rent`,
x:`Meine Wohnung hat drei Zimmer.|My flat has three rooms.
Die Küche ist sehr klein.|The kitchen is very small.
Es gibt einen Balkon.|There is a balcony.
Das Schlafzimmer ist hell.|The bedroom is bright.
Die Miete ist zu teuer.|The rent is too expensive.
Im Wohnzimmer steht ein Sofa.|There is a sofa in the living room.
Wo ist das Bad?|Where is the bathroom?
Das Haus ist alt, aber schön.|The house is old but beautiful.
Ich suche eine Wohnung.|I'm looking for a flat.
Der Tisch ist neu.|The table is new.`,
c:`___ Tisch ist groß.|Der|Die,Das
___ Lampe ist neu.|Die|Der,Das
___ Zimmer ist klein.|Das|Der,Die
___ Mädchen spielt.|Das|Die,Der
___ Wohnung ist hell.|Die|Der,Das
Es gibt ___ Balkon.|einen|ein,eine
Es gibt ___ Küche.|eine|einen,ein
Das Sofa ist neu. ___ ist bequem.|Es|Er,Sie
Die Wohnung ist nicht groß, sie ist ___.|klein|teuer,hell
Die Stühle ___ neu.|sind|ist,seid`,
d:`A: Wie ist deine neue Wohnung?
B: Sie ist super! Sie hat zwei Zimmer und einen Balkon.
A: Ist sie teuer?
B: Nein, die Miete ist nicht so hoch. Aber die Küche ist sehr klein.
Q: Die Wohnung hat einen Balkon.|T
Q: Die Küche ist groß.|F`});

U({id:7, lvl:"A1", t:"Mein Tag", s:"Daily routine & separable verbs", vb:"schlafen,arbeiten,fahren",
g:`## Separable verbs split in two
Some verbs have a prefix that jumps to the **end** of the sentence.
|# Infinitive | Sentence |
| aufstehen (get up) | Ich stehe um 7 Uhr **auf**. |
| einkaufen (shop) | Wir kaufen am Samstag **ein**. |
| anrufen (call) | Ich rufe dich **an**. |
| fernsehen (watch TV) | Er sieht jeden Abend **fern**. |
## Time first? The verb stays second
Starting with a time phrase is very natural in German. The subject then moves **after** the verb.
* Ich frühstücke um acht. = I have breakfast at eight.
* Um acht frühstücke ich. = At eight I have breakfast.
## How often?
immer (always) · oft (often) · manchmal (sometimes) · nie (never)
> **arbeiten** adds an extra e: du arbeit**e**st, er arbeit**e**t. **schlafen** and **fahren** get an umlaut: du schläfst, er fährt.`,
v:`aufstehen|to get up
frühstücken|to have breakfast
arbeiten|to work
einkaufen|to go shopping
kochen|to cook
fernsehen|to watch TV
anrufen|to call (phone)
schlafen|to sleep
der Morgen|morning
der Mittag|midday
der Abend|evening
die Nacht|night
früh|early
spät|late
immer|always
oft|often
manchmal|sometimes
nie|never
dann|then
danach|afterwards`,
x:`Ich stehe um sieben Uhr auf.|I get up at seven o'clock.
Um acht Uhr frühstücke ich.|At eight o'clock I have breakfast.
Dann fahre ich zur Arbeit.|Then I go to work.
Am Abend sehe ich fern.|In the evening I watch TV.
Ich rufe meine Mutter an.|I'm calling my mother.
Am Samstag kaufe ich ein.|On Saturday I go shopping.
Manchmal koche ich mit Freunden.|Sometimes I cook with friends.
Er steht nie früh auf.|He never gets up early.
Wann stehst du auf?|When do you get up?
Danach schlafe ich.|Afterwards I sleep.`,
c:`Ich ___ um sechs Uhr auf.|stehe|aufstehe,steht
Er ruft seine Freundin ___.|an|auf,ein
Wir kaufen am Montag ___.|ein|an,aus
Am Abend ___ ich fern.|sehe|siehst,sieht
Um 7 Uhr ___ ich.|frühstücke|frühstückst,frühstückt
Heute ___ ich lange.|schlafe|schläft,schläfst
Du ___ zu viel.|schläfst|schlafst,schläft
Morgen ___ ich nicht.|arbeite|arbeitest,arbeitet
Er ___ jeden Tag.|arbeitet|arbeitt,arbeiten
Du ___ mit dem Bus.|fährst|fahrst,fährt`,
d:`A: Wann stehst du auf?
B: Ich stehe um sechs Uhr auf. Dann frühstücke ich.
A: So früh! Und wann arbeitest du?
B: Von acht bis vier. Am Abend koche ich und sehe fern.
Q: Die Person steht um sechs Uhr auf.|T
Q: Die Person arbeitet am Abend.|F`});

U({id:8, lvl:"A1", t:"In der Stadt", s:"Places, directions & transport", vb:"gehen,fahren",
g:`## Asking the way
* Wo ist der Bahnhof? = Where is the train station?
* Wie komme ich zum Bahnhof? = How do I get to the station?
## zum or zur?
**zu** + article melts together: **zum** = zu dem (der / das words), **zur** = zu der (die words).
|# der Bahnhof | das Kino | die Post |
| zum Bahnhof | zum Kino | zur Post |
## Transport: mit + dem / der
* mit dem Bus, mit dem Auto, mit dem Fahrrad
* mit der U-Bahn, mit der Straßenbahn
* zu Fuß = on foot
## Giving directions (polite imperative)
Verb first, then **Sie**: Gehen Sie geradeaus! Fahren Sie links!
- links = left, rechts = right, geradeaus = straight ahead
> **gehen** means going on foot. For any vehicle, use **fahren** (du fährst, er fährt).`,
v:`der Bahnhof|train station
die Post|post office
die Bank|bank
der Supermarkt|supermarket
die Apotheke|pharmacy
das Kino|cinema
das Museum|museum
die Haltestelle|(bus) stop
die Straße|street
der Bus|bus
die U-Bahn|underground, subway
das Auto|car
das Fahrrad|bicycle
links|left
rechts|right
geradeaus|straight ahead
weit|far
nah|near
fahren|to drive, to go (by vehicle)
gehen|to go, to walk`,
x:`Wo ist der Bahnhof?|Where is the train station?
Wie komme ich zur Post?|How do I get to the post office?
Gehen Sie geradeaus und dann links.|Go straight ahead and then left.
Die Apotheke ist rechts.|The pharmacy is on the right.
Ich fahre mit dem Bus.|I'm going by bus.
Ist das weit?|Is that far?
Nein, das ist ganz nah.|No, it's very close.
Wir gehen heute ins Kino.|We're going to the cinema today.
Entschuldigung, gibt es hier eine Bank?|Excuse me, is there a bank here?
Er fährt mit dem Fahrrad zur Arbeit.|He cycles to work.`,
c:`Wie komme ich ___ Bahnhof?|zum|zur,zu
Wie komme ich ___ Apotheke?|zur|zum,zu
Ich fahre mit ___ Bus.|dem|der,den
Ich fahre mit ___ U-Bahn.|der|dem,die
___ Sie geradeaus!|Gehen|Geht,Gehst
Du ___ mit dem Auto.|fährst|fahrst,fährt
Er ___ zu Fuß.|geht|gehst,gehe
Das Kino ist nicht weit, es ist ___.|nah|links,groß
Wir gehen ___ Kino.|ins|im,in
Ich gehe ___ Fuß.|zu|mit,auf`,
d:`A: Entschuldigung, wo ist der Bahnhof?
B: Gehen Sie geradeaus und dann die zweite Straße rechts.
A: Ist das weit?
B: Nein, nur fünf Minuten zu Fuß.
A: Vielen Dank!
Q: Der Bahnhof ist weit.|F
Q: Man geht die zweite Straße rechts.|T`});

U({id:9, lvl:"A1", t:"Freizeit", s:"Hobbies, gern & können / wollen", vb:"können,wollen,lesen,spielen",
g:`## Saying what you like doing: gern
Add **gern** after the verb. **lieber** = prefer, **am liebsten** = like most of all.
* Ich spiele gern Fußball. = I like playing football.
* Ich lese lieber. = I prefer reading.
* Am liebsten schwimme ich. = I like swimming best.
## Modal verbs: können (can) and wollen (want)
|# | können | wollen |
| ich | kann | will |
| du | kannst | willst |
| er/sie/es | kann | will |
| wir | können | wollen |
| ihr | könnt | wollt |
| sie/Sie | können | wollen |
## The sentence bracket
The modal verb is in position 2. The main verb goes to the **end** in the infinitive.
* Ich kann gut schwimmen. = I can swim well.
* Am Wochenende will ich reisen. = At the weekend I want to travel.
> **ich will** means "I want", not "I will". It can sound pushy. For polite wishes use **ich möchte**.`,
v:`das Hobby|hobby
die Freizeit|free time
spielen|to play
lesen|to read
schwimmen|to swim
tanzen|to dance
singen|to sing
reisen|to travel
der Sport|sport
der Fußball|football
die Musik|music
das Buch|book
der Film|film
das Spiel|game
gern|gladly, like to
können|can, to be able to
wollen|to want
das Wochenende|weekend
zusammen|together`,
x:`Ich spiele gern Fußball.|I like playing football.
Was machst du in deiner Freizeit?|What do you do in your free time?
Ich lese lieber Bücher.|I prefer reading books.
Kannst du schwimmen?|Can you swim?
Ich kann nicht gut tanzen.|I can't dance well.
Am Wochenende will ich reisen.|At the weekend I want to travel.
Wir hören zusammen Musik.|We listen to music together.
Sie singt sehr gern.|She loves singing.
Willst du ins Kino gehen?|Do you want to go to the cinema?
Mein Hobby ist Kochen.|My hobby is cooking.`,
c:`Ich ___ gut schwimmen.|kann|kannst,könnt
___ du Gitarre spielen?|Kannst|Kann,Könnt
Er ___ Deutsch lernen.|will|willst,wollt
Wir ___ heute tanzen.|wollen|wollt,will
Ich kann gut ___.|kochen|koche,kocht
Sie ___ gern Bücher.|liest|lest,lese
Ich spiele ___ Tennis als Fußball.|lieber|gern,am liebsten
___ liebsten schwimme ich.|Am|Im,Um
Ihr ___ sehr gut singen.|könnt|kann,können
Ich ___ am Wochenende reisen.|will|willst,wollt`,
d:`A: Was machst du am Wochenende?
B: Ich spiele Fußball. Kannst du auch Fußball spielen?
A: Nein, nicht gut. Ich schwimme lieber.
B: Dann gehen wir zusammen schwimmen!
Q: B spielt am Wochenende Fußball.|T
Q: A spielt sehr gut Fußball.|F`});

U({id:10, lvl:"A1", t:"Einkaufen", s:"Clothes, colours & prices", vb:"tragen,kaufen",
g:`## Asking about prices
* Was kostet die Jacke? = How much is the jacket? (one thing → kostet)
* Was kosten die Schuhe? = How much are the shoes? (plural → kosten)
## Do you like it? gefallen
In German, the thing **pleases you**. The thing is the subject; you are **mir / dir**.
* Die Jacke gefällt mir. = I like the jacket.
* Die Schuhe gefallen mir. = I like the shoes.
* Wie gefällt dir das Kleid? = How do you like the dress?
## this one: dieser
dieser works like der: **dieser** Pullover, **diese** Jacke, **dieses** Kleid, **diese** Schuhe. As an object, masculine becomes **diesen**.
* Ich nehme diesen Pullover. = I'll take this sweater.
## Colours
rot · blau · grün · gelb · schwarz · weiß · grau · braun
> **tragen** (to wear) changes: du trägst, er trägt.`,
v:`die Kleidung|clothes
die Hose|trousers
das Hemd|shirt
das Kleid|dress
die Jacke|jacket
der Schuh|shoe
der Pullover|sweater
die Größe|size
der Preis|price
das Geld|money
kosten|to cost
kaufen|to buy
tragen|to wear, to carry
rot|red
blau|blue
schwarz|black
weiß|white
grün|green
der Euro|euro`,
x:`Was kostet die Jacke?|How much is the jacket?
Die Schuhe kosten fünfzig Euro.|The shoes cost fifty euros.
Ich suche eine Hose in Größe M.|I'm looking for trousers in size M.
Wie gefällt dir das Kleid?|How do you like the dress?
Der Pullover gefällt mir gut.|I really like the sweater.
Haben Sie das auch in Blau?|Do you have that in blue too?
Das Hemd ist zu groß.|The shirt is too big.
Ich nehme diese Schuhe.|I'll take these shoes.
Kann ich mit Karte bezahlen?|Can I pay by card?
Sie trägt eine schwarze Jacke.|She's wearing a black jacket.`,
c:`Was ___ das Hemd?|kostet|kosten,kostest
Was ___ die Schuhe?|kosten|kostet,koste
Die Jacke gefällt ___.|mir|mich,ich
Die Schuhe ___ mir.|gefallen|gefällt,gefallt
Ich kaufe ___ Pullover.|diesen|dieser,dieses
___ Kleid ist schön.|Dieses|Dieser,Diese
Er ___ eine Brille.|trägt|tragt,trägst
Welche ___ haben Sie? – M.|Größe|Preis,Geld
Kann ich mit Karte ___?|bezahlen|bezahle,bezahlt
Die Hose ist nicht billig, sie ist ___.|teuer|klein,rot`,
d:`A: Guten Tag, ich suche einen Pullover.
B: Welche Größe brauchen Sie?
A: Größe L. Haben Sie ihn in Grün?
B: Ja, hier. Er kostet vierzig Euro.
A: Super, der gefällt mir. Ich nehme ihn!
Q: Der Pullover kostet vierzig Euro.|T
Q: Die Person sucht eine Jacke.|F`});

U({id:11, lvl:"A1", t:"Gesundheit", s:"Body, the doctor & müssen / dürfen", vb:"müssen,dürfen,sollen",
g:`## Saying what hurts
* Mein Kopf tut weh. = My head hurts.
* Meine Füße tun weh. = My feet hurt. (plural → tun)
* Ich habe Kopfschmerzen. = I have a headache.
## müssen (must), dürfen (may), sollen (should)
|# | müssen | dürfen | sollen |
| ich | muss | darf | soll |
| du | musst | darfst | sollst |
| er/sie/es | muss | darf | soll |
| wir | müssen | dürfen | sollen |
| ihr | müsst | dürft | sollt |
| sie/Sie | müssen | dürfen | sollen |
> Trap: **nicht müssen** = don't have to. **nicht dürfen** = must not (forbidden).
## Giving advice: the du-imperative
Take the du form and drop **-st**: du trinkst → **Trink!** du nimmst → **Nimm!**
* Trink viel Wasser! = Drink lots of water!
* Nimm diese Tablette! = Take this pill!`,
v:`der Kopf|head
der Bauch|stomach, belly
der Rücken|back
der Hals|throat, neck
das Bein|leg
der Arm|arm
die Hand|hand
der Fuß|foot
das Auge|eye
krank|sick
gesund|healthy
der Arzt|doctor
die Tablette|pill
das Fieber|fever
die Schmerzen|pain
der Termin|appointment
müssen|must, to have to
dürfen|may, to be allowed to
wehtun|to hurt`,
x:`Ich bin krank.|I'm sick.
Mein Kopf tut weh.|My head hurts.
Ich habe Bauchschmerzen.|I have a stomach ache.
Ich brauche einen Termin.|I need an appointment.
Sie müssen im Bett bleiben.|You must stay in bed.
Nimm diese Tablette!|Take this pill!
Du darfst nicht rauchen.|You must not smoke.
Ich habe Fieber.|I have a fever.
Trink viel Wasser!|Drink a lot of water!
Gute Besserung!|Get well soon!`,
c:`Ich ___ zum Arzt gehen.|muss|musst,müssen
Du ___ viel schlafen.|musst|muss,müsst
Hier ___ man nicht rauchen.|darf|darfst,dürfen
Mein Bein ___ weh.|tut|tun,tust
Meine Füße ___ weh.|tun|tut,tust
___ viel Wasser!|Trink|Trinkst,Trinkt
___ die Tablette!|Nimm|Nehm,Nimmst
Was ___ ich tun, Doktor?|soll|sollst,sollen
Ich habe ___.|Kopfschmerzen|Kopf weh,krank
Wir ___ heute nicht arbeiten.|müssen|muss,müsst`,
d:`A: Guten Tag. Was fehlt Ihnen?
B: Ich habe Halsschmerzen und Fieber.
A: Sie haben eine Erkältung. Sie müssen viel trinken und im Bett bleiben.
B: Darf ich arbeiten?
A: Nein, bitte bleiben Sie drei Tage zu Hause.
Q: Die Person hat Fieber.|T
Q: Die Person darf morgen arbeiten.|F`});

U({id:12, lvl:"A1", t:"Was hast du gemacht?", s:"Talking about the past: Perfekt", vb:"",
g:`## The Perfekt: everyday past tense
Spoken German uses the Perfekt for almost everything in the past. It has two parts:
**haben / sein** (position 2) + **past participle** (at the end).
* Ich habe Fußball gespielt. = I played football.
* Ich bin ins Kino gegangen. = I went to the cinema.
## Building the participle
|# Type | Rule | Examples |
| regular | ge- + stem + -t | machen → gemacht, kaufen → gekauft |
| irregular | ge- + stem + -en (stem may change) | essen → gegessen, trinken → getrunken |
## haben or sein?
Most verbs use **haben**. Verbs of **movement from A to B** or **change of state** use **sein**: gehen, fahren, kommen, fliegen, aufstehen, bleiben.
* Sie ist nach Berlin gefahren. = She went to Berlin.
## war and hatte
For **sein** and **haben** themselves, Germans usually say **war** (was) and **hatte** (had).
* Ich war krank. = I was sick.
* Ich hatte keine Zeit. = I had no time.`,
v:`gestern|yesterday
letzte Woche|last week
gemacht|done, made
gekauft|bought
gespielt|played
gearbeitet|worked
gegessen|eaten
getrunken|drunk
gesehen|seen
gelesen|read (past)
geschlafen|slept
gegangen|gone
gefahren|driven, gone
gekommen|come
war|was
hatte|had`,
x:`Was hast du gestern gemacht?|What did you do yesterday?
Ich habe Fußball gespielt.|I played football.
Wir haben Pizza gegessen.|We ate pizza.
Ich bin ins Kino gegangen.|I went to the cinema.
Er hat einen Film gesehen.|He watched a film.
Sie ist nach Berlin gefahren.|She went to Berlin.
Ich war gestern krank.|I was sick yesterday.
Hast du gut geschlafen?|Did you sleep well?
Letzte Woche hatte ich viel Arbeit.|Last week I had a lot of work.
Wir haben lange gearbeitet.|We worked for a long time.`,
c:`Ich ___ einen Kuchen gekauft.|habe|bin,hat
Er ___ nach Hause gegangen.|ist|hat,sind
Wir haben Tee ___.|getrunken|trinken,getrinkt
Hast du das Buch ___?|gelesen|gelest,lesen
Sie sind nach Wien ___.|gefahren|gefährt,fahren
Ich habe gestern viel ___.|gearbeitet|gearbeit,arbeitet
Gestern ___ ich müde.|war|bin,hatte
Wir ___ keine Zeit.|hatten|waren,hattet
Was hast du ___?|gemacht|gemachen,macht
Ihr ___ spät gekommen.|seid|habt,sind`,
d:`A: Was hast du am Wochenende gemacht?
B: Am Samstag habe ich gearbeitet. Am Sonntag bin ich ins Kino gegangen.
A: Welchen Film hast du gesehen?
B: Eine Komödie. Sie war sehr lustig!
Q: B hat am Samstag gearbeitet.|T
Q: Der Film war langweilig.|F`});
