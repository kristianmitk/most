// Frage, passende Antwort, zwei Ablenker, Erklärung
const replies = `Как тебя́ зову́т?|Меня́ зову́т Ле́на.|Мне два́дцать лет.|Я из Пра́ги.|Wie heißt du? Меня зовут leitet den Namen ein.
Отку́да вы?|Я из Братисла́вы.|Я е́ду в Пра́гу.|Меня́ зову́т Ян.|Woher kommen Sie? Из bezeichnet die Herkunft, wie z in z Bratislavy.
Ско́лько тебе́ лет?|Мне три́дцать лет.|В три часа́.|Три биле́та.|Wie alt bist du? Wie bei mám tridsať rokov geht es um Jahre.
Где ты живёшь?|В Пра́ге.|В сре́ду.|С сестро́й.|Wo wohnst du? В Пра́ге entspricht v Praze oder v Prahe.
Кем ты рабо́таешь?|Я учи́тель.|Я до́ма.|До пяти́.|Was machst du beruflich? Учи́тель heißt Lehrer.
Как дела́?|Хорошо́, спаси́бо!|До за́втра!|Мне два чая.|Wie geht’s? Хорошо́ entspricht dobre oder dobře.
Вы говори́те по-ру́сски?|Да, немно́го.|В пя́тницу.|На по́езде.|Sprechen Sie Russisch? Немно́го heißt ein bisschen.
Како́й сего́дня день неде́ли?|Вто́рник.|Де́сять мину́т.|В де́вять.|Welcher Wochentag ist heute? Вто́рник ist Dienstag.
Кото́рый час?|Сейча́с пять часо́в.|Пять рубле́й.|Мне пять лет.|Wie spät ist es? Пять часо́в bedeutet hier fünf Uhr.
Во ско́лько встре́тимся?|В семь ве́чера.|У вокза́ла.|С друзья́ми.|Um wie viel Uhr treffen wir uns? В семь ве́чера heißt um sieben Uhr abends.
Когда́ ты вернёшься?|За́втра у́тром.|В магази́н.|На авто́бусе.|Wann kommst du zurück? За́втра у́тром entspricht zajtra ráno oder zítra ráno.
Где мы встре́тимся?|У вхо́да.|В шесть.|Че́рез час.|Wo treffen wir uns? У вхо́да heißt am Eingang.
Куда́ вы е́дете?|В Москву́.|Из Москвы́.|В Москве́.|Wohin fahren Sie? Куда́ entspricht kam. Das Ziel steht hier im Akkusativ.
Где остано́вка?|За у́глом.|Два биле́та.|В по́лдень.|Wo ist die Haltestelle? За у́глом heißt um die Ecke.
Как пройти́ к метро́?|Иди́те пря́мо.|Я из Пра́ги.|В де́сять утра́.|Wie komme ich zu Fuß zur Metro? Пря́мо heißt geradeaus.
На чём ты е́дешь?|На по́езде.|В Берли́н.|В суббо́ту.|Womit fährst du? На по́езде entspricht vlakom oder vlakem.
Ско́лько сто́ит хлеб?|Пятьдеся́т рубле́й.|Два килогра́мма.|Без са́хара.|Wie viel kostet das Brot? Die Antwort nennt den Preis in Rubel.
Вам чай и́ли ко́фе?|Чай, пожа́луйста.|На вокза́ле.|Мне два́дцать лет.|Tee oder Kaffee? И́ли entspricht alebo oder nebo.
Что вы бу́дете пить?|Во́ду, пожа́луйста.|Суп, пожа́луйста.|Хлеб, пожа́луйста.|Was trinken Sie? Вода́ wird im Akkusativ zu во́ду, wie vodu.
Чем бу́дете плати́ть?|Ка́ртой.|Сто рубле́й.|Два я́блока.|Womit zahlen Sie? Ка́ртой entspricht kartou.
Кто э́то?|Э́то мой брат.|Э́то мой дом.|Э́то мой ключ.|Wer ist das? Кто fragt nach einer Person.
Чья э́то кни́га?|Моя́.|Вчера́.|На столе́.|Wessen Buch ist das? Чья entspricht čia oder čí. Кни́га ist weiblich.
С кем ты идёшь в кино́?|С дру́гом.|В во́семь.|На метро́.|Mit wem gehst du ins Kino? С дру́гом entspricht s priateľom oder s kamarádem.
Какая́ сего́дня по́года?|Идёт дождь.|Сего́дня сре́да.|На у́лице.|Wie ist heute das Wetter? Идёт дождь heißt es regnet.`.split('\n').map(s=>s.split('|'))

