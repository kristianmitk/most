// Neue Themen hinten anhängen, damit gespeicherte Kartenpositionen gültig bleiben.
const topics = {
'Zu Hause':`кварти́ра|Wohnung|byt|byt
ко́мната|Zimmer|izba|pokoj
ку́хня|Küche|kuchyňa|kuchyně
ва́нная|Badezimmer|kúpeľňa|koupelna
дверь|Tür|dvere|dveře
окно́|Fenster|okno|okno
стол|Tisch|stôl|stůl
стул|Stuhl|stolička|židle
крова́ть|Bett|posteľ|postel
шкаф|Schrank|skriňa|skříň
ключ|Schlüssel|kľúč|klíč
кни́га|Buch|kniha|kniha
ла́мпа|Lampe|lampa|lampa
зерка́ло|Spiegel|zrkadlo|zrcadlo
холоди́льник|Kühlschrank|chladnička|lednice`,
'Fragen und Antworten':`кто|wer|kto|kdo
что|was|čo|co
когда́|wann|kedy|kdy
почему́|warum|prečo|proč
как|wie|ako|jak
ско́лько|wie viel|koľko|kolik
отку́да|woher|odkiaľ|odkud
за́чем|wozu|načo|nač
потому́ что|weil|pretože|protože
мо́жет быть|vielleicht|možno|možná
коне́чно|natürlich|samozrejme|samozřejmě
Я не зна́ю.|Ich weiß es nicht.|Neviem.|Nevím.
Что э́то зна́чит?|Was bedeutet das?|Čo to znamená?|Co to znamená?
Вы мо́жете помо́чь?|Können Sie helfen?|Môžete pomôcť?|Můžete pomoct?
Как э́то по-ру́сски?|Wie heißt das auf Russisch?|Ako sa to povie po rusky?|Jak se to řekne rusky?`,
'Wochentage und Termine':`понеде́льник|Montag|pondelok|pondělí
вто́рник|Dienstag|utorok|úterý
среда́|Mittwoch|streda|středa
четве́рг|Donnerstag|štvrtok|čtvrtek
пя́тница|Freitag|piatok|pátek
суббо́та|Samstag|sobota|sobota
воскресе́нье|Sonntag|nedeľa|neděle
у́тро|Morgen (Tageszeit)|ráno|ráno
ве́чер|Abend|večer|večer
мину́та|Minute|minúta|minuta
ме́сяц|Monat|mesiac|měsíc
год|Jahr|rok|rok
по́зже|später|neskôr|později
ра́но|früh|skoro|brzy
встре́ча|Treffen|stretnutie|setkání`,
'Wetter und Natur':`по́года|Wetter|počasie|počasí
со́лнце|Sonne|slnko|slunce
не́бо|Himmel|nebo|nebe
о́блако|Wolke|oblak|mrak
дождь|Regen|dážď|déšť
снег|Schnee|sneh|sníh
ве́тер|Wind|vietor|vítr
хо́лодно|kalt|chladno|chladno
тепло́|warm|teplo|teplo
жа́рко|heiß|horúco|horko
лес|Wald|les|les
река́|Fluss|rieka|řeka
о́зеро|See|jazero|jezero
го́ра|Berg|hora|hora
мо́ре|Meer|more|moře`,
'Beschreiben':`большо́й|groß|veľký|velký
ма́ленький|klein|malý|malý
но́вый|neu|nový|nový
ста́рый|alt|starý|starý
краси́вый|schön|krásny|krásný
интере́сный|interessant|zaujímavý|zajímavý
ва́жный|wichtig|dôležitý|důležitý
тру́дный|schwierig|ťažký|obtížný
лёгкий|leicht|ľahký|lehký
бы́стрый|schnell|rýchly|rychlý
ме́дленный|langsam|pomalý|pomalý
бе́лый|weiß|biely|bílý
чёрный|schwarz|čierny|černý
зелёный|grün|zelený|zelený
си́ний|blau|modrý|modrý`,
'Einkaufen':`ры́нок|Markt|trh|trh
цена́|Preis|cena|cena
де́ньги|Geld|peniaze|peníze
ка́рта|Karte|karta|karta
нали́чные|Bargeld|hotovosť|hotovost
ка́сса|Kasse|pokladňa|pokladna
паке́т|Tüte|taška|taška
бу́тылка|Flasche|fľaša|láhev
килогра́мм|Kilogramm|kilogram|kilogram
ски́дка|Rabatt|zľava|sleva
чек|Kassenbon|bloček|účtenka
до́рого|teuer|draho|draho
дёшево|billig|lacno|levně
купи́ть|kaufen|kúpiť|koupit
Мо́жно ка́ртой?|Kann ich mit Karte zahlen?|Môžem platiť kartou?|Můžu platit kartou?`,
'Alltag und Freizeit':`де́лать|machen|robiť|dělat
встава́ть|aufstehen|vstávať|vstávat
спать|schlafen|spať|spát
за́втракать|frühstücken|raňajkovať|snídat
гото́вить|kochen, vorbereiten|variť, pripravovať|vařit, připravovat
смотре́ть|anschauen|pozerať|dívat se
гуля́ть|spazieren gehen|prechádzať sa|procházet se
игра́ть|spielen|hrať|hrát
петь|singen|spievať|zpívat
танцева́ть|tanzen|tancovať|tančit
отдыха́ть|sich ausruhen|oddychovať|odpočívat
ждать|warten|čakať|čekat
звони́ть|anrufen|volať|volat
учи́ться|lernen, studieren|učiť sa|učit se
путеше́ствовать|reisen|cestovať|cestovat`
}
for(const [name,rows] of Object.entries(topics)){
 for(const row of rows.split('\n'))words.push([...row.split('|'),name])
}
lessons.push(
 ['Die neue Wohnung','В + Präpositiv beschreibt einen Ort. Vergleiche на ку́хне mit v kuchyni im Slowakischen und v kuchyni im Tschechischen.','У нас но́вая кварти́ра.|Wir haben eine neue Wohnung.','На ку́хне стои́т большо́й стол.|In der Küche steht ein großer Tisch.','На столе́ лежа́т ключи́.|Auf dem Tisch liegen die Schlüssel.','Wo liegen die Schlüssel?|auf dem Tisch|auf dem Stuhl|auf dem Bett'],
 ['Ein verregneter Tag','Идёт дождь heißt wörtlich „Regen geht“. Du kennst dafür prší.','У́тром идёт дождь.|Morgens regnet es.','Мы остаёмся до́ма и гото́вим суп.|Wir bleiben zu Hause und kochen Suppe.','Ве́чером уже́ тепло́, и мы идём гуля́ть.|Abends ist es schon warm und wir gehen spazieren.','Wann gehen die beiden raus?|abends|morgens|mittags'],
 ['Auf dem Markt','Nach два folgt hier der Genitiv Singular. Vergleiche два я́блока mit dve jablká oder dvě jablka.','Я покупа́ю два я́блока и хлеб.|Ich kaufe zwei Äpfel und Brot.','Хлеб сто́ит со́рок рубле́й.|Das Brot kostet vierzig Rubel.','А я́блоки вме́сте сто́ят шестьдеся́т рубле́й.|Die Äpfel kosten zusammen sechzig Rubel.','Wie viel kostet alles zusammen?|100 Rubel|60 Rubel|40 Rubel'],
 ['Die Verabredung','Wie bei v piatok oder v pátek steht vor dem Wochentag в. Пятница wird dabei zu пя́тницу.','В пя́тницу у меня́ встре́ча с дру́гом.|Am Freitag treffe ich einen Freund.','Обы́чно мы игра́ем в те́ннис.|Normalerweise spielen wir Tennis.','Но за́втра мы идём в кино́.|Aber morgen gehen wir ins Kino.','Was machen sie normalerweise?|Tennis spielen|ins Kino gehen|schwimmen'],
 ['Eine Nachricht','У меня́ есть entspricht mám. Wörtlich steht dort etwa „Bei mir gibt es“.','У меня́ есть но́вый но́мер телефо́на.|Ich habe eine neue Telefonnummer.','Сего́дня я рабо́таю до шести́.|Heute arbeite ich bis sechs.','Позвони́ мне по́сле семи́, пожа́луйста.|Ruf mich bitte nach sieben an.','Wann soll der Anruf kommen?|nach sieben|um sechs|vor sechs'],
 ['Am Meer','Ехать bezeichnet hier eine Fahrt. Für einen Weg zu Fuß wäre идти́ passend.','Ка́ждое ле́то мы е́здим на мо́ре.|Jeden Sommer fahren wir ans Meer.','В про́шлом году́ мы е́хали на по́езде.|Letztes Jahr fuhren wir mit dem Zug.','В э́том году́ мы пое́дем на маши́не, потому́ что у нас соба́ка.|Dieses Jahr fahren wir mit dem Auto, weil wir einen Hund haben.','Warum fährt die Familie diesmal mit dem Auto?|wegen des Hundes|wegen des Wetters|wegen des Preises']
)
dialogs.push(
 ['Am Bahnhof','Ersetze два биле́та durch оди́н биле́т.','Два биле́та до Москвы́, пожа́луйста.|Zwei Fahrkarten nach Moskau, bitte.','На сего́дня и́ли на за́втра?|Für heute oder morgen?','На за́втра. Когда́ отхо́дит по́езд?|Für morgen. Wann fährt der Zug ab?','В де́вять утра́.|Um neun Uhr morgens.'],
 ['An der Kasse','Probiere als Antwort auch Нали́чными, пожа́луйста.','Вам ну́жен паке́т?|Brauchen Sie eine Tüte?','Нет, спаси́бо. Мо́жно ка́ртой?|Nein, danke. Kann ich mit Karte zahlen?','Да, коне́чно. Вот ваш чек.|Ja, natürlich. Hier ist Ihr Kassenbon.','Спаси́бо, до свида́ния!|Danke, auf Wiedersehen!'],
 ['Pläne machen','Дава́й entspricht etwa poďme oder pojďme, wenn du etwas vorschlägst.','Что ты де́лаешь в суббо́ту?|Was machst du am Samstag?','Пока́ не зна́ю. А что?|Das weiß ich noch nicht. Wieso?','Дава́й пойдём в кино́!|Lass uns ins Kino gehen!','Дава́й! Во ско́лько?|Gerne! Um wie viel Uhr?'],
 ['Am Telefon','Перезвони́ть heißt zurückrufen. Achte auf die betonte letzte Silbe.','Алло́! Ты мо́жешь говори́ть?|Hallo! Kannst du sprechen?','Сейча́с не могу́. Я в ме́тро.|Gerade kann ich nicht. Ich bin in der Metro.','Когда́ тебе́ перезвони́ть?|Wann soll ich dich zurückrufen?','Че́рез де́сять мину́т.|In zehn Minuten.'],
 ['Im Hotel','Nutze den eigenen Nachnamen nach на и́мя.','Здра́вствуйте! У меня́ бронь.|Guten Tag! Ich habe reserviert.','На како́е и́мя?|Auf welchen Namen?','На и́мя Но́вак.|Auf den Namen Novák.','Вот ваш ключ. Но́мер три.|Hier ist Ihr Schlüssel. Zimmer drei.'],
 ['Freizeit','Ersetze чита́ть durch танцева́ть oder путеше́ствовать.','Что ты лю́бишь де́лать?|Was machst du gern?','Я люблю́ чита́ть. А ты?|Ich lese gern. Und du?','Я ча́сто игра́ю на гита́ре.|Ich spiele oft Gitarre.','Сыгра́ешь что-нибу́дь?|Spielst du etwas vor?']
)
