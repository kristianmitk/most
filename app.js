const $=s=>document.querySelector(s)
const tabs=['Alphabet','Wörter','Lesen','Sprechen','Üben']
const paths=[
'M3 18 8 5l5 13M5 13h6m10 5v-7a4 4 0 1 0 0 4',
'M5 4h14v16H5zM9 4v16m3-11h4m-4 4h3',
'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0m-7 7v4',
'M11 4 5 9H2v6h3l6 5zM15 8q4 4 0 8m3-11q7 7 0 14',
'M5 12h14m-6-6 6 6-6 6','M19 12H5m6-6-6 6 6 6','M4 12l5 5L20 6',
'M12 2a10 10 0 1 0 .01 0M12 6a6 6 0 1 0 .01 0M12 10v4']
function icon(i){return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[i]}"/></svg>`}
let state={positions:[0,0,0,0],known:[],topic:'Alle Themen',day:'',done:[]}
try{Object.assign(state,JSON.parse(localStorage.most||'{}'))}catch{}
state.known=state.known.map(id=>id.replace('по́зор','позо́р'))
let tab=0,quiz=null,show=false,timer
function notify(msg){
 $('#notice').textContent=msg
 clearTimeout(timer)
 timer=setTimeout(()=>$('#notice').textContent='',5500)
}
function save(id){
 const date=new Date().toDateString()
 if(date!==state.day){state.day=date;state.done=[]}
 if(id&&!state.done.includes(id))state.done.push(id)
 try{localStorage.most=JSON.stringify(state)}catch{notify('Speichern blockiert. Dein Fortschritt bleibt nur bis zum Neuladen.')}
 $('#progress').innerHTML=icon(8)+' Tagesziel <b>'+state.done.length+' / 10</b>'
}
// Browser können die Stimmen erst nach dem Laden der Seite bereitstellen.
const synth=window.speechSynthesis
synth?.getVoices()
let speechId=0
function speak(text,rate=.85){
 if(!synth||!window.SpeechSynthesisUtterance)return notify('Dieser Browser unterstützt keine Sprachausgabe.')
 const id=++speechId
 synth.cancel()
 const voices=synth.getVoices().filter(v=>/^ru(?:[-_]|$)/i.test(v.lang))
 const play=index=>{
 if(id!==speechId)return
 const u=new SpeechSynthesisUtterance(text.replaceAll('́',''))
 u.lang='ru-RU'
 if(voices[index])u.voice=voices[index]
 u.rate=rate
 u.onerror=e=>{
 if(id!==speechId||['interrupted','canceled'].includes(e.error))return
 if(index+1<voices.length)return play(index+1)
 const messages={
 'language-unavailable':'Russisch fehlt in der Sprachausgabe. Installiere eine russische Stimme im Betriebssystem.',
 'voice-unavailable':'Die russische Stimme ist nicht verfügbar. Prüfe die installierten Stimmen.',
 'network':'Die Online-Stimme ist nicht erreichbar. Prüfe die Verbindung.',
 'not-allowed':'Der Browser blockiert die Wiedergabe. Prüfe die Website-Berechtigungen.',
 'audio-busy':'Die Audioausgabe ist belegt. Versuche es erneut.'
 }
 notify(messages[e.error]||('Sprachausgabe fehlgeschlagen ('+e.error+'). '+(voices.length?'Versuche einen anderen Browser.':'Der Browser meldet keine russische Stimme.')))
 }
 synth.speak(u)
 }
 play(0)
}
function audio(text){return `<button class="audio" aria-label="Russisch anhören" data-say="${text}">${icon(4)}</button>`}
function list(){
 if(tab===1&&state.topic!=='Alle Themen')return words.filter(w=>w[4]===state.topic)
 return [alphabet,words,lessons,dialogs][tab]
}
const key=row=>tab+row[0]
const known=row=>state.known.includes(key(row))
function shuffled(items){
 const a=[...items]
 for(let i=a.length-1;i>0;i--){
 const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
function question(){
 const all=list()
 const fresh=all.filter(r=>!known(r))
 const row=shuffled(fresh.length?fresh:all)[0]
 const options=shuffled([row[1],...shuffled(all.filter(r=>r!==row)).slice(0,3).map(r=>r[1])])
 quiz={row,options}
}
function choices(){
 const {options,row,answer}=quiz
 return `<div class="choices">${options.map((o,i)=>`<button data-answer="${i}" ${answer===undefined?'':`disabled class="${o===row[1]?'right':o===answer?'wrong':''}"`}>${o}</button>`).join('')}</div>
 ${answer===undefined?'':`<p role="status">${answer===row[1]?'Richtig!':'Die richtige Antwort ist „'+row[1]+'“.'}</p>
 <button class="primary" data-action="${tab===2?'next':'again'}">Weiter ${icon(5)}</button>`}`
}
function card(row,i,n){
 const [a,b,c,d,t]=row
 return `<section><div class="hero">
 <small>${tab?t:'Buchstabe'} · ${i+1} / ${n}</small>${audio(tab?a:c)}
 <h2 lang="ru" class="${tab?'word':''}">${tab?a:a+' '+a.toLowerCase()}</h2>
 ${tab?`<h3>${b}</h3><div class="chips"><span>SK <b>${c}</b></span><span>CZ <b>${d}</b></span></div>`:
 `<div class="chips">${b.length>8?'<span><b>'+b+'</b></span>':'<span>SK <b>'+b+'</b></span><span>CZ <b>'+b+'</b></span>'}</div>
 <h3><span lang="ru">${c}</span> <em>· ${d}</em></h3>`}
 </div>
 <div class="note">${tab?traps[a]||'Lies zuerst laut vor und hör dann zu. Der Akzent zeigt die betonte Silbe, ё trägt meist selbst die Betonung.':t}</div>
 <div class="actions"><button data-action="prev" aria-label="Zurück">${icon(6)}</button>
 <button class="primary" data-action="mark">${icon(7)} ${known(row)?'Sitzt':'Kann ich'}</button>
 <button data-action="next" aria-label="Weiter">${icon(5)}</button></div>
 </section>`
}
function render(){
 save()
 $('nav').innerHTML=tabs.map((name,i)=>`<button data-tab="${i}" aria-pressed="${tab===i}">${icon(i===4?7:i)}${name}</button>`).join('')
 if(tab===4){
 $('main').innerHTML='<div class="intro"><div><small>Russisch · Training</small><h1>Üben</h1></div></div>'+practice()
 if(round?.checked&&!round.ok&&round.input&&[1,2].includes(round.mode)&&$('.feedback')){
 const attempt=document.createElement('p')
 attempt.textContent='Deine Antwort: '+round.input
 $('.feedback').prepend(attempt)
 }
 return
 }
 const all=list(),i=state.positions[tab],row=all[i],n=all.length,count=all.filter(known).length
 const title=['Das kyrillische Alphabet','Dein Wortschatz','Kurze Texte','Dialoge zum Mitsprechen'][tab]
 let html=`<div class="intro"><div><small>Russisch · ${['Buchstaben','Grundwortschatz','Leseübungen','Aussprache'][tab]}</small>
 <h1>${title}</h1></div>${tab<2?`<button class="outline" data-action="quiz">${quiz?'Zurück zu den Karten':'Quiz starten'} ${icon(5)}</button>`:''}</div>`
 if(tab===1)html+=`<select aria-label="Thema">${['Alle Themen',...new Set(words.map(w=>w[4]))].map(t=>`<option ${state.topic===t?'selected':''}>${t}</option>`).join('')}</select>`
 if(tab<2&&quiz){
 html+=`<section class="lesson"><small>${tab?'Was bedeutet das?':'Welcher Laut passt?'}</small><h2 lang="ru">${quiz.row[0]} ${audio(tab?quiz.row[0]:quiz.row[2])}</h2>${choices()}</section>`
 }else if(tab<2){
 html+=`<div class="layout">${card(row,i,n)}<section class="panel"><div class="line"><h3>${tab?'Wortliste':'Alle Buchstaben'}</h3><b>${count} / ${n} gelernt</b></div>
 <progress max="${n}" value="${count}"></progress>
 <div class="${tab?'list':'grid'}">${all.map((r,j)=>[r,j]).sort((a,b)=>tab?0:a[0][0].localeCompare(b[0][0],'ru')).map(([r,j])=>`<button lang="ru" data-index="${j}" aria-pressed="${i===j}" class="${known(r)?'known':''}">${r[0]}${tab?`<em lang="de">${r[1]}</em>`:''}</button>`).join('')}</div>
 <p>${tab?'Wähle ein Wort zum Wiederholen.':'Die Karten starten mit č, š und ž. Hier findest du die Buchstaben in alphabetischer Reihenfolge.'}</p></section></div>`
 }else{
 const lines=row.slice(2,tab===2?-1:undefined).map(s=>s.split('|'))
 if(tab===2&&!quiz){
 const [q,...options]=row.at(-1).split('|')
 quiz={row:[q,options[0]],options:shuffled(options)}
 }
 html+=`<section class="lesson"><select aria-label="Lektion">${all.map((l,j)=>`<option value="${j}" ${j===i?'selected':''}>${known(l)?'✓ ':''}${j+1}. ${l[0]}</option>`).join('')}</select>
 <p>${row[1]}</p>${lines.map(([ru,de],k)=>`<div class="phrase">${audio(ru)}<div>${tab===3?`<small>Person ${k%2?'B':'A'}</small>`:''}<h3 lang="ru">${ru}</h3>${show?de:''}</div></div>`).join('')}
 <div class="tools"><button data-action="show">Übersetzung ${show?'aus':'an'}</button>
 <button data-say="${lines.map(l=>l[0]).join(' ')}" data-slow="1">${icon(4)} Langsam</button></div>
 ${tab===2?`<h3>${quiz.row[0]}</h3>${choices()}`:`<p>Hör beide Rollen an. Sprich dann Person B selbst und vergleiche mit der Sprachausgabe.</p><button class="primary" data-action="mark">${icon(7)} Geübt und weiter</button>`}</section>`
 }
 $('main').innerHTML=html
 $('.list [aria-pressed=true]')?.scrollIntoView({block:'nearest',container:'nearest'})
}
function select(i){
 state.positions[tab]=(i+list().length)%list().length
 show=false;quiz=null
}
function mark(row){
 if(!known(row))state.known.push(key(row))
 save(key(row))
}
document.onclick=e=>{
 const button=e.target.closest('button')
 if(!button)return
 const d=button.dataset,i=state.positions[tab],row=list()?.[i]
 if(d.say)return speak(d.say,d.slow?0.6:0.85)
 speechId++;synth?.cancel()
 if(d.tab!==undefined){tab=+d.tab;quiz=null;show=false}
 else if(tab===4){
 if(d.letter){
 const field=$('#spell')
 let {selectionStart:start,selectionEnd:end}=field
 if(d.letter==='⌫'&&start===end)start=Math.max(0,start-1)
 field.setRangeText(d.letter==='⌫'?'':d.letter,start,end,'end')
 return
 }
 drill(d)
 if(d.drill==='check'&&!round.checked)return
 render()
 if(d.drill==='next'||d.mode!==undefined)window.scrollTo(0,0)
 return
 }
 if(d.index!==undefined)select(+d.index)
 if(d.answer!==undefined){
 quiz.answer=quiz.options[+d.answer]
 const item=tab===2?row:quiz.row
 if(quiz.answer===quiz.row[1])mark(item)
 else state.known=state.known.filter(id=>id!==key(item))
 }
 switch(d.action){
 case 'quiz':if(quiz)quiz=null;else question();break
 case 'again':question();break
 case 'show':show=!show;break
 case 'prev':select(i-1);break
 case 'next':select(i+1);break
 case 'mark':mark(row);select(i+1);break
 }
 render()
 if(d.index!==undefined||d.tab!==undefined||d.action==='mark'||d.action==='next')window.scrollTo(0,0)
}
document.onkeydown=e=>{
 if(e.key==='Enter'&&e.target.id==='spell'&&!e.isComposing)$('[data-drill=check]').click()
}
document.onchange=e=>{
 if(tab===4){
 if(e.target.id==='language')language=+e.target.value
 if(e.target.id==='topic'){topic=e.target.value;render()}
 return
 }
 if(tab===1){state.topic=e.target.value;select(0)}
 else select(+e.target.value)
 speechId++;synth?.cancel()
 render()
}
render()
