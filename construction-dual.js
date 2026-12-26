// Ex. 3d de 2025. Les 15 arêtes sont communes aux deux dessins, une à une.
// X désigne le sommet EX. Chaque entrée donne les deux faces bordant l'arête.
const buildDual = (()=>{
  const vertices={A:[125,177],B:[300,177],C:[125,307],D:[485,177],E:[300,307],F:[485,307],X:[300,55]}
  const edges={
    AE:[4,5],AB:[1,5],AC:[3,4],BD:[2,7],BE:[5,6],BF:[6,7],CE:[4,10],DF:[7,8],EF:[6,9],
    XA:[1,3],XB:[1,2],XD:[2,8],XF:[8,9],XE:[9,10],XC:[3,10]
  }
  const bends={XA:[135,121],XD:[513,151],EF:[421,327],XF:[557,254],XC:[72,337]}
  const curves={XC:'C156 70 43 103 35 192 S60 287 125 307',XF:'C520 55 601 172 485 307',XE:'C570 -15 624 105 605 246 C591 370 497 414 300 307'}
  const edgePath=key=>'M'+vertices[key[0]]+(curves[key]||'L'+vertices[key[1]])
  const faces=[
    '', 'M300 55L125 177H300Z','M300 55V177H485Z',edgePath('XC')+'V177Z',
    'M125 177V307H300Z','M125 177H300V307Z','M300 177V307H485Z',
    'M300 177H485V307Z',edgePath('XF')+'V177Z',
    edgePath('XE')+'H485C601 172 520 55 300 55Z',
    'M0 0H660V420H0Z '+edgePath('XC')+'H300C497 414 591 370 605 246 C624 105 570 -15 300 55Z'
  ]
  const start=[null,[242,133],[361,133],[75,166],[181,264],[243,221],[355,263],[424,220],[510,212],[516,340],[181,365]]
  const end=[null,[274,47],[453,47],[52,210],[172,210],[274,210],[352,210],[453,210],[588,210],[352,373],[172,373]]
  const blocks={
    A:[[3,1,5,4],[200,152],'#b6d6ff'],B:[[1,2,7,6,5],[364,128],'#d6c6ff'],
    C:[[3,4,10],[131,264],'#b2ebde'],D:[[2,8,7],[498,154],'#ffdaa5'],
    E:[[4,5,6,9,10],[262,292],'#ffc4d8'],F:[[6,7,8,9],[428,265],'#ade4fa']
  }
  const keys=Object.keys(edges),letters=Object.keys(vertices)
  const name=k=>k==='X'?'EX':k
  const pair=k=>name(k[0])+'–'+name(k[1])
  const clamp=x=>Math.min(1,Math.max(0,x))
  const ease=x=>{const t=clamp(x);return t*t*(3-2*t)}
  const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
  const chain=(points,t)=>{
    const x=clamp(t)*(points.length-1),i=Math.min(Math.floor(x),points.length-2)
    return lerp(points[i],points[i+1],x-i)
  }
  function geometry(t){
    const p=start.map((v,i)=>i?lerp(v,end[i],t):null)
    const paths={}
    for(const k of keys){
      const [a,b]=edges[k],mid=lerp(p[a],p[b],.5)
      paths[k]=[p[a],bends[k]?lerp(bends[k],lerp(end[a],end[b],.5),t):mid,p[b]]
    }
    return {p,paths}
  }
  const labels=['Départ','Faces','Exemple','Tracés','Dual']
  const pauseIcon='<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="2" width="4" height="12" rx="1"/><rect x="9" y="2" width="4" height="12" rx="1"/></svg>'
  function markup(){
    return `<section class="dual-demo construction" aria-label="Construction du graphe dual">
      <div class="dual-title"><span class="over">Animation pas à pas</span><h3>Du graphe planaire au graphe dual</h3></div>
      <div class="dual-steps">${labels.map((label,i)=>`<button type="button" data-phase="${i}"><span>${i+1}</span>${label}</button>`).join('')}</div>
      <div class="dual-scene">
        <svg viewBox="0 0 660 420" role="img" aria-label="Du graphe à sept sommets au dual à dix sommets. Une arête bleue traverse chaque arête du graphe de départ.">
          <g class="cd-faces">${faces.slice(1).map(d=>`<path d="${d}" fill-rule="evenodd"/>`).join('')}</g>
          <g class="cd-blocks">${Object.values(blocks).map(b=>`<path fill="${b[2]}"/>`).join('')}</g>
          <g class="cd-graph">${keys.map(k=>`<path d="${edgePath(k)}"/>`).join('')}</g>
          <g class="cd-network">${keys.map(k=>`<path data-line="${k}" pathLength="1"/>`).join('')}</g>
          <g class="cd-letters">${letters.map(id=>`<g><circle r="20"/><text>${name(id)}</text></g>`).join('')}</g>
          <g class="cd-points">${faces.slice(1).map((_,i)=>`<g><circle/><text>f${i+1}</text></g>`).join('')}</g>
        </svg>
        <div class="cd-key"><span>Graphe de départ</span><span>Graphe dual</span></div>
        <div class="dual-controls">
          <button type="button" class="btn primary dual-play"></button>
          <input type="range" min="0" max="400" step="1" value="0" aria-label="Construction du dual">
          <button type="button" class="plain dual-reset" title="Revenir au début" aria-label="Revenir au début">${icon('rotate-ccw',18)}</button>
        </div>
      </div>
      <div class="dual-caption" aria-live="polite"></div>
      <div class="dual-inspect">
        <strong>Essaie avec une autre arête</strong>
        <div class="dual-pairs">${keys.map(k=>`<button type="button" data-original="${k}" aria-label="Arête ${name(k[0])} et ${name(k[1])}">${pair(k)}</button>`).join('')}</div>
        <div class="dual-tip">Choisis une arête pour voir les deux faces qu’elle sépare. Puis appuie sur « Reprendre » pour compléter le dual.</div>
      </div>
    </section>
    <details class="cd-next"><summary>Étape suivante · Du dual au plan de masse</summary>${dual53.markup()}</details>`
  }
  const set=(el,key,val)=>el.setAttribute(key,val)
  const opacity=(el,value)=>el.style.opacity=String(value)
  const place=(el,p)=>set(el,'transform','translate('+p.join(' ')+')')
  function init(root){
    const find=s=>root.querySelector(s),list=s=>Array.from(root.querySelectorAll(s))
    const play=find('.dual-play'),slider=find('input'),caption=find('.dual-caption')
    const tabs=list('[data-phase]'),pairs=list('[data-original]')
    const graph=list('.cd-graph path'),dual=list('.cd-network path'),dots=list('.cd-points g')
    const regions=list('.cd-faces path'),zones=list('.cd-blocks path'),nodes=list('.cd-letters g')
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
    let time=0,frame=0,last=0,playing=false,selected='AE',lastCaption=''
    function updatePlay(){
      const text=playing?'Pause':time===4?'Rejouer':time===0?'Lire':'Reprendre'
      if(play.dataset.label===text)return
      play.dataset.label=text
      play.innerHTML=(playing?pauseIcon:icon(time===4?'rotate-ccw':'play',16))+text
    }
    function describe(stage){
      if(lastCaption===stage+selected)return
      lastCaption=stage+selected
      const [a,b]=edges[selected]
      const descriptions=[
        ['Pars du dessin de gauche','Les cercles représentent les six départements et le sommet extérieur EX. Les f1 à f10 désignent les dix régions délimitées par les traits, y compris la région extérieure.'],
        ['Place un point dans chaque face','Chaque face devient un sommet bleu. Le point f10 peut passer du coin supérieur droit au coin inférieur gauche en restant à l’extérieur du dessin. EX, lui, est un sommet du graphe initial.'],
        [`${pair(selected)} sépare f${a} et f${b}`,`Les deux faces colorées partagent l’arête orange ${pair(selected)}. Relie leurs points f${a} et f${b} en traversant cette arête une seule fois.`],
        ['Répète la règle pour chaque arête','Chaque trait bleu traverse exactement un trait du graphe initial. Les 9 arêtes entre départements et les 6 reliées à EX donnent 15 arêtes dans le dual.'],
        ['Retire le graphe initial et aligne les points','Déplace les points sans changer leurs liaisons. Les sommets A à F donnent les six zones du dessin de droite. EX correspond à la zone extérieure du dual.']
      ]
      const [title,body]=descriptions[stage]
      caption.innerHTML=`<strong>${title}</strong><p>${body}</p>`
      tabs.forEach((b,i)=>set(b,'aria-pressed',String(i===stage)))
      pairs.forEach(b=>set(b,'aria-pressed',String(stage===2&&b.dataset.original===selected)))
      slider.setAttribute('aria-valuetext',`Étape ${stage+1} sur 5, ${labels[stage]}`)
    }
    function render(){
      const phase=time<.32?0:time<1.23?1:time<2.32?2:time<3.22?3:4
      const marker=ease((time-.32)/.44)
      const move=ease((time-.38)/.58)
      const fading=ease((time-3.23)/.25)
      const align=ease((time-3.46)/.51)
      const highlight=ease((time-1.22)/.17)*(1-ease((time-2.32)/.32))
      const [a,b]=edges[selected]
      const {p,paths}=geometry(align)
      const rest=keys.filter(k=>k!==selected)
      const visibility=k=>k===selected?ease((time-1.47)/.43):ease((time-2.33-rest.indexOf(k)*.043)/.095)
      regions.forEach((el,i)=>{
        const example=i+1===a||i+1===b
        el.style.fill=example&&time>1.21?(i+1===a?'#7db8ff':'#76e0bc'):i===9?'#b8deff':i%2?'#c3d9fa':'#d7e9ff'
        opacity(el,example&&time>1.21 ? .56*highlight:(i===9 ? .57:.44)*marker*(1-ease((time-1.02)/.23)))
      })
      keys.forEach((k,i)=>{
        const chosen=k===selected
        graph[i].classList.toggle('crossed',chosen&&highlight>.05)
        opacity(graph[i],(1-fading)*(chosen?1:1-.51*highlight)*(1-.55*ease((time-2.3)/.65)))
        const amount=visibility(k)
        set(dual[i],'d','M'+paths[k].join('L'))
        dual[i].style.strokeDasharray=amount>=1?'none':amount+' 2'
        opacity(dual[i],amount>0?1:0)
        dual[i].classList.toggle('drawing',chosen&&highlight>.05)
      })
      zones.forEach((zone,i)=>{
        const ids=blocks[letters[i]][0]
        const d=ids.map((n,j)=>{
          const next=ids[(j+1)%ids.length]
          const key=keys.find(k=>edges[k].includes(n)&&edges[k].includes(next))
          return p[n].join(',')+'L'+paths[key][1].join(',')
        })
        set(zone,'d','M'+d.join('L')+'Z')
        opacity(zone,.88*ease((time-3.47)/.41))
      })
      nodes.forEach((node,i)=>{
        const k=letters[i]
        place(node,k==='X'?vertices.X:lerp(vertices[k],blocks[k][1],align))
        opacity(node,k==='X'?1-fading:1)
        opacity(node.firstElementChild,1-fading)
        node.lastElementChild.style.fontSize=(k==='X'?20:24+7*align)+'px'
      })
      dots.forEach((node,i)=>{
        const n=i+1,hot=n===a||n===b
        let pos=p[n]
        if(move<1&&n===10)pos=chain([[598,50],[635,133],[635,262],[601,353],[505,395],[400,390],[292,365],start[10]],move)
        if(move<1&&n===9)pos=chain([[569,193],[567,263],start[9]],move)
        place(node,pos)
        const r=n===10?24:19
        set(node.firstElementChild,'r',marker*(r-(r-7)*align))
        node.classList.toggle('chosen',hot&&highlight>.05)
        opacity(node.firstElementChild,marker)
        opacity(node,!hot?1-highlight*.55:1)
        const text=node.lastElementChild
        set(text,'y',(n>8?25:-24)*align)
        text.style.fill=marker>.45&&align<.52?'white':marker>.45?'#1949be':'#243b60'
        text.style.stroke=marker>.45&&align<.52?'none':'#fff'
      })
      slider.value=Math.round(time*100)
      describe(phase);updatePlay()
    }
    function stop(){cancelAnimationFrame(frame);playing=false;updatePlay()}
    function seek(target){
      stop()
      const from=time,startTime=performance.now(),duration=reduce?0:Math.min(1800,Math.abs(target-from)*650)
      function step(now){
        if(!root.isConnected||root.closest('[hidden]'))return
        const part=duration?clamp((now-startTime)/duration):1
        time=part===1?target:from+(target-from)*part
        render()
        if(part<1)frame=requestAnimationFrame(step)
      }
      step(startTime)
    }
    function tick(now){
      if(!root.isConnected||root.closest('[hidden]')){stop();return}
      time=Math.min(4,time+Math.min(100,Math.max(0,now-last))/5250)
      last=now
      if(time===4)playing=false
      render()
      if(playing)frame=requestAnimationFrame(tick)
    }
    play.onclick=()=>{
      if(playing){stop();return}
      cancelAnimationFrame(frame)
      if(time===4)time=0
      playing=true;last=performance.now();render();frame=requestAnimationFrame(tick)
    }
    find('.dual-reset').onclick=()=>{stop();selected='AE';time=0;render()}
    slider.oninput=()=>{stop();time=Number(slider.value)/100;render()}
    tabs.forEach((tab,i)=>tab.onclick=()=>seek(i))
    pairs.forEach(btn=>btn.onclick=()=>{
      stop();selected=btn.dataset.original;time=reduce?2:1.41;render();seek(2)
      if(find('.dual-scene').getBoundingClientRect().top<0)find('.dual-scene').scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'})
    })
    render()
  }
  return {markup,init}
})()
