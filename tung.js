// Tung is decorative. Only draw while he's on screen.
window.Tung=(()=>{
 const trunk=new Image()
 trunk.src='assets/tung.webp'
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const stage=document.createElement('canvas'), ctx=stage.getContext('2d')
 stage.className='tung-stage'
 stage.setAttribute('aria-hidden','true')
 const {sin,cos,PI,max,min,random}=Math
 const clamp=t=>max(0,min(1,t))
 const ease=t=>1-(1-clamp(t))**3
 const sides=[-1,1]
 const wood=['#682606','#c96521','#ffbd5b','#9c420e','#4c1908']
 function grain(x,y,u,v){
  const g=ctx.createLinearGradient(x,y,u,v)
  wood.forEach((c,i)=>g.addColorStop(i/4,c))
  return g
 }
 function oval(x,y,w,h,fill){
  ctx.fillStyle=fill
  ctx.beginPath()
  ctx.ellipse(x,y,w,h,0,0,2*PI)
  ctx.fill()
 }
 function limb(x,y,u,v,r){
  const a=Math.atan2(v-y,u-x),dx=r*sin(a),dy=-r*cos(a)
  ctx.lineWidth=r*2
  ctx.strokeStyle=grain(x+dx,y+dy,x-dx,y-dy)
  ctx.beginPath()
  ctx.moveTo(x,y)
  ctx.lineTo(u,v)
  ctx.stroke()
 }
 function hand(x,y,turn,side,point=false){
  ctx.save()
  ctx.translate(x,y)
  ctx.rotate(turn)
  ctx.scale(side,1)
  for(let i=-1;i<=1;i++)limb(i*2,0,i*(point?2:4),point&&i!==0?-5:i===0?-12:-9,1.8)
  limb(-2,1,-7,-4,1.9)
  oval(0,0,5.4,6,grain(-6,0,6,0))
  ctx.restore()
 }
 function foot(x,y,side,kick){
  ctx.save()
  ctx.translate(x,y)
  ctx.scale(side,1)
  ctx.rotate(-kick*.52)
  oval(4,4,11,5,grain(0,-2,0,10))
  for(let i=0;i<4;i++)oval(10+i*2,6-i*.8,3,3-i*.28,grain(0,2,0,9))
  ctx.restore()
 }
 function glint(x,y,r){
  ctx.save()
  ctx.translate(x,y)
  ctx.rotate(.2)
  ctx.fillStyle='#ffae13'
  ctx.strokeStyle='#fff9dc'
  ctx.lineWidth=1.5
  ctx.beginPath()
  ctx.moveTo(0,-r)
  for(let i=0;i<4;i++){
   ctx.quadraticCurveTo(r*.12,-r*.12,r,0)
   ctx.rotate(PI/2)
  }
  ctx.stroke()
  ctx.fill()
  ctx.restore()
 }
 function dance(t,duration,variant){
  // Eight beats, a change of steps halfway through and a hop offstage.
  const beat=(t-.32)*PI/.41, sway=sin(beat), bounce=cos(beat*2)
  const mix=ease((t-1.85)/.46), disco=variant?mix:1-mix
  const enter=ease(t/.45),exit=clamp(1-(duration-t)/.52)
  const jump=max(0,bounce)*12*(1-disco)+18*sin(exit*PI)
  const hip=90+9*sway, base=137+4*bounce-jump
  ctx.save()
  ctx.translate(0,205*(1-enter+exit**3))
  oval(90,197,47-jump*.55,6,'#29335026')
  // Each leg bends towards the outside while the supporting foot stays planted.
  for(const s of sides){
   const kick=max(0,-s*sway)**2
   const x=hip+s*9,y=base-3
   const u=90+s*(19+kick*14),v=188-20*kick-jump
   const length=Math.hypot(u-x,v-y)
   const bend=s*Math.sqrt(max(0,28**2-length**2/4))/length
   const k=(x+u)/2+bend*(v-y), h=(y+v)/2-bend*(u-x)
   limb(x,y,k,h,4.7)
   limb(k,h,u,v,3.8)
   foot(u,v,s,kick)
  }
  ctx.translate(hip,base)
  ctx.rotate(.16*sin(beat-.6)+.25*(enter-1)+exit*.4)
  ctx.drawImage(trunk,-23,-106,44,107)
  for(const s of sides){
   const up=(1+s*sway)/2
   const a=disco*(.77-1.75*up)+(1-disco)*(.52+.46*bounce)
   const b=disco*(1.45-2.63*up)+(1-disco)*(-1.26+.54*sway*s)
   const x=s*15,y=-40,u=x+s*23*cos(a),v=y+23*sin(a)
   const wx=u+s*22*cos(b),wy=v+22*sin(b)
   limb(x,y,u,v,3.6)
   limb(u,v,wx,wy,3.1)
   hand(wx,wy,s*(PI/2+b),s,disco>.5)
  }
  ctx.restore()
  if(enter===1&&!exit)for(const s of sides)glint(90+s*58,35+9*s,3+8*max(0,s*sway))
 }
 function peek(t,duration,variant){
  // Pause with just the eyes visible, then pop up for a wave.
  const rise=40*ease(t/.36)+36*ease((t-.72)/.37)-92*clamp(1-(duration-t)/.4)**2
  const wave=sin(t*16), lean=sin(t*4)
  ctx.save()
  ctx.translate(73,86-rise)
  if(variant)ctx.scale(-1,1)
  ctx.rotate(.09*lean-.08)
  ctx.drawImage(trunk,-29,0,58,139)
  ctx.restore()
  const s=variant?-1:1, x=73+42*s
  const y=114-55*ease((t-.79)/.42)+55*clamp(1-(duration-t)/.55)**2
  limb(x-19*s,94,x,y+18,4)
  limb(x,y+18,x+7*wave,y,3.7)
  hand(x+7*wave,y,.62*wave,s)
  if(y<70)glint(73-48*s,35,8+3*lean)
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
 function spot(isPeek){
  const gap=document.querySelector('main').getBoundingClientRect().left
  if(isPeek){
   const edge=ledge()
   if(edge)return edge
   const height=min(66,innerWidth*.15)
   return {left:innerWidth-height*146/84,top:innerHeight-height,height}
  }
  if(gap<115){
   // Borrow the illustration area on small screens without moving the card.
   const img=document.querySelector('.year:last-child img')
   if(img){
    const r=img.getBoundingClientRect(), narrow=innerWidth<=760
    const height=min(155,r.height*(narrow?1.17:1))
    if(r.top>0&&r.bottom<=innerHeight&&height>48)
     return {left:r.left+(r.width-height*180/210)/2,top:r.top+(r.height-height)/2,height,img}
   }
  }
  const height=min(181,max(108,gap*1.12),innerHeight*.42)
  const left=gap>=115&&variant?3:innerWidth-height*180/210-3
  return {left,top:innerHeight-height-7,height}
 }
 let timer,frame,borrowed,home=false,question,last=-Infinity,variant=false
 function stop(){
  cancelAnimationFrame(frame)
  stage.remove()
  borrowed?.classList.remove('tung-away')
  borrowed=null
 }
 function schedule(delay){
  clearTimeout(timer)
  if(!motion.matches&&!document.hidden)timer=setTimeout(play,delay)
 }
 function play(){
  if(document.hidden||document.querySelector('dialog[open]')||document.activeElement.matches('textarea,input,[contenteditable]'))return
  stop()
  if(home)schedule(50000+random()*45000)
  else clearTimeout(timer)
  if(!trunk.naturalWidth||!ctx)return
  const isPeek=!!question, duration=isPeek?2.85:4.22
  const {left,top,height,img}=spot(isPeek)
  const render=isPeek?peek:dance
  const w=isPeek?146:180,h=isPeek?84:210
  stage.width=w*2
  stage.height=h*2
  Object.assign(stage.style,{left:left+'px',top:top+'px',height:height+'px',width:height*w/h+'px'})
  ctx.scale(2,2)
  ctx.lineCap='round'
  borrowed=img
  borrowed?.classList.add('tung-away')
  document.body.append(stage)
  variant=!variant
  last=performance.now()
  function tick(now){
   const t=max(0,(now-last)/1000)
   if(t>=duration||document.hidden){stop();return}
   ctx.clearRect(0,0,w,h)
   render(t,duration,variant)
   frame=requestAnimationFrame(tick)
  }
  tick(last)
 }
 function visit(id,onHome){
  stop()
  clearTimeout(timer)
  const changed=id&&id!==question
  question=id
  home=onHome
  const elapsed=performance.now()-last
  if(home)schedule(elapsed>20000?1800:45000+random()*35000)
  else if(changed&&elapsed>15000&&random()<.28)schedule(650+random()*550)
 }
 function pause(){
  stop()
  clearTimeout(timer)
  if(home)schedule(45000+random()*35000)
 }
 document.addEventListener('visibilitychange',pause)
 motion.addEventListener('change',pause)
 for(const event of ['scroll','resize','pointerdown','focusin','pagehide']){
  window.addEventListener(event,stop,{passive:true})
 }
 return {visit,play}
})()