const moreGaps = `Мы ___ в парк.|идём|иду́|идёт|Wir gehen in den Park. Мы verlangt die erste Person Plural.
Вы ___ э́ту кни́гу?|чита́ете|чита́ет|чита́ю|Lesen Sie dieses Buch? Die Endung -ете passt zu вы.
Они́ ___ в кино́.|иду́т|идём|идёшь|Sie gehen ins Kino. Иду́т ist die Pluralform für они́.
Ты ___ ко́фе?|пьёшь|пью|пьём|Trinkst du Kaffee? Vergleiche piješ.
Я ___ тебя́.|ви́жу|ви́дишь|ви́дят|Ich sehe dich. Bei ви́деть wechselt д in der Ich-Form zu ж.
Мы ___ му́зыку.|слу́шаем|слу́шает|слу́шают|Wir hören Musik. Слу́шаем gehört zu мы.
Он ___ письмо́.|пи́шет|пишу́|пи́шут|Er schreibt einen Brief. Wie bei píše steht hier ein š-Laut.
Ты ___ отве́т?|зна́ешь|зна́ем|зна́ет|Kennst du die Antwort? Die Endung -ешь passt zu ты.
Я ___ домо́й.|е́ду|е́дешь|е́дем|Ich fahre nach Hause. Е́ду gehört zu я.
Де́ти ___ во дворе́.|игра́ют|игра́ет|игра́ешь|Die Kinder spielen im Hof. Де́ти ist Plural.
Вчера́ она́ ___ до́ма.|была́|был|бы́ли|Gestern war sie zu Hause. Vergleiche bola oder byla.
Вчера́ мы ___ в кино́.|бы́ли|был|была́|Gestern waren wir im Kino. Die Vergangenheit im Plural endet auf -ли.
Он ___ суп.|гото́вил|гото́вила|гото́вили|Er hat Suppe gekocht. Die männliche Form endet hier auf -л.
За́втра я ___ рабо́тать.|бу́ду|бу́дешь|бу́дут|Morgen werde ich arbeiten. Vergleiche budem oder budu.
За́втра мы ___ отдыха́ть.|бу́дем|бу́дет|бу́дешь|Morgen werden wir uns ausruhen. Nach бу́дем kommt der Infinitiv.
Э́то ___ кни́га.|но́вая|но́вый|но́вое|Das ist ein neues Buch. Wie nová kniha ist die Wortgruppe weiblich.
Вот ___ окно́.|большо́е|больша́я|большо́й|Hier ist ein großes Fenster. Окно́ ist sächlich.
Вот ___ стол.|ста́рый|ста́рая|ста́рое|Hier ist ein alter Tisch. Стол ist männlich wie stôl oder stůl.
У нас ___ я́блоки.|зелёные|зелёная|зелёный|Wir haben grüne Äpfel. Я́блоки verlangt den Plural.
Где ___ сестра́?|твоя́|твой|твоё|Wo ist deine Schwester? Vergleiche tvoja sestra oder tvoje sestra.
Я иду́ в ___.|шко́лу|шко́ле|шко́ла|Ich gehe in die Schule. Das Ziel nach в steht im Akkusativ.
Я учу́сь в ___.|шко́ле|шко́лу|шко́ла|Ich lerne in der Schule. Der Ort nach в steht im Präpositiv.
Я из ___.|Пра́ги|Пра́ге|Пра́гу|Ich komme aus Prag. Из verlangt den Genitiv wie z Prahy.
Я звоню́ ___.|ма́ме|ма́му|ма́ма|Ich rufe Mama an. Звони́ть verlangt den Dativ wie volám mame oder volám mámě.
У меня́ нет ___.|вре́мени|вре́мя|вре́менем|Ich habe keine Zeit. Нет verlangt den Genitiv.
Мы говори́м о ___.|рабо́те|рабо́ту|рабо́та|Wir sprechen über die Arbeit. Nach о steht hier der Präpositiv.
Я ви́жу ___.|бра́та|брат|бра́том|Ich sehe meinen Bruder. Bei belebten männlichen Nomen ist der Akkusativ hier wie der Genitiv.
На столе́ два ___.|я́блока|я́блок|я́блоко|Auf dem Tisch liegen zwei Äpfel. Nach два steht hier Genitiv Singular.
У меня́ пять ___.|книг|кни́ги|кни́га|Ich habe fünf Bücher. Nach пять steht hier Genitiv Plural wie bei päť kníh oder pět knih.
Мне оди́н ___, пожа́луйста.|биле́т|биле́та|биле́тов|Eine Fahrkarte für mich, bitte. Nach оди́н bleibt биле́т im Singular.`.split('\n').map(s=>s.split('|'))

