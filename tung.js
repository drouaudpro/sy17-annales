window.Tung=(()=>{
 const key='sy17-tung'
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const {min,max,random}=Math
 const stage=document.createElement('canvas')
 stage.className='tung-stage'
 stage.setAttribute('aria-hidden','true')
 let preference=null
 try{preference=localStorage.getItem(key)}catch{}
 const enabled=()=>preference===null?!motion.matches:preference==='on'
 let timer,frame,scene,loading,version=0,home=false,question,illustration
 let bag=[],previous=-1
 function syncButton(){
  const b=document.querySelector('.tung-button')
  if(!b)return
  b.setAttribute('role','switch')
  b.setAttribute('aria-checked',String(enabled()))
  b.title=enabled()?'Tung activé · Cliquer pour désactiver':'Tung désactivé · Cliquer pour activer'
 }
 function toggle(){
  preference=enabled()?'off':'on'
  try{localStorage.setItem(key,preference)}catch{}
  syncButton()
  stop()
  if(enabled())schedule(0,false)
 }
 // Shuffle a full set before reusing a dance, including across site sections.
 function nextDance(count){
  if(!bag.length){
   bag=Array.from({length:count},(_,i)=>i)
   for(let i=bag.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1))
    ;[bag[i],bag[j]]=[bag[j],bag[i]]
   }
   if(bag.at(-1)===previous)bag.reverse()
  }
  previous=bag.pop()
  return previous
 }
 function prepare(){
  if(!loading)loading=import('./tung-3d.js?v=2').then(async module=>{
   const rig=await module.makeTung(stage)
   scene={rig,dances:module.dances}
  }).catch(error=>{
   loading=null
   console.warn('Tung 3D indisponible',error)
  })
  return loading
 }
 // Look for a clear strip above a table or the question panel.
 function ledge(){
  const taken=[]
  const range=document.createRange()
  const walker=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT)
  while(walker.nextNode()){
   if(!walker.currentNode.textContent.trim())continue
   range.selectNodeContents(walker.currentNode)
   taken.push(...range.getClientRects())
  }
  for(const el of document.querySelectorAll('main :is(button,input,textarea,img,svg,.mobileqs a,.scroll),header')){
   taken.push(...el.getClientRects())
  }
  for(const selector of ['.context[open] .scroll','.work > .panel','.workspace']){
   const el=document.querySelector(selector)
   if(!el)continue
   const r=el.getBoundingClientRect()
   if(r.top<42||r.top>innerHeight)continue
   for(const width of [122,96,76]){
    const height=width*84/146, left=r.right-width-6, top=r.top-height
    if(!taken.some(b=>b.right>left&&b.left<left+width&&b.bottom>top&&b.top<r.top-1))
     return {left,top,height}
   }
  }
 }

 function spot(peek){
  if(peek){
   const edge=ledge()
   if(edge)return {...edge,width:edge.height*146/84}
   const height=min(83,innerWidth*.19)
   return {left:innerWidth-height*1.74,top:innerHeight-height,width:height*1.74,height}
  }
  const main=document.querySelector('main').getBoundingClientRect()
  const wide=main.left>=148
  if(home&&!wide&&innerWidth>760){
   const img=document.querySelector('.year:last-child img')
   const r=img?.getBoundingClientRect()
   if(r&&r.top>0&&r.bottom<innerHeight&&r.height>93){
    const height=min(188,r.height*1.18),width=height*1.13
    return {left:min(innerWidth-width,r.left+(r.width-width)/2),top:r.top+(r.height-height)/2,width,height,img}
   }
  }
  const h=min(wide?245:innerWidth<600?155:198,innerHeight*.44)
  // Score the actual text lines instead of treating a whole card as occupied.
  const occupied=[]
  const track=(r,weight)=>{
   if(r.width&&r.bottom>0&&r.top<innerHeight)occupied.push({r,weight})
  }
  const range=document.createRange()
  const walker=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT)
  while(walker.nextNode()){
   if(!walker.currentNode.textContent.trim())continue
   range.selectNodeContents(walker.currentNode)
   for(const r of range.getClientRects())track(r,1)
  }
  for(const el of document.querySelectorAll('main :is(button,input,textarea,canvas,svg,.scroll,.meter,.number,.mobileqs a,img)')){
   track(el.getBoundingClientRect(),2)
  }
  let best,score=Infinity
  const limit=max(0,document.querySelector('header').getBoundingClientRect().bottom)
  for(const height of [h,h*.81,h*.65,h*.54]){
   const width=height*1.13
   const candidates=[innerWidth-width+width*.065,-width*.02,main.right-width,main.left]
   const action=document.querySelector('.intro .primary')?.getBoundingClientRect()
   if(action&&action.left>width*2)candidates.push(action.left-width-8)
   for(const left of candidates){
    for(let top=innerHeight-height-2;top>=limit-4;top-=12){
     let overlap=0
     for(const {r,weight} of occupied){
      const x=max(0,min(left+width*.81,r.right)-max(left+width*.035,r.left))
      const y=max(0,min(top+height*.99,r.bottom)-max(top+height*.08,r.top))
      overlap+=x*y*weight
      if(overlap>=score)break
     }
     if(overlap<score){score=overlap;best={left,top,width,height}}
     if(score===0)return best
    }
   }
  }
  return best||{top:0,left:0,width:h,height:h}
 }
 function stop(){
  version++
  clearTimeout(timer)
  cancelAnimationFrame(frame)
  stage.remove()
  illustration?.classList.remove('tung-away')
  illustration=null
 }
 const busy=()=>document.hidden||!enabled()||document.querySelector('dialog[open]')||
  document.activeElement?.matches('textarea,input,[contenteditable]')
 function schedule(delay,peek){
  clearTimeout(timer)
  if(!enabled()||document.hidden)return
  prepare()
  timer=setTimeout(()=>appear(peek,version),delay)
 }
 function later(){
  if(home&&enabled()&&!document.hidden)schedule(44000+random()*40000,false)
 }
 async function appear(peek,token){
  await prepare()
  if(token!==version||!scene)return
  if(busy()){later();return}
  const {rig,dances}=scene
  const index=peek?-1:nextDance(dances.length)
  const duration=peek?2.9:.85+8*dances[index][2]
  const {left,top,width,height,img}=spot(peek)
  rig.resize(width,height,peek)
  Object.assign(stage.style,{left:left+'px',top:top+'px',height:height+'px',width:width+'px'})
  stage.dataset.dance=peek?'Coucou':dances[index][0]
  document.body.append(stage)
  illustration=img
  img?.classList.add('tung-away')
  let start
  function tick(now){
   if(token!==version)return
   start??=now
   const elapsed=(now-start)/1000
   if(elapsed>=duration||busy()){stop();later();return}
   rig.draw(elapsed,index,peek)
   frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
 }
 function visit(id,onHome){
  stop()
  const first=question===undefined&&!home&&!scene
  home=onHome
  question=id
  schedule(first?860:320,!!id&&random()<.63)
 }
 function refresh(){
  stop()
  syncButton()
  if(enabled()&&!document.hidden)schedule(550,!!question)
 }
 window.addEventListener('storage',e=>{
  if(e.key===key||e.key===null){preference=e.newValue;refresh()}
 })
 document.addEventListener('visibilitychange',refresh)
 motion.addEventListener('change',()=>{if(preference===null)refresh()})
 window.addEventListener('pagehide',stop)
 window.addEventListener('pageshow',e=>{if(e.persisted)refresh()})
 for(const event of ['scroll','resize','pointerdown','focusin']){
  window.addEventListener(event,()=>{
   if(!stage.isConnected)return
   stop()
   later()
  },{passive:true})
 }
 return {visit,toggle,syncButton}
})()
