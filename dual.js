// SY17 A2025, exercice 3d. Les polygones partagent les mêmes sommets.
// Les quatre coudes du contour sont des points de construction, pas de nouveaux sommets f.
const dual53 = (() => {
  const regions = {
    A: [[3,'nw',1,5,4], '#b6d6ff'],
    B: [[1,2,7,6,5], '#d6c6ff'],
    C: [[3,4,10,'sw'], '#b2ebde'],
    D: [[2,'ne',8,7], '#ffdaa5'],
    E: [[4,5,6,9,10], '#ffc4d8'],
    F: [[6,7,8,'se',9], '#ade4fa']
  }
  const contacts = {AB:[1,5], AC:[3,4], AE:[4,5], BD:[2,7], BE:[5,6],
                    BF:[6,7], CE:[4,10], DF:[7,8], EF:[6,9]}
  const steps = [
    ['Dual','Repère les six départements','Regarde le dessin du milieu sur la capture. Chaque zone A à F correspond déjà à un département. Les points f1 à f10 marquent les sommets du dual.'],
    ['Contacts','Suis la frontière entre A et E','Le segment orange de f4 à f5 sépare A et E. Ils partagent un côté, donc ils sont voisins. Ce segment doit garder une longueur positive jusqu’à la fin.'],
    ['Contour','Redresse le contour extérieur','Plie chacun des quatre bords obliques pour former un angle droit. Les triangles deviennent des rectangles sans déplacer les frontières intérieures.'],
    ['Plan','Décale les cloisons sans les aligner','Sur la ligne centrale, les contacts restent dans le même ordre de gauche à droite. Les décalages entre les cloisons préservent les petits côtés A–E et B–F.']
  ]
  const clamp = x => Math.max(0,Math.min(1,x))
  const ease = x => { const t=clamp(x); return t*t*(3-2*t) }
  const mix = (a,b,t) => a+(b-a)*t
  function geometry(value){
    const bend=ease((value-1.22)/.69)
    const slide=ease((value-2.15)/.70)
    const [l,c,a,e,b,r]=[48,161,260,333,430,552].map((x,i)=>mix(x,[60,170,215,332,377,540][i],slide))
    const y=170,top=36,bottom=304
    const points={1:[a,top],2:[b,top],3:[l,y],4:[c,y],5:[a,y],
                  6:[e,y],7:[b,y],8:[r,y],9:[e,bottom],10:[c,bottom]}
    for(const [key,i,j] of [['nw',3,1],['ne',8,2],['sw',3,10],['se',8,9]]){
      const [x0,y0]=points[i], [x1,y1]=points[j]
      points[key]=[mix((x0+x1)/2,x0,bend),mix((y0+y1)/2,y1,bend)]
    }
    return points
  }
  function centroid(poly){
    let area=0,cx=0,cy=0
    poly.forEach(([x,y],i)=>{
      const [u,v]=poly[(i+1)%poly.length],w=x*v-y*u
      area+=w;cx+=(x+u)*w;cy+=(y+v)*w
    })
    return [cx/(3*area),cy/(3*area)]
  }
  const path=(p,ids)=>'M'+ids.map(i=>p[i].join(',')).join('L')
  const letters=Object.keys(regions)
  function markup(){
    return `<section class="dual-demo" aria-label="Transformation interactive du graphe dual">
      <div class="dual-title"><span class="over">Animation pas à pas</span>
      <h3>Du graphe dual au plan de masse</h3></div>
      <div class="dual-steps" aria-label="Étapes de la transformation">${steps.map(([name],i)=>`<button type="button" data-step="${i}"><span>${i+1}</span>${name}</button>`).join('')}</div>
      <div class="dual-scene">
        <svg viewBox="0 0 600 340" role="group" aria-label="Six départements. Sélectionne une zone pour suivre ses voisins.">
          ${letters.map(id=>`<g data-room="${id}" role="button" tabindex="0" aria-label="Département ${id}" aria-pressed="false">
            <path fill="${regions[id][1]}"/><text>${id}</text></g>`).join('')}
          <g class="dual-lines"><path class="dual-shell"/>
            ${Object.keys(contacts).map(id=>`<path data-edge="${id}"/>`).join('')}
          </g>
          <g class="dual-marks">${Array.from({length:10},(_,i)=>`<g><circle r="6"/><text>f${i+1}</text></g>`).join('')}</g>
        </svg>
        <div class="dual-controls">
          <button type="button" class="btn primary dual-play"></button>
          <input type="range" min="0" max="300" step="1" value="0" aria-label="Avancement de la transformation">
          <button type="button" class="plain dual-reset" title="Revenir au début" aria-label="Revenir au début">${icon('rotate-ccw',18)}</button>
        </div>
      </div>
      <div class="dual-caption" aria-live="polite"></div>
      <div class="dual-inspect">
        <div><strong>Les 9 contacts</strong><button class="link dual-all" type="button">Tout afficher</button></div>
        <div class="dual-pairs">${Object.keys(contacts).map(id=>`<button type="button" data-pair="${id}" aria-label="Frontière ${id[0]} et ${id[1]}">${id[0]}–${id[1]}</button>`).join('')}</div>
        <div class="dual-tip" aria-live="polite"></div>
      </div>
      <small>Schéma pédagogique d’après le corrigé A2025. Les proportions sont indicatives.</small>
    </section>`
  }
  function init(root){
    const find=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
    const play=find('.dual-play'),slider=find('input'),caption=find('.dual-caption')
    const rooms=all('[data-room]'),edges=all('[data-edge]'),marks=find('.dual-marks')
    const tabs=all('[data-step]'),pairs=all('[data-pair]'),shell=find('.dual-shell')
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
    let time=0,frame=0,last=0,playing=false,focus='',prevStage=-1,previousKey=''
    const pauseGlyph='<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="2" width="4" height="12" rx="1"/><rect x="9" y="2" width="4" height="12" rx="1"/></svg>'
    function playLabel(){
      const name=playing?'Pause':time>=3?'Rejouer':time===0?'Lire':'Reprendre'
      if(play.dataset.label===name)return
      play.dataset.label=name
      play.innerHTML=(playing?pauseGlyph:icon(time>=3?'rotate-ccw':'play',16))+name
    }
    function highlight(stage){
      const key=stage+'-'+focus
      if(previousKey===key)return
      previousKey=key
      const automatic=!focus&&stage===1
      const selected=automatic?'AE':focus
      const active=Object.keys(contacts).filter(pair=>selected&&pair.includes(selected))
      const involves=id=>active.some(pair=>pair.includes(id))
      for(const room of rooms){
        const id=room.dataset.room
        room.setAttribute('aria-pressed',String(focus===id))
        room.style.opacity=!selected||selected.includes(id)?1:involves(id) ? .72 : .34
      }
      for(const edge of edges)edge.classList.toggle('hot',active.includes(edge.dataset.edge))
      for(const b of pairs){
        b.classList.toggle('hot',active.includes(b.dataset.pair))
        b.setAttribute('aria-pressed',String(b.dataset.pair===focus))
      }
      const tip=find('.dual-tip')
      find('.dual-all').hidden=!focus
      if(focus.length===1){
        const neighbors=active.map(pair=>pair.replace(focus,''))
        tip.textContent=`${focus} partage ${neighbors.length} côtés avec les départements ${neighbors.join(', ')}. Suis les segments orange.`
      }else if(focus){
        const [i,j]=contacts[focus]
        tip.textContent=`Entre ${focus[0]} et ${focus[1]}, la frontière relie f${i} à f${j}. Elle reste visible en orange pendant toute la transformation.`
      }else tip.textContent='Touche un département pour voir ses voisins, ou choisis une paire pour suivre sa frontière.'
      if(stage!==prevStage){
        tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===stage)))
        caption.innerHTML=`<strong>${steps[stage][1]}</strong><p>${steps[stage][2]}</p>`
        prevStage=stage
      }
      if(stage===1&&focus&&focus!=='AE'){
        caption.innerHTML='<strong>Repère les côtés communs</strong><p>Chaque segment orange est une frontière partagée. Les deux départements doivent garder ce contact quand on redessine le contour.</p>'
      }else if(stage===1)caption.innerHTML=`<strong>${steps[1][1]}</strong><p>${steps[1][2]}</p>`
    }
    function render(){
      const stage=time<.5?0:time<1.22?1:time<2.15?2:3
      const p=geometry(time)
      for(const room of rooms){
        const id=room.dataset.room,ids=regions[id][0]
        const [cx,cy]=centroid(ids.map(i=>p[i]))
        room.firstElementChild.setAttribute('d',path(p,ids)+'Z')
        room.lastElementChild.setAttribute('transform',`translate(${cx} ${cy})`)
      }
      shell.setAttribute('d',path(p,[3,'nw',1,2,'ne',8,'se',9,10,'sw'])+'Z')
      for(const edge of edges)edge.setAttribute('d',path(p,contacts[edge.dataset.edge]))
      marks.style.opacity=focus?1:1-ease((time-2.76)/.24)
      for(let i=1;i<=10;i++){
        const g=marks.children[i-1]
        g.setAttribute('transform',`translate(${p[i]})`)
        g.lastElementChild.setAttribute('y',i>8?22:-18)
      }
      highlight(stage)
      slider.value=Math.round(time*100)
      slider.setAttribute('aria-valuetext',`Étape ${stage+1} sur 4, ${steps[stage][0]}`)
      playLabel()
    }
    function stop(){
      cancelAnimationFrame(frame);playing=false;playLabel()
    }
    function animate(now){
      if(!root.isConnected||root.closest('[hidden]')){stop();return}
      const dt=Math.max(0,Math.min(now-last,80))
      last=now
      time=Math.min(3,time+dt/4800)
      if(time>=3)playing=false
      render()
      if(playing)frame=requestAnimationFrame(animate)
    }
    play.onclick=()=>{
      if(playing){stop();return}
      cancelAnimationFrame(frame)
      if(time>=3)time=0
      playing=true;last=performance.now();render();frame=requestAnimationFrame(animate)
    }
    slider.oninput=()=>{stop();time=Number(slider.value)/100;render()}
    function seek(target){
      stop()
      const start=time,begin=performance.now()
      const duration=reduce?0:Math.abs(target-start)*710
      function jump(now){
        if(!root.isConnected||root.closest('[hidden]'))return
        const part=duration?clamp((now-begin)/duration):1
        time=mix(start,target,part)
        render()
        if(part<1)frame=requestAnimationFrame(jump)
      }
      jump(begin)
    }
    tabs.forEach((b,i)=>b.onclick=()=>seek(i))
    find('.dual-reset').onclick=()=>{stop();time=0;focus='';render()}
    function select(id){focus=focus===id?'':id;render()}
    find('.dual-all').onclick=()=>select('')
    for(const b of pairs)b.onclick=()=>select(b.dataset.pair)
    for(const room of rooms){
      room.onclick=()=>select(room.dataset.room)
      room.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();select(room.dataset.room)}}
    }
    render()
  }
  return {markup,init}
})()