// Die Position der Lücke wird durch den ersten passenden Buchstaben bestimmt.
const letters = `чай|ч|čaj|čaj
четы́ре|ч|štyri|čtyři
чек|ч|bloček|účtenka
чёрный|ч|čierny|černý
шко́ла|ш|škola|škola
шесть|ш|šesť|šest
шкаф|ш|skriňa|skříň
жена́|ж|žena|žena
жить|ж|žiť|žít
живо́т|ж|brucho|břicho
цена́|ц|cena|cena
у́лица|ц|ulica|ulice
пя́тница|ц|piatok|pátek
хлеб|х|chlieb|chléb
у́хо|х|ucho|ucho
хо́лодно|х|chladno|chladno
вода́|в|voda|voda
ве́тер|в|vietor|vítr
ве́чер|в|večer|večer
рука́|р|ruka|ruka
ры́ба|р|ryba|ryba
брат|р|brat|bratr
нос|н|nos|nos
ночь|н|noc|noc
но́вый|н|nový|nový
сыр|с|syr|sýr
сестра́|с|sestra|sestra
семь|с|sedem|sedm
зима́|з|zima|zima
зе́бра|з|zebra|zebra`.split('\n').map(s=>{
 const [word,c,sk,cz]=s.split('|')
 const [sound,others]={
 ч:['č','шц'],ш:['š','щч'],ж:['ž','шз'],ц:['c','сч'],х:['ch','кг'],
 в:['v','бф'],р:['r','пл'],н:['n','мг'],с:['s','зц'],з:['z','сж']
 }[c]
 return [word.replace(c,'___'),c,...others,`Der Buchstabe ${c.toUpperCase()} klingt hier ungefähr wie ${sound}.`,sk,cz]
})

const stress=[]
for(const [word,de] of words){
 if(!/^[а-я́]+$/.test(word)||!word.includes('́'))continue
 const plain=clean(word)
 const variants=[]
 for(let i=0;i<plain.length;i++){
 if('аеиоуыэюя'.includes(plain[i]))variants.push(plain.slice(0,i+1)+'́'+plain.slice(i+1))
 }
 if(variants.length>1&&variants.includes(word)){
 stress.push([plain,word,...variants.filter(v=>v!==word).slice(0,2)])
 }
}
const units='ноль оди́н два три четы́ре пять шесть семь во́семь де́вять де́сять оди́ннадцать двена́дцать трина́дцать четы́рнадцать пятна́дцать шестна́дцать семна́дцать восемна́дцать девятна́дцать'.split(' ')
const tens='ноль де́сять два́дцать три́дцать со́рок пятьдеся́т шестьдеся́т се́мьдесят во́семьдесят девяно́сто'.split(' ')
function numberWord(n){
 if(n<20)return units[n]
 return tens[Math.floor(n/10)]+(n%10?' '+units[n%10]:'')
}
const numbers=Array.from({length:100},(_,n)=>{
 const other=n<10?[n+10,n+20]:n<20?[n-10,(n-10)*10||20]:[n<90?n+10:n-10,n%10===9?n-1:n+1]
 return [String(n),numberWord(n),...other.map(numberWord),n<20?'Lies die Zahl noch einmal laut.':`Zehner und Einer stehen in dieser Reihenfolge. ${Math.floor(n/10)*10} heißt ${tens[Math.floor(n/10)]}.`]
})
