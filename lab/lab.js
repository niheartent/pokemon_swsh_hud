const $ = id => document.getElementById(id)
const hud=$('hud'), frame=$('frame'), list=$('list'), pad=$('pad'), query=$('query')
const names=['林夏','叶舟','星野悠','来自旷野地带的研究助手','柳青','云岚','宁安','白露','沈川','陆遥','夏鸣','星野凛']
const data=Array.from({length:36},(_,i)=>({id:i,name:names[i%12]+(i>=12?' · '+(1+Math.floor(i/12)):''),color:['#ffc050','#fd896b','#ab9bff','#53dbca'][i%4]}))
let items=data, selected=data[0], mode=0, ratio=0, detail=false, wide=false, full=false
let row,gap,font,icon,step,vertical,compact,canvas,metrics
const presets=[[1280,720],[844,390],[390,844],[320,568],[640,640],[480,720]]
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v))
const ceil=Math.ceil
function badge(d){
  const rays=[4,10,16,22].map(k=>'<path d="M'+k+' 28h15" stroke="#fff" stroke-width="1.6"/>').join('')
  return `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="${d.color}"/>
  <circle cx="${d.id%2?17:31}" cy="15" r="6" fill="#fff8dd"/>
  <path d="M4 32 17 13 25 25 31 18 44 34Q25 55 4 32" fill="#152434"/>
  <path d="M12 21 17 13 22 21 17 19Z" fill="white"/>${rays}</svg>`
}
function surface(el,w,h){
  const d=window.devicePixelRatio||1
  el.style.width=w+'px';el.style.height=h+'px'
  el.width=Math.round(w*d);el.height=Math.round(h*d)
  const ctx=el.getContext('2d')
  ctx.scale(d,d)
  return ctx
}
function background(w,h,mixed){
  $('planes').hidden=mixed
  $('back').hidden=!mixed
  const ctx=mixed?surface($('back'),w,h):null
  const slant=Math.tan(25*Math.PI/180)
  for(const [i,color] of ['#47bcaa','#76dac9'].entries()){
    const x=w*(vertical||detail ? .28 : .55)-i*.14*Math.min(w,h)
    const dx=Math.min(h*slant/2,w*.42)
    const pts=[[0,0],[x+dx,0],[x-dx,h],[0,h]]
    if(ctx){
      ctx.beginPath();pts.forEach(([x,y])=>ctx.lineTo(x,y))
      ctx.fillStyle=color;ctx.fill()
    }else $('planes').children[i].style.clipPath='polygon('+pts.map(p=>p.join('px ')+'px').join(',')+')'
  }
  if(ctx){
    const r=.22*w
    ctx.save();ctx.translate(w*.81,h*1.18-r)
    ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.strokeStyle='#ffffff80';ctx.lineWidth=font;ctx.stroke();ctx.clip()
    ctx.rotate(.4363);ctx.fillStyle='#ffffff55'
    for(let x=-2*r;x<2*r;x+=18)ctx.fillRect(x,-2*r,4,4*r)
    ctx.restore()
  }
}
function paint(){
  if(!canvas)return
  const ctx=canvas.ctx, offset=list.scrollTop, w=list.clientWidth, h=list.clientHeight
  ctx.clearRect(0,0,w,h)
  for(let i=Math.floor(offset/step);i<items.length && i*step<offset+h;i++){
    const d=items[i], y=i*step-offset, active=d===selected
    ctx.fillStyle=active?'black':'white'
    ctx.beginPath();ctx.roundRect(20,y,w-20,row,row/2);ctx.fill()
    const cy=y+row/2
    if(active){ctx.beginPath();ctx.moveTo(2,cy-15);ctx.lineTo(26,cy);ctx.lineTo(2,cy+15);ctx.fill()}
    ctx.save();ctx.translate(32,cy-icon/2);ctx.scale(icon/48,icon/48)
    ctx.fillStyle=d.color;ctx.beginPath();ctx.arc(24,24,23,0,7);ctx.fill()
    ctx.fillStyle='#fff8dd';ctx.beginPath();ctx.arc(d.id%2?17:31,15,6,0,7);ctx.fill()
    ctx.fillStyle='#152434';ctx.fill(new Path2D('M4 32 17 13 25 25 31 18 44 34Q25 55 4 32'))
    ctx.fillStyle='white';ctx.fill(new Path2D('M12 21 17 13 22 21 17 19Z'));ctx.fillRect(4,27,33,1.6)
    ctx.restore()
    ctx.fillStyle=active?'white':'black';ctx.textBaseline='middle'
    ctx.font='600 '+font+'px '+getComputedStyle(hud).fontFamily
    const space=w-54-icon-(showState()?Math.max(14,font*.71)*3+10:0)
    let label=d.name
    if(ctx.measureText(label).width>space){
      while(label && ctx.measureText(label+'…').width>space)label=label.slice(0,-1)
      label+='…'
    }
    ctx.fillText(label,42+icon,cy)
    if(showState()){
      ctx.font='600 '+Math.max(14,font*.71)+'px '+getComputedStyle(hud).fontFamily
      ctx.fillText('同行中',w-12-Math.max(14,font*.71)*3,cy)
    }
  }
}
function showState(){return list.clientWidth>icon+54+font*7}
function describe(){
  $('art').innerHTML=selected?badge(selected):''
  $('code').textContent=selected?'NO. '+String(selected.id+1).padStart(2,'0')+'　同行中':''
  $('name').textContent=selected?.name||'暂无匹配'
  $('bio').textContent=selected?['山径向导 · 擅长辨认足迹','海岸领航员 · 记录潮汐','观测员 · 收集气象数据'][selected.id%3]:''
  $('count').textContent=items.length
  $('open').hidden=detail||!selected
  $('status').textContent=detail?'资料 · '+selected.name:selected?'已选 '+selected.name+'　/　'+items.length+' 位':'无匹配结果'
  list.setAttribute('aria-label','成员列表，'+$('status').textContent)
}
function choose(i,reveal=true){
  if(!items[i])return
  selected=items[i]
  if(reveal){
    if(i*step<list.scrollTop)list.scrollTop=i*step
    else if(i*step+row>list.scrollTop+list.clientHeight)list.scrollTop=i*step+row-list.clientHeight
  }
  for(const button of pad.querySelectorAll('button')){
    const yes=Number(button.dataset.i)===i
    button.classList.toggle('selected',yes);button.setAttribute('aria-pressed',yes)
  }
  describe();paint()
}
let anchor=0
function layout(){
  const w=frame.clientWidth,h=frame.clientHeight
  const index=items.indexOf(selected)
  const visible=!detail && step && index>=0 && index*step>=list.scrollTop &&
    index*step+row<=list.scrollTop+list.clientHeight
  if(!detail && step)anchor=list.scrollTop/step
  const z=$('ui').value/100,t=$('text').value/100,s=clamp(Math.min(w/1920,h/1080),.5,1)*z
  font=Math.max(16,ceil(42*s*t))
  const line=ceil(1.4*font), p=Math.max(12,ceil(24*s))
  gap=Math.max(8,ceil(16*s))
  icon=ceil(64*s*$('icon').value/100)
  row=Math.max(44,ceil(70*s),line+2*ceil(gap/2),icon+6)
  step=row+gap
  const foot=Math.max(44,ceil(46*s),line+8)
  const room=h-foot-(full?48:p)-p
  const fits=w>=2*p+gap+22*font && room>=4*row+3*gap
  wide=mode===1 || (!mode && fits && w/h>=(wide?1.1:1.2))
  compact=(wide&&!fits)||room<row*3+gap*2+8
  vertical=!wide
  hud.className=[vertical?'vertical':'',compact?'compact':'',detail?'detail':'',w<(wide&&!compact?19:10)*font+2*p?'tight':''].join(' ')
  hud.style.fontSize=font+'px'
  for(const [key,n] of Object.entries({row,foot,p,g:gap,icon,art:vertical?row*1.15:h*.43,summary:Math.min(row*2,room-2*row-gap*2-8)}))
    hud.style.setProperty('--'+key,n+'px')
  const engine=$('engine').selectedIndex
  background(w,h,engine!==0)
  $('note').textContent=['CSS 色面与纹理，原生列表按钮。','画布绘制可见行，原生滚动与输入。','画布绘制斜面与纹理，原生列表按钮。'][engine]
  $('readout').textContent=w+' × '+h+'　'+(compact?'分步':wide?'横向':'竖向')+'　文字 '+font+'　行高 '+row
  metrics={w,h,font,row,step,wide,compact,foot}
  describe()
  if(detail)return
  pad.replaceChildren();canvas=null
  pad.style.height=Math.max(0,items.length*step-gap)+'px'
  if(!items.length){pad.textContent='没有匹配的成员';return}
  if(engine===1){
    canvas=document.createElement('canvas')
    canvas.style.cssText='position:sticky;top:0;display:block'
    pad.append(canvas)
    canvas.ctx=surface(canvas,list.clientWidth,list.clientHeight)
  }else{
    const state=showState()
    items.forEach((d,i)=>{
      const btn=document.createElement('button')
      btn.tabIndex=-1;btn.dataset.i=i;btn.className='entry'
      btn.style.top=i*step+'px';btn.style.height=row+'px'
      btn.innerHTML=badge(d)+'<span>'+d.name+'</span>'+(state?'<small>同行中</small>':'')
      btn.title=d.name;pad.append(btn)
    })
  }
  list.scrollTop=anchor*step
  choose(items.indexOf(selected),visible)
}
list.onscroll=paint
// Touch browsers can retarget taps in narrow gaps to a nearby button.
let touchY=null
list.onpointerdown=e=>{touchY=e.pointerType==='touch'?
  e.clientY-list.getBoundingClientRect().top+list.scrollTop:null}
