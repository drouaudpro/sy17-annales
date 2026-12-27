const classLabs=(()=>{
const {min,max,sqrt,hypot}=Math
const n=(x,d=2)=>Number(x.toFixed(d)).toLocaleString('fr-FR',{maximumFractionDigits:d})
const pct=(x,d=1)=>n(100*x,d)+' %'
const sum=a=>a.reduce((s,x)=>s+x,0)
const colors=['#6247da','#008880','#e86440','#2776ce','#bb4794']
const field=(key,label,options,v=0)=>`<label>${label}<select data-lab="${key}">${options.map((opt,i)=>`<option value="${i}" ${v===i?'selected':''}>${opt}</option>`).join('')}</select></label>`
const range=(key,label,a,b,v)=>`<label>${label}<input type="range" min="${a}" max="${b}" value="${v}" data-lab="${key}"></label>`
const sets=['Iris','Skulls','Wine'],choose=()=>field('set','Jeu de données',sets)
const plot=(body,name,h=300,cls='')=>`<svg viewBox="0 0 500 ${h}" class="labplot ${cls}" aria-label="${name}">${body}</svg>`
const line=(x,y,u,v,c='#dbe3f1',w=1,extra='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" ${extra}/>`
const text=(x,y,t,c='#50617b',size=13,align='middle')=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${align}" fill="${c}">${t}</text>`
const dot=(x,y,r,c,title='',extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="white" stroke-width="1" ${extra}><title>${title}</title></circle>`
const poly=(points,c=colors[0],w=3)=>`<polyline points="${points.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`
const seq=(len,f)=>Array.from({length:len},(_,i)=>f(i)).join('')
const key=(labels)=>`<div class="labkey">${labels.map((v,i)=>`<span style="--key:${colors[i]}">${v}</span>`).join('')}</div>`
const stats=(...pairs)=>`<div class="labstats">${pairs.map(([label,value])=>`<div><small>${label}</small><b>${value}</b></div>`).join('')}</div>`
const result=(a,b)=>`<div class="labresult"><div>${a}</div><div>${b}</div></div>`
const read=(t)=>`<div class="readout">${t}</div>`
const r=(t)=>`<pre class="rbox"><code>${esc(t)}</code></pre>`
const dimensions=[null,[1095,723],[1236,144],[1260,1248],[1146,366],[756,726],[750,672],[759,804],[759,738],[714,1026],[666,969],[672,897],[693,927]]
const fig=(i,label)=>`<button class="image" data-act="zoom-class-${i}" title="Agrandir la figure ${i}"><img width="${dimensions[i][0]}" height="${dimensions[i][1]}" src="classification/fig${i}.png" alt="A24 · Figure ${i} · ${label}">${icon('zoom-in',18)}</button>`
const matrix=(heads,rows)=>`<div class="scroll"><table><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(a=>`<tr>${a.map((t,i)=>i?`<td>${t}</td>`:`<th>${t}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`
const grid=(xmin,xmax,ymin,ymax,labels=['PC1','PC2'],square=false)=>{
 const x=t=>square?258+230*(t-(xmax+xmin)/2)/(xmax-xmin):46+(t-xmin)*424/(xmax-xmin),y=t=>263-(t-ymin)*230/(ymax-ymin)
 let svg=''
 for(let i=0;i<5;i++){
  const u=xmin+(xmax-xmin)*i/4,v=ymin+(ymax-ymin)*i/4
  svg+=line(x(u),33,x(u),263,u===0?'#8896b2':undefined)+text(x(u),282,n(u,xmax<1?4:2))
  svg+=line(46,y(v),470,y(v),v===0?'#8896b2':undefined)+text(square?130:38,y(v)+4,n(v,2),undefined,12,'end')
 }
 return {x,y,svg:svg+text(470,298,labels[0],undefined,12,'end')+text(44,20,labels[1],undefined,12,'start')}
}
const a24=[.3199,.5145,.6644,.7839,.87387,.92404,.96293,1]
const groups=[
 [[-.9,-1],[-1.1,-.8],[0,.1],[1.2,.9],[.8,1.1]],
 [[-1.1,-.9],[-.8,-1],[.1,.2],[1,1.2],[.7,.8]]
]
const neighbors=(group)=>groups[group].map(([x,y],i)=>({x,y,id:'ABCDE'[i],dist:hypot(x-groups[group][3][0],y-groups[group][3][1])})).sort((a,b)=>a.dist-b.dist)
const Amodels=['Logistique','k-NN','Forêt','SVM']
const mats=[[45,12,6,37],[35,15,8,42],[8,10,2,80],[7,4,19,48],[5,2,21,50],[9,3,17,49],[7,4,19,48]]
const names=['Groupe A','Groupe B','TD1 · Défaut',...Amodels.map(m=>'A24 · '+m)]
function measures([vp,fp,fn,vn]){
 return [(vp+vn)/(vp+vn+fp+fn),vp/(vp+fp),vp/(vp+fn),vn/(vn+fp),2*vp/(2*vp+fp+fn)]
}
const metrics=['Exactitude','Précision','Rappel','Spécificité','F1']
const voteCache=new Map()
const labs=[
{title:'Du signal à l’alerte',source:'Cours 1 · fenêtres de vibration',controls:()=>range('peak','Amplitude du 5ᵉ point',1,9,6),
 draw:({peak=6})=>{
 const samples=[1,-1,2,-2,peak,-1],g=grid(1,6,-3,9,['Mesure','Vibration (mm/s)'])
 const points=samples.map((v,i)=>[g.x(i+1),g.y(v)])
 const rms=sqrt(sum(samples.map(x=>x*x))/6)
 return result(plot(g.svg+poly(points)+points.map(([x,y],i)=>dot(x,y,6,i===4?colors[2]:colors[0])+text(x,y-11,samples[i])).join(''),'Signal de vibration'),stats(['Maximum',max(2,peak)],['RMS',n(rms)])+read(`Le signal passe par zéro, sa moyenne peut masquer les oscillations. La valeur efficace RMS vaut √(${11+peak*peak} / 6) = <b>${n(rms)} mm/s</b>.`)+`<p>Compare les positions 1 et 6 du curseur. Le pic passe de 2 à 6, le RMS de 1,41 à 2,80. Le maximum réagit davantage au choc isolé.</p>`)
}},
{title:'Enquêter sur une mesure',source:'TD1 · 12 observations',controls:()=>field('missing','Vibration absente',['Garder le manque','Illustrer la médiane'])+field('out','Ligne 12',['Afficher 120 °C','Isoler pour vérifier']),
 draw:({missing=0,out=0})=>{
 const temp=[62,64,61,67,69,72,75,78,74,66,71,120],vib=[1.8,2,1.7,2.4,2.8,3.1,3.8,4.2,3.6,null,3,2.2]
 const g=grid(60,out?80:124,1,5,['Température (°C)','Vibration (mm/s)'])
 let s=g.svg
 vib.forEach((v,i)=>{
  if(i===11&&out||i===9&&!missing)return
  const x=g.x(temp[i]),y=g.y(v??2.8)
  s+=dot(x,y,6,i===9?colors[0]:i>=5&&i<=8||i===10?colors[2]:colors[1],'Mesure '+(i+1))
  if([9,11].includes(i))s+=text(x,y-12,'n° '+(i+1))
 })
 return result(plot(s,'Température et vibration du moteur')+key(['Imputation','Normal','Défaut']),stats(['Points visibles',11+missing-out],['NA dans le TD initial',2])+read(`${out?'Sans la mesure 12, la tendance croissante ressort mieux. Cette comparaison ne prouve pas une erreur du capteur.':'À 120 °C, la ligne 12 est isolée et reste étiquetée normale. Vérifie le capteur, la charge et l’horodatage avant de la retirer.'}`)+`<p>Il manque la vibration de la ligne 10 et l’intensité de la 11. ${missing?'La médiane descriptive vaut 2,8. Pour prédire, estime-la sur le train seulement.':'La ligne 11 reste visible car ses deux coordonnées sont connues.'}</p>`)
}},
{title:'Combien d’axes garder ?',source:'Figure 4 et TD2–3 · valeurs cumulées',controls:()=>field('set','Sortie R',['A24',...sets])+range('goal','Variance recherchée (%)',50,99,80),
 draw:({set=0,goal=80})=>{
 const ratios=set?classData[sets[set-1]].ratio:[.3199,.1946,.1499,.1195,.09002,.05018,.03888,.03707],cum=set?ratios.map((_,i)=>sum(ratios.slice(0,i+1))):a24
 const keep=cum.findIndex(x=>x>=goal/100)+1,w=422/ratios.length,x=i=>49+w*(i+.5),y=v=>252-213*v
 let s=seq(5,i=>line(45,y(i/4),477,y(i/4))+text(36,y(i/4)+5,i*25+'%',undefined,11,'end'))
 s+=ratios.map((v,i)=>`<rect x="${x(i)-.34*w}" y="${y(v)}" width="${.68*w}" height="${213*v}" rx="4" fill="${i<keep?colors[0]:'#cfd8eb'}"><title>PC${i+1} · ${pct(v,2)}</title></rect>`+text(x(i),274,i+1)).join('')
 s+=line(45,y(goal/100),475,y(goal/100),colors[2],2,'stroke-dasharray="6 4"')+poly(cum.map((v,i)=>[x(i),y(v)]),colors[1])+cum.map((v,i)=>dot(x(i),y(v),i+1===keep?7:4,colors[1],pct(v,2))).join('')+text(455,293,'Axe')
 return result(plot(s,'Inertie de chaque axe et variance cumulée')+key(['Par axe','Cumul','Seuil']),stats(['Objectif',goal+' %'],['Axes retenus',keep])+read(`${keep>1?'Avec '+(keep-1)+' axe(s), le cumul s’arrête à '+pct(cum[keep-2],2)+'. ':''}<b>PC${keep} porte le cumul à ${pct(cum[keep-1],2)}</b>. C’est le premier cumul qui atteint ${goal} %.`)+`<p>Le plan PC1–PC2 montre ${pct(cum[1],2)} de l’inertie. Les barres donnent les parts individuelles, la courbe leur somme.</p>`)+r('summary(acp)  # lecture simplifiée\n'+['PC                 ','Proportion         ','Cumulative         '].map((s,j)=>s+ratios.map((v,i)=>String(j===0?i+1:(j===1?v:cum[i]).toFixed(4)).padStart(8)).join('')).join('\n'))
}},
{title:'Relier les flèches et les observations',source:'Exploration sous R · prcomp(scale. = TRUE)',controls:()=>choose()+field('axis','Deuxième axe',['PC2','PC3']),
 draw:({set=0,axis=0,v1=0,v2=2})=>{
 const d=classData[sets[set]],j=1+axis

 let limit=max(...d.xy.flatMap(a=>[abs(a[0]),abs(a[j])]))
 function abs(t){return Math.abs(t)}
 limit=Math.ceil(limit)
 const z=grid(-limit,limit,-limit,limit,['PC1 · '+pct(d.ratio[0]),'PC'+(j+1)+' · '+pct(d.ratio[j])],true)
 // Equal axis scales preserve angles and distances.
 const points=d.xy.map(([u,...more],i)=>dot(z.x(u),z.y(more[axis]),4.1,colors[d.y[i]],d.labels[d.y[i]]+' · '+(i+1),'opacity=".78"')).join('')
 let s='<circle cx="250" cy="147" r="118" fill="#f3f5ff" stroke="#bccae6"/>'+line(110,147,390,147)+line(250,18,250,276)+text(404,151,'PC1')+text(271,20,'PC'+(j+1))
 const sq=i=>d.vectors[i][0]**2+d.vectors[i][j]**2
 s+=d.vectors.map((v,i)=>{
  const x=250+118*v[0],y=147-118*v[j],active=i===v1||i===v2,c=i===v1?colors[0]:i===v2?colors[2]:'#a8b7d6'
  const angle=Math.atan2(y-147,x-250)*180/Math.PI
  const head=`<path d="M0 0 L-11 -5 L-9 0 L-11 5 Z" transform="translate(${x} ${y}) rotate(${angle})" fill="${c}"><title>${d.names[i]}</title></path>`
  const start=x>250
  const labelX=start?min(x+10,490-7.5*d.names[i].length):max(x-10,10+7.5*d.names[i].length)
  return line(250,147,x,y,c,active?3:1.6)+head+(active?text(labelX,y+(i===v1?-8:16),d.names[i],c,13,start?'start':'end'):'')
 }).join('')
 const corr=d.corr[v1][v2],angle=d.vectors[v1][0]*d.vectors[v2][0]+d.vectors[v1][j]*d.vectors[v2][j]
 return `<div class="labtools">${field('v1','Flèche violette',d.names,v1)}${field('v2','Flèche orange',d.names,v2)}</div>`+result(plot(s,'Cercle des corrélations'),plot(z.svg+points,'Projection des individus')+key(d.labels))+
 stats(['Plan PC1–PC'+(j+1),pct(d.ratio[0]+d.ratio[j])],['cos² · '+d.names[v1],n(sq(v1))],['cos² · '+d.names[v2],n(sq(v2))],['Corrélation réelle',n(corr)])+
 read(`${v1===v2?'Sélectionne deux variables différentes.':min(sq(v1),sq(v2))<.5?'Au moins une flèche est courte. L’angle sur ce plan est peu fiable. Compare avec la corrélation sur les données initiales.':(Math.abs(angle)<.18?'Les flèches sont proches de la perpendiculaire.':angle>0?'Les flèches pointent globalement du même côté.':'Les flèches s’opposent sur ce plan.')} La corrélation calculée sur les ${d.y.length} observations vaut ${n(corr)}. ${['Setosa se détache, versicolor et virginica se recouvrent en partie.','Les époques se recouvrent beaucoup. Une séparation simple est difficile.','Observe les zones communes entre les types de vin et compare les deux plans.'][set]}`)+
 matrix(['Variable','Corr. PC1','Corr. PC'+(j+1),'Contribution PC1'],[v1,v2].map(i=>[d.names[i],n(d.vectors[i][0]),n(d.vectors[i][j]),pct(d.vectors[i][0]**2/(d.ratio[0]*d.names.length))]))
}},
{title:'Qui vote autour du point D ?',source:'Finaux A et B · TD2',controls:()=>field('set','Exemple',['Groupe A','Groupe B','Iris · carte interactive'],2)+field('k','Nombre de voisins',[1,3,5,7,11,15],1),
 draw:({set=2,k=1,query=[-1,.24]})=>{
 const size=[1,3,5,7,11,15][k]
 if(set<2){
  const g=grid(-1.6,1.6,-1.6,1.6,['X1','X2'],true),[d,...others]=neighbors(set),count=min(4,size)
  const s=g.svg+others.slice(0,count).map(o=>line(g.x(d.x),g.y(d.y),g.x(o.x),g.y(o.y),colors[0],1.7,'stroke-dasharray="5 4"')).join('')+[d,...others].map((o,i)=>dot(g.x(o.x),g.y(o.y),8,i===0?colors[2]:i<=count?colors[0]:'#a8b7d6')+text(g.x(o.x),g.y(o.y)-12,o.id)).join('')
  return result(plot(s,'Voisins de D dans les coordonnées fournies'),matrix(['Point','Distance à D'],others.map(o=>[o.id,n(o.dist,3)]))+read(size>4?'Il reste seulement 4 voisins après exclusion de D. Choisis k = 3 comme au final.':`Les ${count} plus proches dans le plan fourni sont <b>${others.slice(0,count).map(o=>o.id).join(', ')}</b>. Sans les étiquettes, aucun vote de classe n’est calculable.`))+`<p>Distances euclidiennes dans (X1, X2). Le pourcentage de CP1 seul ne donne pas les coordonnées sur CP1.</p>`
 }
 const d=classData.Iris,g=grid(-5.2,5.2,-2.82,2.82),nearest=(x,y)=>d.xy.map(([a,b],i)=>[hypot(x-a,y-b),d.y[i],i]).sort((a,b)=>a[0]-b[0]).slice(0,size)
 function vote(rows){const counts=[0,0,0];rows.forEach(([,i])=>counts[i]++);return counts}
 function winner(counts){const m=max(...counts);return counts.indexOf(m)===counts.lastIndexOf(m)?counts.indexOf(m):-1}
 const colorsByClass=voteCache.get(size)||['','','','']
 if(!voteCache.has(size)){
 for(let j=0;j<28;j++)for(let i=0;i<52;i++){
  const id=winner(vote(nearest((i+.5)*10.4/52-5.2,2.82-(j+.5)*5.64/28)))
  colorsByClass[id+1]+=`M${(46+i*424/52).toFixed(1)} ${(33+j*230/28).toFixed(1)}h8.4v8.4h-8.4Z`
 }
 voteCache.set(size,colorsByClass)
 }
 const rows=nearest(...query),counts=vote(rows),win=winner(counts)
 const x=g.x(query[0]),y=g.y(query[1])
 const s=colorsByClass.map((path,i)=>`<path fill="${colors[i-1]||'#758092'}" opacity=".16" d="${path}"/>`).join('')+g.svg+d.xy.map(([u,v],i)=>dot(g.x(u),g.y(v),3.7,colors[d.y[i]],d.labels[d.y[i]])).join('')+rows.map(([,c,i])=>line(x,y,g.x(d.xy[i][0]),g.y(d.xy[i][1]),'#172347',1.45)).join('')+dot(x,y,8,'#162038','Point à classer')+text(x,y-12,'D','#162038',15)
 return result(plot(s,'Carte de vote. Clique pour déplacer D.',300,'vote-map')+key(d.labels),`<b>Déplace D sur le graphique</b><p>Ou utilise les flèches du clavier sur la carte. Les couleurs de fond montrent le vote majoritaire local.</p>`+matrix(['Espèce','Votes'],counts.map((v,i)=>[d.labels[i],v]))+read(win<0?'Égalité entre classes. Même avec un k impair, trois classes peuvent être à égalité.':`<b>${d.labels[win]}</b> remporte ${counts[win]} voix sur ${size}. Le voisin le plus proche est à ${n(rows[0][0])} unité.`))+`<p>Illustration descriptive dans le plan PC1–PC2 d’Iris. Le fond est échantillonné sur une grille. Les distances égales sont départagées par l’ordre des lignes.</p>`
}},
{title:'Tester la réduction de dimension',source:'TD2 et TD3 · calculs R reproductibles',controls:()=>choose()+field('k','k',[1,3,5,7,11,15],2),draw:({set=0,k=2})=>{
 const d=classData[sets[set]],nt=d.y.length-d.train,values=d.scores.map(row=>row[k]),w=414/values.length
 const bars=values.map((v,i)=>`<rect x="${50+i*w}" y="${246-200*v/nt}" width="${w*.72}" height="${200*v/nt}" rx="4" fill="${colors[i?0:1]}"/>`+text(50+(i+.36)*w,235-200*v/nt,v)+text(50+(i+.36)*w,265,i||'X')).join('')
 return result(plot(line(40,246,475,246)+line(40,46,475,46)+text(26,50,nt)+text(26,250,0)+bars+text(250,289,'X = variables standardisées   ·   Nombre de composantes'),'Bonnes prédictions sur le test'),stats(['Train',d.train],['Test',nt])+read(`Sur ${nt} tests, avec k = ${[1,3,5,7,11,15][k]}, <b>${values[0]} bonnes réponses</b> sur les variables standardisées contre <b>${values[2]}</b> sur deux axes.`)+`<p>Chaque barre donne un effectif. Toutes les composantes d’une ACP orthogonale préservent les distances standardisées. Les égalités peuvent modifier le vote.</p>`)+`<p>Comparaison pédagogique à découpage fixe. Choisis les réglages sur validation croisée, puis évalue une seule fois sur un test indépendant.</p>`
}},
{title:'Comparer cinq modèles sur Wine',source:'TD3 · 142 vins pour apprendre, 36 pour tester',controls:()=>field('space','Entrées',['13 variables standardisées','2 composantes','5 composantes'])+field('model','Matrice',['k-NN','Logistique','Arbre','Forêt','SVM'],2),
 draw:({space=0,model=2})=>{
 const ms=classData.models[space],labels=['k-NN · k = 5','Logistique','Arbre','Forêt','SVM'],acc=ms.map(m=>sum(m.map((r,i)=>r[i])))
 return result(`<div class="lab-bars">${acc.map((v,i)=>`<div><b>${labels[i]}</b><span><i style="width:${v/36*100}%;background:${i===model?colors[0]:'#a69af0'}"></i></span><strong>${v}/36</strong></div>`).join('')}</div>`,matrix(['Prédit ↓ / Réel →','1','2','3'],ms[model].map((row,i)=>[i+1,...row]))+read(`${labels[model]} · <b>${pct(acc[model]/36,2)}</b> de bonnes réponses. Une seule erreur change le score de 2,78 points.`))+`<p>Même partition pour toutes les méthodes. La logistique multinomiale conserve les trois classes. Les résultats décrivent ce tirage, sans prouver une supériorité générale.</p>`
}},
{title:'Décrypter une matrice de confusion',source:'Final A24 · groupes A et B · TD1',controls:()=>field('mat','Source',names)+field('flip','Classe cible',['Défaut ou pos','Normale ou neg'])+field('trans','Lignes',['Prédictions','Réalité']),
 draw:({mat=0,flip=0,trans=0})=>{
 const cells=flip?[...mats[mat]].reverse():mats[mat],values=measures(cells)
 const row=trans?['VP','FN','FP','VN']:['VP','FP','FN','VN'],sign=flip?['−','+']:['+','−']
 const desc=['Détectés','Fausses alertes','Manqués','Écartés à raison']
 const [a,b,c,d]=cells
 return result(`<div class="conf"><small>${trans?'Réel ↓<br>Prédit →':'Prédit ↓<br>Réel →'}</small><b>${sign[0]}</b><b>${sign[1]}</b>${row.map((id,i)=>{
 const j=['VP','FP','FN','VN'].indexOf(id)
 return (i%2===0?' <b>'+sign[i/2]+'</b>':'')+`<div class="${id}"><small>${id}</small><strong>${cells[j]}</strong><span>${desc[j]}</span></div>`}).join('')}</div>`,matrix(['Indicateur','Calcul','Valeur'],metrics.map((m,i)=>[m,[`${a+d}/${a+b+c+d}`,`${a}/${a+b}`,`${a}/${a+c}`,`${d}/${b+d}`,`${2*a}/${2*a+b+c}`][i],pct(values[i],2)])))+
 read(`Pour la classe cible ${sign[0]}, ${a} cas sur ${a+c} sont retrouvés et ${a} prédictions sur ${a+b} sont justes. ${mat>=3?'A24 utilise neg comme classe positive dans R. Choisis « Normale ou neg » pour retrouver la sensibilité imprimée.':mat===2?'Le TD1 met la réalité en ligne. Change les lignes pour retrouver son tableau.':'Le final met les prédictions en ligne. Le rappel se lit donc dans la colonne réelle positive.'}`)
}},
{title:'Arbitrer entre alertes et pannes manquées',source:'AI4I · forêt aléatoire · 1 999 observations test',controls:()=>range('th','Seuil × 10',1,7,5)+field('cost','Coût d’un oubli en fausses alertes',[1,5,10,50,100],2),
 draw:({th=5,cost=2})=>{
 const values=[[59,90],[56,34],[53,12],[48,5],[41,3],[33,2],[23,2]]
 const [a,b]=values[th-1],weight=[1,5,10,50,100][cost]
 const scenario=values.map(([tp,fp])=>[tp,fp,67-tp,1932-fp])
 const g=grid(0,.05,0,1,['Taux de faux positifs','Rappel'])
 const ps=values.map(([tp,fp])=>[g.x(fp/1932),g.y(tp/67)])
 return result(plot(g.svg+poly(ps,colors[0])+ps.map(([x,y],i)=>dot(x,y,i+1===th?8:4,i+1===th?colors[2]:colors[0])+([0,1,2,4,6].includes(i)?text(x+15,y-9,n((i+1)/10)):'' )).join(''),'Zoom sur sept seuils de la courbe ROC')+'<small>Zoom ROC · abscisse de 0 à 0,05. Les points sont les sept seuils du TP, pas la courbe entière.</small>',stats(['Seuil',n(th/10)],['Rappel',pct(a/67)],['Précision',pct(a/(a+b))],['Spécificité',pct(1-b/1932)])+read(`<b>${a} pannes détectées, ${67-a} manquées, ${b} fausses alertes.</b> Coût simulé de ${weight*(67-a)+b} unités si une panne manquée coûte ${weight} fois une fausse alerte.`))+
 matrix(['Seuil','VP','FP','FN','VN','Exactitude','Coût fictif'],scenario.map((row,i)=>[n((i+1)/10),...row,pct(measures(row)[0],2),row[2]*weight+row[1]]))+
 '<p>Les coûts sont des hypothèses modifiables. Les effectifs sont reconstitués à partir des taux publiés. Cette exploration sur le test ne doit pas servir à régler le modèle.</p>'
}}]
function logit(){
 const fieldText='Type ~ Alcohol + Malic, family = binomial()'
 return '<div class="binary">'+r('> coef(summary(m))  # '+fieldText+'\n            Estimate Std. Error z value   Pr(>|z|)\n(Intercept) -36.2294    8.05862 -4.4957 6.9331e-06\nAlcohol       2.5952    0.61789  4.2000 2.6688e-05\nMalic         1.2013    0.31864  3.7702 1.6309e-04')+
 '<div class="labtools">'+range('alcohol','Alcohol',1103,1434,1260)+range('malic','Malic',74,565,243)+range('cut','Seuil (%)',5,95,50)+'</div><div class="probability"></div></div>'
}
function binary(el){
 const inputs=[...el.querySelectorAll('input')]
 function draw(){
  const [a,m,c]=inputs.map(i=>Number(i.value)/100)
  const eta=x=>-36.2294025639807+2.5951669919386*x+1.20134890525095*m
  const proba=x=>1/(1+Math.exp(-eta(x)))
  const g=grid(11,14.4,0,1,['Alcohol','P(type 3)'])
  const curve=Array.from({length:101},(_,i)=>11+i*.034).map(x=>[g.x(x),g.y(proba(x))])
  const p=proba(a)
  const guides=line(g.x(a),g.y(0),g.x(a),g.y(p),colors[0],1.7)+line(46,g.y(c),470,g.y(c),colors[2],2,'stroke-dasharray="6 4"')
  el.querySelector('.probability').innerHTML=result(plot(g.svg+guides+poly(curve)+dot(g.x(a),g.y(p),7,colors[0]),'Courbe de probabilité du type 3 en fonction de Alcohol')+
  '<small>La ligne orange représente le seuil de décision.</small>',stats(['Alcohol',n(a)],['Malic',n(m)],['Probabilité',pct(p)],['Classe prédite',p>=c?3:2])+read(`Le score linéaire vaut ${n(eta(a),3)}. La probabilité du type 3 est ${p>=c?'supérieure ou égale':'inférieure'} au seuil de ${pct(c)}. Change uniquement le seuil pour voir ce qui arrive à la classe.`))
 }
 inputs.forEach(i=>i.oninput=draw)
 draw()
}

function mount(i){
 if(i===6)binary(document.querySelector(".binary"))
 const el=document.querySelector('#class-lab')
 if(!el)return
 const data=labs[i],state={}
 el.innerHTML=`<div class="lab-title"><small>${data.source}</small><h2>${data.title}</h2></div><div class="labtools">${data.controls()}</div><div class="laboutput"></div>`
 const out=el.querySelector('.laboutput')
 function render(){
  out.innerHTML=data.draw(state)
  const map=out.querySelector('.vote-map')
  if(map){
   map.tabIndex=0
   map.setAttribute('role','application')
   map.onclick=e=>{
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(map.getScreenCTM().inverse())
    move((p.x-46)/424*10.4-5.2,2.82-(p.y-33)/230*5.64)
   }
   function move(x,y){state.query=[max(-5.2,min(x,5.2)),max(-2.82,min(y,2.82))];render()}
   map.onkeydown=e=>{
    if(!e.key.startsWith('Arrow'))return
    e.preventDefault()
    const [x,y]=state.query||[-1,.24]
    move(x+(e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0),y+(e.key==='ArrowUp'?.2:e.key==='ArrowDown'?-.2:0))
    out.querySelector('.vote-map').focus({preventScroll:true})
   }
  }
 }
 el.oninput=e=>{
  const k=e.target.dataset.lab;if(!k)return
  state[k]=Number(e.target.value)
  if(k==='set'){state.v1=0;state.v2=2}
  const nested=out.contains(e.target)
  render()
  if(nested)out.querySelector('[data-lab='+k+']')?.focus({preventScroll:true})
 }
 render()
}
return {mount,r,fig,matrix,stats,neighbors,measures,logit}
})()
