// Die richtige Form steht jeweils zuerst.
const gaps = `Я ___ чай.|пью|пьёшь|пьют|Ich trinke Tee. Vergleiche pijem und piju.
Ты ___ по-ру́сски?|говори́шь|говорю́|говори́т|Sprichst du Russisch? Die Endung -шь erinnert an -š.
Мы ___ в Пра́ге.|живём|живу́|живу́т|Wir wohnen in Prag. Мы entspricht my.
Они́ ___ кни́гу.|чита́ют|чита́ем|чита́ешь|Sie lesen ein Buch. Они́ steht für die Mehrzahl.
Вы ___ ко́фе?|хоти́те|хо́чешь|хочу́|Möchten Sie Kaffee? Вы ist auch die höfliche Anrede.
Она́ ___ до́ма.|рабо́тает|рабо́таю|рабо́таем|Sie arbeitet zu Hause. Она́ ist die dritte Person Singular.
Он ___ в шко́лу.|идёт|иду́|идём|Er geht zur Schule. Vergleiche ide und jde.
Я ___ чита́ть.|люблю́|лю́бит|лю́бишь|Ich lese gern. Bei я wird aus люби́ть die Form люблю́.
Ты ___ меня́?|понима́ешь|понима́ет|понима́ю|Verstehst du mich? Wie bei rozumieš und rozumíš hörst du am Ende š.
Мы ___ по-че́шски.|говори́м|говоря́т|говори́те|Wir sprechen Tschechisch. Die Endung der ersten Person Plural ist hier -им.
Э́то ___ дом.|мой|моя́|моё|Das ist mein Haus. Дом ist männlich wie dom oder dům.
Э́то ___ сестра́.|моя́|мой|моё|Das ist meine Schwester. Vergleiche moja sestra und moje sestra.
Э́то ___ окно́.|моё|мой|моя́|Das ist mein Fenster. Окно́ ist sächlich wie okno.
Где ___ ключи́?|мои́|мой|моё|Wo sind meine Schlüssel? Ключи́ steht im Plural.
У ___ есть брат.|меня́|я|мне|Ich habe einen Bruder. Nach у folgt der Genitiv.
Я пью чай без ___.|са́хара|са́хар|са́харом|Ich trinke Tee ohne Zucker. Без verlangt den Genitiv wie bez cukru.
Я пью чай с ___.|лимо́ном|лимо́н|лимо́на|Ich trinke Tee mit Zitrone. С mit Instrumental wie s citrónom oder s citronem.
Я чита́ю ___.|кни́гу|кни́га|кни́гой|Ich lese ein Buch. Der Akkusativ endet hier auf -у wie in knihu.
Кни́га на ___.|столе́|стол|стола́|Das Buch liegt auf dem Tisch. Wo? Vergleiche na stole.
В ___ мы идём в кино́.|суббо́ту|суббо́та|суббо́той|Am Samstag gehen wir ins Kino. Vergleiche v sobotu.`.split('\n').map(s=>s.split('|'))

const modes=[
 ['Übersetzen','Wähle das passende russische Wort.'],
 ['Schreiben','Tippe ein Wort in kyrillischer Schrift.'],
 ['Satzbau','Setze Sätze aus den Lesetexten zusammen.'],
 ['Lückentext','Übe Verbformen, Fälle und Endungen.'],
 ['Im Gespräch','Wähle die passende Antwort auf eine Frage.'],
 ['Buchstaben','Ergänze den fehlenden Buchstaben mit Hilfe von SK und CZ.'],
 ['Betonung','Welche Silbe wird betont?'],
 ['Zahlen','Lies und erkenne Zahlen von 0 bis 99.']
]
const clean=s=>s.toLowerCase().replaceAll('́','').trim()
const sentences=lessons.flatMap(l=>l.slice(2,-1).map(pair=>pair.split('|')))
 .filter(([ru])=>ru.split(' ').length>=3)