list.onclick=e=>{
  if(touchY!==null && e.detail){
    const y=touchY
    touchY=null
    if(y%step<row && e.clientX-list.getBoundingClientRect().left>=20)choose(Math.floor(y/step))
    list.focus({preventScroll:true})
    return
  }
  const y=e.clientY-list.getBoundingClientRect().top+list.scrollTop
  const btn=e.target.closest('button')
  if(btn)choose(+btn.dataset.i)
  else if(canvas && y%step<row && e.clientX-list.getBoundingClientRect().left>=20)choose(Math.floor(y/step))
  list.focus({preventScroll:true})
}
query.oninput=()=>{
  items=data.filter(d=>d.name.includes(query.value.trim()))
  if(!items.includes(selected))selected=items[0]
  list.scrollTop=0;layout()
}
function toggleInfo(next){
  if(next&&!selected)return
  if(next)anchor=list.scrollTop/step
  detail=next
  if(!next)step=0
  layout()
  ;(next?$('info'):list).focus({preventScroll:true})
  if(!next)choose(items.indexOf(selected))
}
$('open').onclick=()=>toggleInfo(true)
$('return').onclick=()=>{
  if(detail)toggleInfo(false)
  else if(query.value){query.value='';query.oninput()}
  else if(full)$('full').click()
  else{$('status').textContent='已回到实验控制区';$('turn').focus()}
}
hud.onkeydown=e=>{
  if(e.isComposing)return
  if(e.target===query){
    if(e.key==='Escape'&&!query.value)list.focus()
    return
  }
  if(e.key==='Escape')$('return').click()
  else if(!detail && ['ArrowUp','ArrowDown'].includes(e.key))choose(clamp(items.indexOf(selected)+(e.key==='ArrowDown'?1:-1),0,items.length-1))
  else if(e.key==='Enter'&&!detail&&e.target.tagName!=='BUTTON')toggleInfo(true)
  else return
  e.preventDefault()
}
function resize(w,h,axis=''){
  w=clamp(Math.round(w),320,2400);h=clamp(Math.round(h),280,1600)
  if(ratio && axis){
    const width=clamp(axis==='h'?h*ratio:w,Math.max(320,280*ratio),Math.min(2400,1600*ratio))
    w=Math.round(width);h=Math.round(width/ratio)
  }else if(ratio)ratio=w/h
  $('w').value=w;$('h').value=h
  frame.style.width=w+'px';frame.style.height=h+'px'
  for(const b of $('sizes').children)b.setAttribute('aria-pressed',b.textContent===w+' × '+h)
  layout()
}
presets.forEach(([w,h])=>{
  const b=document.createElement('button');b.textContent=w+' × '+h
  b.onclick=()=>resize(w,h);$('sizes').append(b)
})
for(const k of ['w','h'])$(k).onchange=()=>resize(+$('w').value,+$('h').value,k)
$('turn').onclick=()=>resize(frame.clientHeight,frame.clientWidth)
$('lock').onclick=()=>{$('lock').setAttribute('aria-pressed',!!(ratio=ratio?0:frame.clientWidth/frame.clientHeight))}
$('reset').onclick=()=>{if(ratio)$('lock').click();resize(844,390)}
Array.from($('modes').children).forEach((b,i)=>b.onclick=()=>{
  mode=i
  for(const btn of $('modes').children)btn.setAttribute('aria-pressed',b===btn)
  layout()
})
function sliders(){
  for(const k of ['ui','text','icon'])$(k).nextElementSibling.value=$(k).value+'%'
  layout()
}
for(const k of ['ui','text','icon'])$(k).oninput=sliders
$('normal').onclick=()=>{for(const k of ['ui','text','icon'])$(k).value=100;sliders()}
$('engine').onchange=layout
const handle=$('handle')
handle.onpointerdown=e=>{
  handle.setPointerCapture(e.pointerId)
  const x=e.clientX,y=e.clientY,w=frame.clientWidth,h=frame.clientHeight
  const stage=$('stage')
  const fx=w+76<stage.clientWidth?2:1, fy=h+76<stage.clientHeight?2:1
  handle.onpointermove=ev=>{
    const dx=(ev.clientX-x)*fx,dy=(ev.clientY-y)*fy
    resize(w+dx,h+dy,Math.abs(dx)>Math.abs(dy)?'w':'h')
  }
}
handle.onlostpointercapture=()=>handle.onpointermove=null
handle.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return
  e.preventDefault()
  const dx=({ArrowRight:10,ArrowLeft:-10})[e.key]||0
  resize(frame.clientWidth+dx,frame.clientHeight+(dx?0:e.key==='ArrowUp'?-10:10),dx?'w':'h')
}
function viewport(){
  if(full){frame.style.width=visualViewport.width+'px';frame.style.height=visualViewport.height+'px';layout()}
  else layout()
}
$('full').onclick=()=>{
  frame.style.transform='';full=!full;document.body.classList.toggle('max',full)
  $('full').textContent=full?'退出铺满':'铺满窗口'
  if(full){
    viewport()
  }else resize(+$('w').value,+$('h').value)
}
window.addEventListener('resize',viewport)
visualViewport.addEventListener('scroll',()=>{
  if(full)frame.style.transform='translate('+visualViewport.offsetLeft+'px,'+visualViewport.offsetTop+'px)'
})
visualViewport.addEventListener('resize',viewport)
resize(844,390);sliders()
