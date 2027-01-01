// Buchstabe, Lautbrücke, Beispiel, Bedeutung, Aussprache
const alphabet = `Ч|č|чай|Tee|Wie č in čaj, aber weicher. Hebe die Zungenmitte etwas an.
Ш|š|шко́ла|Schule|Wie š in škola, aber härter. Nimm die Zungenspitze etwas zurück.
Ж|ž|жена́|Ehefrau|Wie ž in žena, etwas weiter hinten. Lass die Stimme mitschwingen.
Ц|c|цена́|Preis|Wie c in cena. Sprich t und s zusammen.
Х|ch|хлеб|Brot|Wie ch in chlieb oder chléb.
Щ|langes weiches š|щи|Kohlsuppe|Halte ein weiches š mit angehobener Zungenmitte. Kein separates č.
А|a|ма́ма|Mama|Betont wie a in mama. Die Länge ist im Russischen nicht bedeutungsunterscheidend.
К|k|кот|Kater|Wie k in kocúr oder kocour.
М|m|мост|Brücke|Wie m in most. Schon kannst du den Namen der App lesen.
О|o|окно́|Fenster|Betont wie o in oko. Vor der betonten Silbe klingt о oft wie ein kurzes a.
Т|t|там|dort|Wie t in tam. Vor и wird т meist weich wie ť.
В|v|вода́|Wasser|Wie v in voda. Am Wortende oft wie f.
Н|n|нос|Nase|Wie n in nos. Lass dich vom lateinischen H nicht täuschen.
Р|r|рука́|Hand, Arm|Rolle das r wie in ruka.
С|s|сыр|Käse|Wie s in syr oder sýr. Für den Laut c brauchst du Ц.
У|u|у́хо|Ohr|Wie u in ucho. Die Form erinnert an ein y.
Е|je / e|есть|essen|Am Wortanfang wie je. Nach Konsonanten meist e mit weichem Konsonanten davor.
Б|b|брат|Bruder|Wie b in brat oder bratr.
Г|g|го́род|Stadt|Wie g in guma. Wo du h kennst, steht oft г, etwa in гора́ und hora.
Д|d|дом|Haus|Wie d in dom oder dům. Vor и meist weich wie ď.
З|z|зима́|Winter|Stimmhaft wie z in zima.
И|i|и́мя|Name|Wie i, meist mit weichem Konsonanten davor.
Й|j|мой|mein|Wie j am Ende von môj oder můj.
Л|l|лес|Wald|In лес weich wie slowakisches ľ. Vor а klingt л dunkler.
П|p|па́па|Papa|Wie p in papier oder papír.
Ф|f|фо́то|Foto|Wie f in foto.
Э|e|э́то|das hier|Ein e ohne j am Anfang, ähnlich wie in Eva.
Ё|jo / o|ёлка|Tannenbaum|Am Wortanfang jo. Nach weichen Konsonanten o. Meist betont und oft als е gedruckt.
Ю|ju / u|юг|Süden|Am Anfang ju, nach einem weichen Konsonanten u.
Я|ja / a|я́блоко|Apfel|Am Anfang betont wie ja, nach einem weichen Konsonanten a.
Ы|dunkles i|ры́ба|Fisch|Anders als y in ryba. Sprich i und zieh die Zunge etwas zurück. Runde die Lippen nicht.
Ь|Weichheitszeichen|день|Tag|Kein eigener Laut. In день macht es aus н ein ň wie im slowakischen deň.
Ъ|Trennzeichen|съесть|aufessen|Kein eigener Laut. In съесть bleibt с hart und е beginnt mit j.`.split('\n').map(row=>row.split('|'))