let round=null,language=2,topic='Alle Themen'
function practiceMenu(){
 const options=['Alle Themen',...new Set(words.map(w=>w[4]))]
 return `<section class="lesson">
 <h3>Worttraining</h3>
 <p>Wähle die Sprache für die Aufgaben und dein Thema.</p>
 <div class="filters"><select aria-label="Ausgangssprache" id="language">${['Deutsch','Slowakisch','Tschechisch'].map((l,i)=>`<option value="${i+1}" ${language===i+1?'selected':''}>${l}</option>`).join('')}</select>
 <select aria-label="Trainingsthema" id="topic">${options.map(t=>`<option ${topic===t?'selected':''}>${t}</option>`).join('')}</select></div>
 ${modes.map(([title,desc],i)=>`${i===2?'<h3 class="sub">Sätze und Gespräche</h3>':i===5?'<h3 class="sub">Lesen und Aussprache</h3>':''}<button class="mode" data-mode="${i}"><span>${title} · ${challengePool(i).length}<em>${desc}</em></span>${icon(5)}</button>`).join('')}
 <p>Bis zu zehn Aufgaben pro Runde. Noch ungesehene Aufgaben kommen zuerst. Am Ende kannst du Fehler gezielt wiederholen.</p></section>`
}
function challengePool(mode){
 if(mode>=2)return [sentences,[...gaps,...moreGaps],replies,letters,stress,numbers][mode-2]
 return words.filter(w=>
 (topic==='Alle Themen'||topic===w[4])&&(mode!==1||/^[а-яё]+$/.test(clean(w[0]))))
}
function solution(mode,row){
 if(mode===3||mode===5)return row[0].replace('___',row[1])
 return mode>=4?row[1]:row[0]
}
function practiceId(mode,row){
 return mode===5?solution(mode,row):row[0]
}
function begin(mode,retry){
 const pool=challengePool(mode)
 const seen=state.seen?.[mode]||[]
 const fresh=pool.filter(row=>!seen.includes(practiceId(mode,row)))
 const queue=retry||shuffled(fresh.length?fresh:pool).slice(0,10)
 round={mode,pool,queue,reset:!retry&&!fresh.length,index:0,errors:[]}
 prepare()
}
function prepare(){
 const r=round,row=r.queue[r.index]
 if(!row)return
 r.input='';r.checked=false;r.parts=[];r.row=row
 r.correct=row[r.mode>=3?1:0]
 if(r.mode===0){
 const others=r.pool.filter(w=>w[language]!==row[language])
 r.options=shuffled([row,...shuffled(others).slice(0,3)]).map(w=>w[0])
 }else if(r.mode===2){
 r.options=shuffled(row[0].split(' '))
 }else if(r.mode>=3)r.options=shuffled(row.slice(1,4))
}
function practice(){
 if(!round)return practiceMenu()
 const {mode,index,queue,errors,row,options,parts,checked,input,correct}=round
 const total=queue.length
 if(index===total)return `<section class="lesson"><small>Runde beendet</small>
 <h2>${total-errors.length} von ${total} richtig</h2>
 ${errors.map(w=>`<div class="phrase"><b>${solution(mode,w)}</b> ${mode===4?w[0]:mode<3?w[1]:''}</div>`).join('')}
 <div class="tools">${errors.length?'<button class="primary" data-drill="retry">Fehler wiederholen</button>':''}
 <button data-mode="${mode}">Neue Runde</button><button data-drill="exit">Zur Übersicht</button></div></section>`
 const prompt=mode<2?row[language]:mode===2?row[1]:row[0]
 let html=`<section class="lesson"><div class="line wide"><small>${modes[mode][0]} · ${index+1} / ${total}</small>
 <button data-drill="exit">Beenden</button></div><progress value="${index}" max="${total}"></progress>
 <h3 class="prompt">${prompt}</h3>`
 if(mode===4)html+=audio(prompt)
 if(mode===5)html+=`<p>SK · ${row[5]}　 CZ · ${row[6]}</p>`
 if(mode===6)html+=`<p>${words.find(w=>w[0]===correct)[1]} · Welche Silbe ist betont?</p>`
 if(mode===0||mode>=3){
 html+=`<div class="choices ${mode>=4?'training':''}">${options.map((o,i)=>`<button lang="ru" data-option="${i}" ${checked?`disabled class="${o===correct?'right':o===input?'wrong':''}"`:''}>${o}</button>`).join('')}</div>`
 }else if(!checked){
 if(mode===1){
 html+=`<p>Ohne Betonungszeichen. Achte auf е und ё.</p>
 <input id="spell" lang="ru" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Russisches Wort" maxlength="40">
 <div class="keyboard">${['йцукенгшщзхъ','фывапролджэ','ячсмитьбюё⌫'].map(line=>`<div>${[...line].map(c=>`<button data-letter="${c}">${c}</button>`).join('')}</div>`).join('')}</div>`
 }else{
 html+=`<p>Bilde die Reihenfolge aus dem Lesetext nach. Tippe ein gewähltes Wort an, um es zu entfernen.</p>
 <div class="tokens assembled">${parts.map((i,j)=>`<button data-remove="${j}">${options[i]}</button>`).join('')}</div>
 <div class="tokens">${options.map((o,i)=>`<button data-option="${i}" ${parts.includes(i)?'disabled':''}>${o}</button>`).join('')}</div>`
 }
 html+='<div class="tools"><button class="primary" data-drill="check">Prüfen</button><button data-drill="skip">Lösung zeigen</button></div>'
 }
 if(checked){
 const result=solution(mode,row)
 const explanation=mode===6?'Betont ist Silbe '+correct.split('́')[0].match(/[аеиоуыэюя]/g).length+'. Sprich das Wort laut nach.':mode>=3?row[4]:mode===2?row[1]:row[1]+' · SK '+row[2]+' · CZ '+row[3]
 html+=`<div class="feedback" role="status"><b>${round.ok?'Richtig!':mode===2?'So steht es im Lesetext':'Zum Wiederholen'}</b>
 <div class="phrase">${audio(result)}<h3 lang="ru">${result}</h3></div>
 ${explanation}</div>
 <button class="primary" data-drill="next">${index+1===total?'Ergebnis':'Weiter'} ${icon(5)}</button>`
 }
 return html+'</section>'
}
function drill(d){
 if(d.mode!==undefined)return begin(+d.mode)
 const r=round
 if(!r)return
 if(d.drill==='exit'){round=null;return}
 if(d.drill==='retry')return begin(r.mode,shuffled(r.errors))
 if(d.drill==='next'){r.index++;return prepare()}
 if(r.checked)return
 if(d.remove!==undefined){r.parts.splice(+d.remove,1);return}
 if(d.option!==undefined&&r.mode===2){r.parts.push(+d.option);return}
 if(d.option!==undefined)r.input=r.options[+d.option]
 else if(d.drill==='check'){
 r.input=r.mode===1?$('#spell').value:r.parts.map(i=>r.options[i]).join(' ')
 if(!r.input.trim()||(r.mode===2&&r.parts.length!==r.options.length))return notify('Vervollständige zuerst deine Antwort.')
 }else if(d.drill!=='skip')return
 r.checked=true
 r.ok=r.mode===6?r.input===r.correct:clean(r.input)===clean(r.correct)
 state.seen??={}
 const seen=state.seen[r.mode]??=[]
 const id=practiceId(r.mode,r.row)
 if(r.reset){
 const ids=new Set(r.pool.map(row=>practiceId(r.mode,row)))
 state.seen[r.mode]=seen.filter(key=>!ids.has(key))
 r.reset=false
 }
 if(!state.seen[r.mode].includes(id))state.seen[r.mode].push(id)
 if(r.ok)save('practice-'+r.mode+id)
 else {r.errors.push(r.row);save()}
}
