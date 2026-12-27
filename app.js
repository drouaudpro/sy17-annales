const main=document.querySelector('main'), header=document.querySelector('header'), zoom=document.querySelector('#zoom')
const code=document.documentElement.dataset.subject||'SY17',legacy=code==='SY17'
const base=legacy?'./':'../'
const key=code.toLowerCase()+'-v1'
const groupLabel=code==='SY40'?'Partie':'Exercice'
const pts=n=>Number(n).toLocaleString('fr-FR')
const ref=q=>q.ref||q.ex.n+q.letter
const subjectList=[['SY17','Annales 2023 à 2025',''],['CL02','Conditionnement et logistique','cl02/'],['SY40','Ordonnancement et classification','sy40/']]
function switcher(){
 return `<details class="subject-picker"><summary aria-label="Changer de matière, ${code}" title="Changer de matière"><img src="${base}assets/logo.svg" alt="" width="36" height="36">${code}${icon('chevron-down',16)}</summary>
 <div><small>Changer de matière</small>${subjectList.map(([id,text,path])=>`<a href="${base}${path}" ${code===id?'aria-current="page"':''}><b>${id}</b><span>${text}</span>${code===id?icon('check',16):''}</a>`).join('')}</div></details>`
}
document.addEventListener('click',ev=>{
 const picker=document.querySelector('.subject-picker[open]')
 if(picker&&!picker.contains(ev.target))picker.open=false
})
document.addEventListener('keydown',ev=>{
 const picker=document.querySelector('.subject-picker[open]')
 if(picker&&ev.key==='Escape'){picker.open=false;picker.querySelector('summary').focus()}
})
let state={}, volatile=false
try {state=JSON.parse(localStorage.getItem(key))||{}}catch{volatile=true}
function save(){
  try { localStorage.setItem(key,JSON.stringify(state)) }
  catch{volatile=true;warning()}
}
function warning(){
 if(volatile&&!document.querySelector('.warning'))header.insertAdjacentHTML('afterend','<div class="warning">Stockage indisponible. Tes nouvelles réponses resteront seulement dans cette page.</div>')
}
const get=id=>state[id]??={}
const lookup=id=>questions.find(x=>x.id===id)
const icon=(id,w=20)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[id]}</svg>`
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const act=(a,html,cls='',label='')=>`<button type="button" class="${cls}" data-act="${a}" ${label?`aria-label="${label}" title="${label}"`:''}>${html}</button>`
const go=(href,text,cls='')=>`<a href="#${href}" class="${cls}">${text}</a>`
const done=qs=>qs.filter(q=>get(q.id).status==='ok').length
const pinned=q=>get(q.id).pin||get(q.id).status==='retry'
const total=qs=>Math.round(done(qs)*100/qs.length)
const years=[...new Set(exams.map(e=>e.year))].sort((a,b)=>b-a)
let year=years.includes(state.year)?state.year:years[0], current,expanded=new Set(),draw=false
const courseOverview=()=>code==='SY40'&&typeof classification!=='undefined'?classification.overview():{done:0,retry:0,all:0,todo:'',summary:''}
function topbar(tab){
 document.documentElement.classList.toggle('dark',!!state.dark)
 const c=courseOverview(),n=questions.filter(pinned).length+c.retry,ok=done(questions)+c.done,count=questions.length+c.all
 header.innerHTML=`<div class="wrap bar">
 ${switcher()}
 <nav>${[['annales','book-open','Annales'],['cours','notebook-text',code==='SY40'?'Classification':'Cours'],['priorites','target','Priorités'],['revoir','bookmark','À revoir']].filter(([k])=>code!=='CL02'||k!=='cours').map(([k,i,l])=>go(k==='annales'?year:k==='cours'&&code==='SY40'?'classification':k,icon(i,19)+l+(k==='revoir'&&n?`<small>${n}</small>`:''),k===tab?'active':'')).join('')}</nav>
 <div class="tools">${act('progress',`<span class="ring" style="--pct:${Math.round(100*ok/count)}%"></span><b>${ok}</b> / ${count}`,'score','Voir ma progression')}${act('tung',`<span><img src="${base}assets/tung.webp" alt=""></span><i aria-hidden="true"></i>`,'plain tung-button','Animations de Tung')}${act('theme',icon(state.dark?'sun':'moon',20),'plain',state.dark?'Mode clair':'Mode sombre')}</div></div>`
 window.Tung?.syncButton()
 warning()
}
const randomBtn=()=>act('random',icon('shuffle',18)+'Question aléatoire','btn primary')
const start=e=>e.qs.find(q=>get(q.id).status!=='ok')||e.qs[0]
function annual(y){
 const list=exams.filter(e=>e.year===y),qs=list.flatMap(e=>e.qs),pct=total(qs)
 return `<a class="year y${y} ${year===y?'chosen':''}" href="#${y}" ${year===y?'aria-current="true"':''}>
 <img src="assets/${y}.svg" alt=""><span class="season">Automne</span>
 <strong>${y}</strong><span class="meta">${list.length} exercices <i></i> ${qs.length} questions</span>
 <div class="meter"><div><span style="width:${pct}%"></span></div>${pct} %</div></a>`
}
const status=q=>get(q.id).status==='ok'?icon('circle-check',18):get(q.id).status==='retry'?icon('rotate-ccw',17):icon('chevron-right',17)
function qLink(q,full=false){
 return go(q.id,`<span class="letter">${q.letter}</span><span class="qtext">${full?`<small>Automne ${q.ex.year} · ${groupLabel} ${q.ex.n}</small>`:''}${q.title}</span>${q.points?`<small>${pts(q.points)} pt${q.points>1?'s':''}</small>`:''}${status(q)}`,'qlink '+(get(q.id).status||''))
}
function row(e){
 const cnt=done(e.qs),started=e.qs.some(q=>get(q.id).status||get(q.id).draft||get(q.id).grid||get(q.id).choice||get(q.id).value||get(q.id).ink?.length),open=expanded.has(e.id)
 return `<article class="exercise ${open?'expanded':''}"><div class="row">
 <button class="info" data-act="expand${e.id}" aria-expanded="${open}"><span class="tile ${e.icon}">${icon(e.icon,26)}</span>
 <span><span class="over">${groupLabel} ${e.n}</span><strong>${e.title}</strong><span class="meta">${cnt?cnt+' / ':''}${e.qs.length} questions <i></i> ${pts(e.points)} point${e.points>1?'s':''}</span></span></button>
 ${go(start(e).id,icon(cnt===e.qs.length?'rotate-ccw':'play',16)+(cnt===e.qs.length?'Refaire':started?'Reprendre':'Commencer'),'btn start')}
 ${act('expand'+e.id,icon('chevron-down',20),'plain expand',open?'Replier les questions':'Voir les questions')}</div>
 ${open?`<div class="qlist">${e.qs.map(q=>qLink(q)).join('')}</div>`:''}</article>`
}
function home(){
 if(!legacy)return sessionHome()
 const list=exams.filter(e=>e.year===year)
 main.innerHTML=`<div class="intro"><div><h1>Annales d’examen</h1><p>Révise les 44 questions des examens de SY17 de 2023 à 2025.</p></div>${randomBtn()}</div>
 <div class="years">${years.map(annual).join('')}</div>
 <div class="head"><h2>Exercices <span>·</span> ${year}</h2>${act('expandAll',icon('list-checks',18)+(list.every(e=>expanded.has(e.id))?'Tout replier':'Tout déplier'),'link')}</div>
 <section class="rows">${list.map(row).join('')}</section>
 <div class="foot">${icon('book-open',17)} Corrigés du professeur <i></i> Calculatrice et une feuille A4 autorisées</div>`
}
const themes=[
 ['Agencement et graphes planaires','blocks',['33','44','53'],'Commence ici. Cet exercice vaut 10 points sur 20 chaque année. Entraîne-toi à repérer les adjacences, calculer le STPA, évaluer un échange, puis tracer le graphe planaire, son dual et le plan de masse.','En 2023 et 2024, travaille aussi le STPD et la construction du plan. En 2025, révise le remplacement d’arcs et distingue le gain d’adjacence du gain sur le coût. Le barème des relations change en 2025.'],
 ['Véhicules à guidage automatique','truck',['31','43','52'],'Les VGA valent 5 points en 2023, 4 en 2024 et 5 en 2025. Trace les plus courts chemins dans le sens autorisé. Sépare les trajets en charge des retours à vide et vérifie les unités avant de multiplier par les flux.','En 2023, reprends le programme linéaire et la distance totale. En 2024, révise le coût et l’équilibre des flux. En 2025, calcule les temps et explique comment dimensionner le parc.'],
 ['Technologie de groupe','grid-2x2',['32','42a','51d'],'Revois le rangement binaire et la méthode à un seul passage pour former les îlots de 2023. Tiens compte du temps de réglage entre gammes.','Les questions de 2024 et 2025 sont plus courtes. Prépare une définition de l’objectif des îlots puis du code hybride.'],
 ['Lignes de fabrication et stocks tampons','factory',['41','51a','51b'],'Refais la production avec et sans stock ainsi que la charge du réparateur en 2024. En 2025, passe à l’efficacité maximale et au voisinage d’une répartition de stocks.','Vérifie si les temps sont exprimés en secondes, en minutes ou en cycles. Repère la capacité totale imposée.'],
 ['Recherche locale','refresh-cw',['44b','51b','51c'],'En 2024, compare les gains de plusieurs échanges de départements. En 2025, définis le voisinage, puis explique le rôle de la liste taboue et de la température du recuit simulé.','Ce thème recoupe les exercices d’agencement et de stocks.'],
 ['Fabrication en cloud','cloud',['42b','51e'],'Mémorise les quatre modèles de service demandés en 2024. Pour 2025, explique en quoi la fabrication est à la fois en réseau et orientée services.','']
]
function priorities(){
 if(!legacy)return sessionPriorities()
 main.innerHTML=`<div class="intro"><div><h1>Priorités de révision</h1><p>Fréquence et barèmes observés sur les trois sujets de 2023 à 2025.</p></div></div>
 <div class="focus"><b>14 à 15<span> / 20</span></b><div><h2>Agencement et VGA</h2>Ces deux exercices cumulent 15 points en 2023, 14 en 2024 et 15 en 2025. Commence par les refaire sans le corrigé.</div></div>
 <div class="head"><h2>Thèmes récurrents</h2></div>
 <section class="rows">${themes.map(([name,i,ids,p,t])=>`<article class="topic"><div class="topichead"><span class="tile ${i}">${icon(i,23)}</span><h3>${name}</h3><span class="freq">${new Set(ids.map(id=>id[0])).size} / 3 sessions</span></div><p>${p}</p>${t?`<p>${t}</p>`:''}<div class="refs">${ids.map(id=>go(id.length===2?id+'a':id,`202${id[0]} · Ex. ${id.slice(1)}`,'btn')).join('')}</div></article>`).join('')}</section><p class="foot">Les thèmes peuvent se recouper. Les fréquences passées ne prédisent pas le prochain examen.</p>`
}
function review(){
 const qs=questions.filter(pinned),c=courseOverview()
 main.innerHTML=`<div class="intro"><div><h1>À revoir</h1><p>Retrouve tes questions enregistrées et celles à retravailler.</p></div>${qs.length?act('review',icon('shuffle',18)+'Réviser au hasard','btn primary'):''}</div>
 ${c.todo?'<div class="study"><h2>Classification</h2>'+c.todo+'</div>':''}
 ${qs.length?`<section class="panel">${c.todo?'<h2>Ordonnancement</h2>':''}${qs.map(q=>qLink(q,true)).join('')}</section>`:c.todo?'':`<section class="panel empty">${icon('bookmark',38)}<h2>Aucune question à revoir</h2><p>Utilise le marque-page d’une question pour la garder ici.</p>${go(year,'Parcourir les annales','btn primary')}</section>`}`
}
function progress(){
 const c=courseOverview(),ok=done(questions)+c.done,again=questions.filter(q=>get(q.id).status==='retry').length+c.retry
 main.innerHTML=`<div class="intro"><div><h1>Ma progression</h1><p>Seules les questions marquées « Maîtrisée » comptent dans la progression.</p></div></div>
 <section class="panel"><div class="stats"><b>${ok}<small>Maîtrisées</small></b><b>${again}<small>À retravailler</small></b><b>${questions.length+c.all-ok-again}<small>Sans évaluation</small></b></div>
 ${c.summary}
 ${exams.map(e=>go(start(e).id,`<small>${e.year} · ${groupLabel} ${e.n}</small><span class="qtext">${e.title}</span>${done(e.qs)} / ${e.qs.length}${icon('chevron-right',16)}`,'qlink')).join('')}</section>
 <p>Tes brouillons, croquis et évaluations sont conservés dans ce navigateur sur cet appareil.</p>${act('reset','Réinitialiser mes révisions','btn')}`
}

function table(s){
 return `<div class="scroll"><table>${s.split(';').map((r,i)=>'<tr>'+r.split('|').map((v,j)=>i&&j?`<td>${v}</td>`:`<th>${v}</th>`).join('')+'</tr>').join('')}</table></div>`
}
const img=(id,label='Extrait du corrigé',cls='')=>`<button class="image ${cls}" data-act="zoom${id}" title="Agrandir"><img alt="${label}" src="${base}${id==='52'?'assets/guidage.svg':'extraits/'+id+'.png'}">${icon('zoom-in',18)}</button>`
function rich(s){
 return s.split('\n').map(l=>l[0]==='#'?table(l.slice(1)):l[0]==='@'?img(l.slice(1),'Schéma ou notation du corrigé'):l[0]==='='?`<div class="math">${l.slice(1)}</div>`:`<p>${l}</p>`).join('')
}
function answer(q){
 const s=get(q.id)
 const extra=['33e','52b','53f'].includes(q.id)?q.id+'2':q.extra
 const v=String(s.value||'').trim().replace(/\s/g,'').replace(',','.')
 let feedback=q.choices?feedbackChoice(q,s):''
 if(v&&q.num!==null){
   const valid=(q.id==='51a'||!v.endsWith('%'))&&/^\d*\.?\d+%?$/.test(v)
   const result=Number(v.replace('%',''))/(v.endsWith('%')?100:1)
   const correct=valid&&Math.abs(q.num-result)<(q.id==='51a'?0.00005:1e-8)
   feedback=`<div class="feedback ${correct?'good':''}">${correct?'Résultat conforme au corrigé.':valid?'Ta valeur diffère du corrigé. Vérifie le calcul et les unités.':'Saisis uniquement la valeur numérique dans le champ de résultat.'}</div>`
 }
 return `<div class="answerhead">${icon('book-open')}<h3>${legacy?'Corrigé du professeur':'Corrigé de l’annale'}</h3><small>${q.id==='53d'?'Extrait original · A2025, exercice 3d':'Reformulation'}</small></div>${feedback}
 ${q.note?`<aside>${icon('triangle-alert',21)}${q.note}</aside>`:''}
 ${q.id==='53d'?img('53d','Schéma original du professeur · Graphe, dual et plan de masse','original53')+buildDual.markup():rich(q.answer)+(legacy?'':chartHTML(q))+`
 <details ${q.id==='32a'||q.note?'open':''}><summary>Voir l’extrait original · A${q.ex.year}, question ${ref(q)}</summary>${img(q.id)}${extra?img(extra):''}</details>`}
 <div class="evaluate"><strong>Ton évaluation</strong><div>${act('retry',icon('rotate-ccw',16)+'À revoir','btn '+(s.status==='retry'?'retryBtn':''))}${act('ok',icon('check',18)+'Maîtrisée','btn '+(s.status==='ok'?'okBtn':''))}</div></div>`
}
function question(q){
 const {ex:e,id}=q, s=get(id), index=questions.indexOf(q),next=questions[index+1],prev=questions[index-1]
 const context=!!e.body&&!['51c','51d','51e','42a','42b'].includes(id)
 const first=e.qs[0]===q
 main.innerHTML=`<div class="crumb">${go(year,icon('chevron-left',17)+'Annales','link')}<span>/</span>Automne ${year}<span>/</span>${groupLabel} ${e.n}</div>
 <div class="workspace"><aside class="side panel"><small>${groupLabel} ${e.n} · ${pts(e.points)} point${e.points>1?'s':''}</small><h3>${e.title}</h3>
 ${e.qs.map(x=>go(x.id,`<span class="letter">${x.letter}</span>${x.title}${get(x.id).status?status(x):''}`,'sidelink '+(q===x?'selected ':'')+(get(x.id).status||''))).join('')}
 <div class="meter"><div><span style="width:${total(e.qs)}%"></span></div>${done(e.qs)} / ${e.qs.length}</div></aside>
 <div class="work"><div class="mobileqs">${e.qs.map(x=>go(x.id,x.letter,q===x?'selected':'')).join('')}</div>
 ${context?`<details class="context panel" ${e.figure||first||!legacy&&!q.choices?'open':''}><summary>Données de l’exercice</summary>${legacy?`<p>${e.body}</p>`:rich(e.body)}${e.table?table(e.table):''}${e.figure?img(e.id,e.figure):''}</details>`:''}
 <section class="panel problem">
 <div class="qhead"><span class="over">Question ${ref(q)} ${q.points?' · '+q.points+' pt'+(q.points>1?'s':''):''}</span>
 ${act('pin',icon('bookmark',21),'plain '+(s.pin?'pinned':''),s.pin?'Retirer le marque-page':'Enregistrer pour réviser')}</div>
 <h2>${q.title}</h2><p class="ask">${q.ask}</p>
 ${legacy?related(q):(q.matrix?incompatibilities(q.matrix):'')+optionsHTML(q,s)+gridHTML(q,s)}
 ${q.num!==null?`<label class="number">Résultat <input id="value" type="text" inputmode="decimal" autocomplete="off" placeholder="…" value="${esc(s.value)}">${q.unit||''}</label>`:''}
 <div class="draft"><label for="draft">${q.choices?'Ta justification':q.num!==null?'Ton calcul':'Ta réponse'}</label>${act('draw',icon('pencil',16)+'Croquis','link')}</div>
 <textarea id="draft" placeholder="Écris ici ton raisonnement…" rows="4">${esc(s.draft)}</textarea>
 <section id="drawing" ${s.ink?.length||q.truck||q.gantt?'':'hidden'}><canvas width="1000" height="500" aria-label="Brouillon de dessin"></canvas><div>${act('undo',icon('undo-2',16)+'Annuler','link')}${act('clear',icon('eraser',16)+'Effacer','link')}</div></section>
 <div class="actions">${act('show',icon('eye',18)+(q.num!==null||q.choices?'Vérifier et voir le corrigé':'Voir le corrigé'),'btn primary')}</div>
 <section id="answer" hidden></section>
 </section>
 <div class="between">${prev&&prev.ex.year===year?go(prev.id,'Précédente','btn'):'<span></span>'}${next&&next.ex.year===year?go(next.id,next.ex===e?'Question suivante':code==='SY40'?'Partie suivante':'Exercice suivant','btn'):go('progression','Voir mon bilan','btn primary')}</div>
 </div></div>`
 const selected=main.querySelector('.mobileqs .selected')
 if(selected?.offsetWidth)selected.parentElement.scrollLeft=selected.offsetLeft-selected.parentElement.offsetWidth/2
 const hide=()=>{document.querySelector('#answer').hidden=true;showLabel(false)}
 document.querySelector('#draft').oninput=ev=>{s.draft=ev.target.value;save();if(q.choices)hide()}
 if(q.num!==null)document.querySelector('#value').oninput=ev=>{s.value=ev.target.value;save();hide()}
 if(!legacy){
  state.recent=id;save()
  for(const field of main.querySelectorAll('input[name=choice]'))field.onchange=()=>{s.choice=field.value;save();hide()}
  for(const field of main.querySelectorAll('[data-cell]'))field.oninput=()=>{(s.grid??={})[field.dataset.cell]=field.value;save();hide()}
 }
 canvasSetup(s)
}
function canvasSetup(s){
 const canvas=document.querySelector('#drawing canvas'),ctx=canvas.getContext('2d')
 s.ink??=[]
 function mark(ev){
  const box=canvas.getBoundingClientRect()
  return [Math.round((ev.clientX-box.left)*1000/box.width),Math.round((ev.clientY-box.top)*500/box.height)]
 }
 function paint(){
  ctx.clearRect(0,0,1000,500);ctx.lineWidth=4;ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle='#193b88'
  if(current.truck||current.gantt)drawAxes(ctx,current.truck)
  for(const path of s.ink){
   ctx.beginPath();ctx.moveTo(...path[0]);for(const p of path)ctx.lineTo(...p);ctx.stroke()
  }
 }
 paint()
 canvas.onpointerdown=ev=>{if(!ev.isPrimary)return;canvas.setPointerCapture(ev.pointerId);draw=true;s.ink.push([mark(ev)]);paint()}
 canvas.onpointermove=ev=>{if(!draw||!ev.isPrimary)return;s.ink.at(-1).push(mark(ev));paint()}
 canvas.onpointerup=canvas.onpointercancel=()=>{draw=false;save()}
 document.querySelector('[data-act=undo]').onclick=()=>{s.ink.pop();paint();save()}
 document.querySelector('[data-act=clear]').onclick=()=>{if(s.ink.length&&confirm('Effacer ce croquis ?')){s.ink=[];paint();save()}}
}
function showLabel(open){
 const b=document.querySelector('[data-act=show]')
 b.innerHTML=icon(open?'eye-off':'eye',18)+(open?'Masquer le corrigé':current.num!==null||current.choices?'Vérifier et voir le corrigé':'Voir le corrigé')
 b.setAttribute('aria-expanded',open)
}
function random(qs){
 const pool=qs.filter(x=>x!==current)
 if(pool.length)location.hash=pool[Math.floor(Math.random()*pool.length)].id
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button[data-act]');if(!b)return
 const a=b.dataset.act
 if(a==='tung')window.Tung?.toggle()
 if(a==='theme'){state.dark=!state.dark;save();document.documentElement.classList.toggle('dark',state.dark);b.innerHTML=icon(state.dark?'sun':'moon');b.title=state.dark?'Mode clair':'Mode sombre';b.setAttribute('aria-label',b.title)}
 if(a==='progress')location.hash='progression'
 if(a==='random')random(questions)
 if(a==='review')random(questions.filter(pinned))
 if(a==='reset'&&confirm('Supprimer les réponses, croquis et la progression de '+code+' sur cet appareil ?')){state={dark:state.dark};save();route()}
 if(a.startsWith('expand')){
  const ids=a==='expandAll'?exams.filter(e=>e.year===year).map(e=>e.id):[a.slice(6)]
  const close=ids.every(id=>expanded.has(id))
  ids.forEach(id=>close?expanded.delete(id):expanded.add(id));home()
  document.querySelector(`[data-act="${a}"]`)?.focus({preventScroll:true})
 }
 if(a==='close')zoom.close()
 const s=current&&get(current.id),area=document.querySelector('#answer')
 if(a==='pin'){
  s.pin=!s.pin;save();topbar('annales')
  b.classList.toggle('pinned',s.pin);b.title=s.pin?'Retirer le marque-page':'Enregistrer pour réviser';b.setAttribute('aria-label',b.title)
 }
 if(a==='draw'){let box=document.querySelector('#drawing');box.hidden=!box.hidden;if(!box.hidden)box.scrollIntoView({block:'nearest'})}
 if(a==='show'){
  area.hidden=!area.hidden;showLabel(!area.hidden)
  if(!area.hidden){
    area.innerHTML=answer(current)
    if(current.id==='53d'){
      buildDual.init(area.querySelector('.construction'))
      dual53.init(area.querySelector('.cd-next .dual-demo'))
    }
    area.scrollIntoView({block:'start'})
  }
 }
 if(a==='ok'||a==='retry'){
  s.status=s.status===a?null:a
  save();topbar('annales')
  const e=current.ex,side=document.querySelector('.side')
  side.querySelector('.meter').innerHTML=`<div><span style="width:${total(e.qs)}%"></span></div>${done(e.qs)} / ${e.qs.length}`
  const link=side.querySelector('.selected');link.querySelector('svg')?.remove()
  link.className='sidelink selected '+(s.status||'')
  if(s.status)link.insertAdjacentHTML('beforeend',status(current))
  for(const id of ['ok','retry'])area.querySelector('[data-act='+id+']').classList.toggle(id+'Btn',s.status===id)
 }
 if(a.startsWith('zoom')){
  const picture=b.querySelector('img').cloneNode()
  zoom.querySelector('div').replaceChildren(picture);zoom.showModal()
  picture.onclick=()=>picture.classList.toggle('large')
 }
})
zoom.onclick=e=>{if(e.target===zoom)zoom.close()}
function route(){
 const path=location.hash.slice(1)
 const openDual=legacy&&path==='53d/corrige'
 current=lookup(openDual?'53d':path)
 if(years.includes(Number(path)))year=Number(path)
 if(current)year=current.ex.year
 state.year=year;save();draw=false
 if(zoom.open)zoom.close()
 const study=code==='SY40'&&(path==='classification'||path.startsWith('classification/'))
 const inCourse=study||legacy&&(path==='cours'||path.startsWith('cours/'))
 topbar(inCourse?'cours':['revoir','priorites','progression'].includes(path)?path:'annales')
 if(study)classification.open(path)
 else if(inCourse)courses(path)
 else if(current)question(current)
 else if(path==='revoir')review()
 else if(path==='priorites')priorities()
 else if(path==='progression')progress()
 else home()
 document.title=code+' · '+(current?current.title+' · '+year:main.querySelector('h1').textContent)
 window.scrollTo(0,0)
 window.Tung?.visit(current?.id,!!main.querySelector('.years,.sitting'))
 if(openDual)main.querySelector('[data-act=show]').click()
}
window.onhashchange=route
route()