// Russisch, Deutsch, Slowakisch, Tschechisch
const words = Object.entries({
'Erste Gespräche':`Приве́т!|Hallo!|Ahoj!|Ahoj!
Здра́вствуйте!|Guten Tag!|Dobrý deň!|Dobrý den!
До́брое у́тро!|Guten Morgen!|Dobré ráno!|Dobré ráno!
Пока́!|Tschüss!|Čau!|Čau!
До свида́ния!|Auf Wiedersehen!|Do videnia!|Na shledanou!
спаси́бо|danke|ďakujem|děkuji
пожа́луйста|bitte|prosím|prosím
Извини́те!|Entschuldigen Sie!|Prepáčte!|Promiňte!
да|ja|áno|ano
нет|nein|nie|ne
Как дела́?|Wie geht’s?|Ako sa máš?|Jak se máš?
хорошо́|gut|dobre|dobře
пло́хо|schlecht|zle|špatně
Я не понима́ю.|Ich verstehe nicht.|Nerozumiem.|Nerozumím.
Повтори́те, пожа́луйста.|Bitte wiederholen Sie das.|Zopakujte to, prosím.|Zopakujte to, prosím.`,
'Menschen':`я|ich|ja|já
ты|du|ty|ty
он|er|on|on
она́|sie (Einzahl)|ona|ona
мы|wir|my|my
вы|ihr / Sie|vy|vy
они́|sie (Mehrzahl)|oni|oni
друг|Freund|priateľ|kamarád
подру́га|Freundin|kamarátka|kamarádka
семья́|Familie|rodina|rodina
брат|Bruder|brat|bratr
сестра́|Schwester|sestra|sestra
ребёнок|Kind|dieťa|dítě
челове́к|Mensch|človek|člověk
и́мя|Name|meno|jméno`,
'Im Café':`чай|Tee|čaj|čaj
ко́фе|Kaffee|káva|káva
вода́|Wasser|voda|voda
молоко́|Milch|mlieko|mléko
хлеб|Brot|chlieb|chléb
сыр|Käse|syr|sýr
суп|Suppe|polievka|polévka
ры́ба|Fisch|ryba|ryba
мя́со|Fleisch|mäso|maso
я́блоко|Apfel|jablko|jablko
са́хар|Zucker|cukor|cukr
соль|Salz|soľ|sůl
лимо́н|Zitrone|citrón|citron
счёт|Rechnung|účet|účet
Ско́лько сто́ит?|Wie viel kostet es?|Koľko to stojí?|Kolik to stojí?`,
'Unterwegs':`где|wo|kde|kde
куда́|wohin|kam|kam
здесь|hier|tu|tady
там|dort|tam|tam
пря́мо|geradeaus|rovno|rovně
нале́во|nach links|doľava|doleva
напра́во|nach rechts|doprava|doprava
ря́дом|in der Nähe|nablízku|blízko
далеко́|weit|ďaleko|daleko
го́род|Stadt|mesto|město
у́лица|Straße|ulica|ulice
мост|Brücke|most|most
вокза́л|Bahnhof|stanica|nádraží
по́езд|Zug|vlak|vlak
биле́т|Fahrkarte|lístok|jízdenka
магази́н|Geschäft|obchod|obchod
дом|Haus|dom|dům
шко́ла|Schule|škola|škola`,
'Zahlen und Zeit':`ноль|null|nula|nula
оди́н|eins|jeden|jeden
два|zwei|dva|dva
три|drei|tri|tři
четы́ре|vier|štyri|čtyři
пять|fünf|päť|pět
шесть|sechs|šesť|šest
семь|sieben|sedem|sedm
во́семь|acht|osem|osm
де́вять|neun|deväť|devět
де́сять|zehn|desať|deset
сего́дня|heute|dnes|dnes
за́втра|morgen|zajtra|zítra
вчера́|gestern|včera|včera
сейча́с|jetzt|teraz|teď
день|Tag|deň|den
ночь|Nacht|noc|noc
час|Stunde|hodina|hodina`,
'Verben':`быть|sein|byť|být
жить|leben, wohnen|žiť, bývať|žít, bydlet
говори́ть|sprechen|hovoriť|mluvit
чита́ть|lesen|čítať|číst
писа́ть|schreiben|písať|psát
слу́шать|zuhören|počúvať|poslouchat
понима́ть|verstehen|rozumieť|rozumět
знать|wissen, kennen|vedieť, poznať|vědět, znát
хоте́ть|wollen|chcieť|chtít
мочь|können|môcť|moct
идти́|gehen|ísť|jít
е́хать|fahren|ísť vozidlom|jet vozidlem
есть|essen|jesť|jíst
пить|trinken|piť|pít
люби́ть|lieben|ľúbiť|milovat
рабо́тать|arbeiten|pracovať|pracovat`,
'Falsche Freunde':`позо́р|Schande|hanba|ostuda
чёрствый|altbacken|stvrdnutý|okoralý
кра́сный|rot|červený|červený
живо́т|Bauch|brucho|břicho
о́вощи|Gemüse|zelenina|zelenina
ме́сто|Platz, Ort|miesto|místo
ро́дина|Heimat|vlasť|vlast
неде́ля|Woche|týždeň|týden
вку́сный|lecker|chutný|chutný
забы́ть|vergessen|zabudnúť|zapomenout`
}).flatMap(([topic,list])=>list.split('\n').map(s=>[...s.split('|'),topic]))
const lessons = [
['Am Fluss','Das Verb „sein“ entfällt in der Gegenwart oft. Vergleiche „To je most“ mit „Это мост“.','Э́то мост.|Das ist eine Brücke.','Там река́.|Dort ist ein Fluss.','А вот и дом.|Und hier ist auch schon das Haus.','Wo ist der Fluss?|dort|hier|im Haus'],
['Frühstück','И bedeutet „und“, wie slowakisch und tschechisch „a“. Russisches а stellt oft zwei Dinge gegenüber.','Сейча́с у́тро.|Jetzt ist es Morgen.','Я пью чай с лимо́ном.|Ich trinke Tee mit Zitrone.','А брат пьёт ко́фе и ест хлеб.|Mein Bruder hingegen trinkt Kaffee und isst Brot.','Was trinkt der Bruder?|Kaffee|Tee|Wasser'],
['In der Stadt','Рядом с steht wie „vedľa“ für räumliche Nähe, verlangt im Russischen aber den Instrumental.','Я живу́ в Пра́ге.|Ich wohne in Prag.','Ря́дом с до́мом есть магази́н.|Neben dem Haus gibt es einen Laden.','До шко́лы я иду́ де́сять мину́т.|Zur Schule gehe ich zehn Minuten.','Was liegt neben dem Haus?|ein Laden|eine Schule|ein Bahnhof'],
['Am Wochenende','В воскресенье heißt „am Sonntag“. Неде́ля entspricht dagegen týždeň oder týden.','В суббо́ту мы е́дем за го́род.|Am Samstag fahren wir aus der Stadt.','Там мы гуля́ем в лесу́.|Dort gehen wir im Wald spazieren.','В воскресе́нье мы остаёмся до́ма и чита́ем.|Am Sonntag bleiben wir zu Hause und lesen.','Wann geht es in den Wald?|am Samstag|am Sonntag|am Freitag']
]
const dialogs = [
['Kennenlernen','Setze in der zweiten Zeile deinen eigenen Namen ein.','Приве́т! Как тебя́ зову́т?|Hallo! Wie heißt du?','Меня́ зову́т Са́ша. А тебя́?|Ich heiße Sascha. Und du?','Я А́нна. О́чень прия́тно!|Ich bin Anna. Freut mich!','Мне то́же!|Mich auch!'],
['Im Café','Мне …, пожалуйста funktioniert mit vielen Bestellungen. Versuche es auch mit ко́фе.','Что вы бу́дете?|Was möchten Sie?','Мне чай с лимо́ном, пожа́луйста.|Für mich bitte einen Tee mit Zitrone.','С са́харом?|Mit Zucker?','Нет, спаси́бо. Без са́хара.|Nein, danke. Ohne Zucker.'],
['Nach dem Weg fragen','Achte auf die höfliche Form идите. Zu einem Freund sagst du иди́.','Извини́те, где вокза́л?|Entschuldigung, wo ist der Bahnhof?','Иди́те пря́мо, пото́м нале́во.|Gehen Sie geradeaus, dann links.','Э́то далеко́?|Ist das weit?','Нет, пять мину́т пешко́м.|Nein, fünf Minuten zu Fuß.'],
['Sprachen','Sprich den zweiten Satz erst langsam und dann in einem Zug.','Вы говори́те по-ру́сски?|Sprechen Sie Russisch?','Немно́го. Я говорю́ по-слова́цки и по-че́шски.|Ein bisschen. Ich spreche Slowakisch und Tschechisch.','Вы меня́ понима́ете?|Verstehen Sie mich?','Да, но говори́те поме́дленнее, пожа́луйста.|Ja, aber sprechen Sie bitte etwas langsamer.']
]

const traps={
 'позо́р':'Pozor! heißt „Achtung!“. Auf Russisch sagst du Осторо́жно!',
 'чёрствый':'Čerstvý bedeutet „frisch“. Auf Russisch heißt das све́жий.',
 'кра́сный':'Krásny und krásný bedeuten „schön“. Das russische Wort dafür ist краси́вый.',
 'живо́т':'Život bedeutet „Leben“. Das heißt auf Russisch жизнь.',
 'о́вощи':'Ovocie und ovoce bedeuten „Obst“. Auf Russisch sagst du фру́кты.',
 'ме́сто':'Mesto und město bedeuten „Stadt“. Auf Russisch heißt das го́род.',
 'ро́дина':'Rodina bedeutet „Familie“. Das russische Wort ist семья́.',
 'неде́ля':'Nedeľa und neděle sind der Sonntag. Auf Russisch heißt er воскресе́нье.',
 'вку́сный':'Vkusný bedeutet „geschmackvoll“ im Sinne von stilvoll. Hier geht es ums Essen.',
 'забы́ть':'Zabiť und zabít bedeuten „töten“. Achte besonders auf das ы.'
}
