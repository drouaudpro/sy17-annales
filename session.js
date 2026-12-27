// A session file registers one sitting. Stable IDs keep drafts valid when another year is added.
const exams=[],questions=[],sessions=[]
function session(info){
 sessions.push(info)
 const {year,prefix}=info
 return (n,title,icon,points,body,items)=>{
  const id=prefix+'-'+n.replace('.','')
  const e={n,title,icon,points,body,id,year,qs:[],session:info}
  exams.push(e)
  items.forEach(([title,points,ask,answer,options={}],i)=>{
   const letter=String(i+1),ref=info.code==='SY40'&&n==='1'?letter:n+'.'+letter
   const q={id:id+'-'+letter,letter,ref,ex:e,title,ask,answer,points,num:null,...options}
   e.qs.push(q)
   questions.push(q)
  })
 }
}
function mcq(title,points,ask,choices,correct,answer,options={}){
 return [title,points,ask,answer,{choices,correct,...options}]
}
function optionsHTML(q,s){
 if(!q.choices)return ''
 return `<fieldset class="choices"><legend>Une seule réponse · Justification obligatoire</legend>${q.choices.map((choice,i)=>{
  const letter='ABCD'[i]
  return `<label><input type="radio" name="choice" value="${letter}" ${s.choice===letter?'checked':''}><b>${letter}</b><span>${choice}</span></label>`
 }).join('')}</fieldset>`
}
function gridHTML(q,s){
 if(!q.grid)return ''
 const [columns,...rows]=q.grid
 const names=columns.split('|')
 return `<div class="scroll"><table class="worksheet"><thead><tr>${names.map(t=>`<th>${t}</th>`).join('')}</tr></thead>
 <tbody>${rows.map((row,i)=>{
  const [name,...fixed]=row.split('|')
  return `<tr><th>${name}</th>${names.slice(1).map((col,j)=>`<td>${fixed[j]||`<input aria-label="${name} · ${col}" data-cell="${i}-${j}" value="${esc(s.grid?.[i+'-'+j])}" autocomplete="off">`}</td>`).join('')}</tr>`
 }).join('')}</tbody></table></div>`
}
function feedbackChoice(q,s){
 const right=s.choice===q.correct
 return `<div class="feedback ${right?'good':''}">${s.choice?(right?'Bon choix.':`Tu as choisi ${s.choice}.`):'Aucune réponse cochée.'} <b>Réponse ${q.correct}</b> · ${q.choices['ABCD'.indexOf(q.correct)]}</div>
 <small>${s.draft?.trim()?'Compare ta justification avec celle du corrigé.':'Pense à justifier ton choix pour obtenir les points.'}</small>`
}
function sitting(){
 return sessions.find(s=>s.year===year)
}
function sessionHome(){
 const s=sitting(),list=exams.filter(e=>e.year===year),qs=list.flatMap(e=>e.qs)
 const active=qs.filter(q=>get(q.id).status||get(q.id).choice||get(q.id).draft||get(q.id).grid||get(q.id).ink?.length)
 const next=qs.find(q=>q.id===state.recent&&get(q.id).status!=='ok')||qs.find(q=>get(q.id).status!=='ok')||qs[0]
 main.innerHTML=`<div class="intro"><div><h1>Annales d’examen</h1><p>${s.title}</p></div>${randomBtn()}</div>
 ${sessions.length>1?`<div class="refs">${sessions.map(x=>go(x.year,'Automne '+x.year,'btn '+(x===s?'primary':''))).join('')}</div>`:''}
 ${code==='SY40'?go('classification',icon('chart-no-axes-column',25)+'<div><strong>Classification et analyse de données</strong><small>Ateliers interactifs · Sorties R · Questions des finaux</small></div>'+icon('chevron-right'),'class-entry'):''}
 <section class="sitting"><div><span class="over">${s.code} · ${s.kind}</span><h2>Automne ${year}</h2>
 <div class="meta">${icon('clock-3',16)}${s.duration} <i></i> ${s.parts.length} parties <i></i> ${qs.length} questions</div>
 <div class="meter"><div><span style="width:${total(qs)}%"></span></div>${done(qs)} / ${qs.length} maîtrisées</div>
 ${go(next.id,icon('play',16)+(done(qs)===qs.length?'Revoir la session':active.length?'Reprendre':'Commencer'), 'btn primary')}</div>
 <img src="illustration.svg" alt=""></section>
 <div class="head"><h2>${s.code==='SY40'?'Parties':'Exercices'}</h2>${act('expandAll',icon('list-checks',18)+(list.every(e=>expanded.has(e.id))?'Tout replier':'Tout déplier'),'link')}</div>
 <section class="rows">${list.map(e=>row(e)).join('')}</section>
 <p class="foot">${s.info}</p>`
}
function sessionPriorities(){
 const s=sitting()
 main.innerHTML=`<div class="intro"><div><h1>Priorités de révision</h1><p>${s.kind} · Automne ${year}. </p></div></div>
 ${code==='SY40'?go('classification','<div><strong>Classification · Trois sujets</strong><small>Travaille d’abord la préparation, l’ACP et les matrices. Pour A24, entraîne-toi aussi à commenter les figures R.</small></div>'+icon('chevron-right'),'class-entry'):''}
 <div class="focus"><div><h2>Le barème du sujet</h2><p>${s.info} Les priorités suivent les points indiqués dans le sujet. Ce barème porte uniquement sur cette session.</p></div></div>
 <section class="rows">${s.parts.map(([title,points,tip],i)=>{
  const list=exams.filter(e=>e.year===year&&Number(e.n.split('.')[0])===i+1)
  return `<article class="topic"><div class="topichead"><span class="tile ${list[0].icon}">${icon(list[0].icon,23)}</span><h3>${title}</h3><span class="freq">${points} pts</span></div><p>${tip}</p><div class="refs">${list.map(e=>go(start(e).id,`${s.code==='SY40'?'Partie':'Exercice'} ${e.n} · ${pts(e.points)} pt${e.points>1?'s':''}`,'btn')).join('')}</div></article>`
 }).join('')}</section>`
}
function incompatibilities(rows){
 const names=[...'ABCDEFGHIJ']
 return table(['Produit|'+names.join('|'),...rows.map((r,i)=>names[i]+'|'+names.map(x=>r.includes(x)?'✕':'·').join('|'))].join(';'))
}
function chartHTML(q){
 if(!q.chart&&!q.gantt)return ''
 const durations=[6,6,3,2,4,3,5,2,7,4,4,8]
 const limit=q.gantt?60:Math.max(...q.chart.map(items=>items.reduce((t,id)=>t+durations[id-1],0)))
 const tracks=q.gantt?[0,3,10,15,24].map((t,i)=>[0,28].map((shift,j)=>[t+shift,[3,2,2,2,4][i],j+1])):q.chart.map(items=>{
  let t=0
  return items.map(id=>{const start=t;t+=durations[id-1];return [start,durations[id-1],id]})
 })
 return `<figure class="timeline"><figcaption>${q.gantt?'Transports chargés · Deux cycles du corrigé':'Planning · Numéros des pièces'}</figcaption>
 ${tracks.map((row,i)=>`<div><b>${q.gantt?'Z'+i:'M'+(i+1)}</b><div>${row.map(([t,d,id])=>`<span class="bar-block" title="${t} → ${t+d}" style="left:${100*t/limit}%;width:${100*d/limit}%;--shade:${id%3};animation-delay:${t*22}ms">${q.gantt?'':id}</span>`).join('')}</div></div>`).join('')}
 <footer>${[0,...Array.from({length:Math.floor((limit-1)/(q.gantt?10:5))},(_,j)=>(j+1)*(q.gantt?10:5)),limit].map(t=>`<span style="left:${100*t/limit}%">${t}</span>`).join('')}</footer></figure>`
}
function drawAxes(ctx,truck){
 ctx.save()
 ctx.fillStyle='#fff';ctx.fillRect(0,0,1000,500)
 ctx.font='600 21px system-ui';ctx.textAlign='center'
 ctx.fillStyle='#334a6a';ctx.strokeStyle='#b9ccdf';ctx.lineWidth=1.5
 for(let i=0;i<=12;i++){
  const x=70+i*73
  ctx.beginPath();ctx.moveTo(x,65);ctx.lineTo(x,440);ctx.stroke()
  ctx.fillText(truck?String(i*.5):String(i*5),x,471)
 }
 for(let i=0;i<=5;i++){
  const y=440-i*75
  ctx.beginPath();ctx.moveTo(70,y);ctx.lineTo(946,y);ctx.stroke()
  if(truck||i<5)ctx.fillText(truck?String(i*.5):'Z'+i,34,truck?y+7:y-30)
 }
 ctx.textAlign='left';ctx.fillText(truck?'Fond':'Mouvements',70,42)
 ctx.textAlign='right';ctx.fillText(truck?'Porte →   (m)':'Temps (min)',945,42)
 ctx.restore()
}
