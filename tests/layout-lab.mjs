// Node 22+, Chrome or Edge. Private pipe and disposable profile, no server.
import {spawn} from 'node:child_process'
import {mkdtempSync,rmSync,existsSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'
const chrome=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe',
 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/chromium','/usr/bin/google-chrome'].find(p=>p&&existsSync(p))
assert(chrome,'Set CHROME to a Chromium browser path')
const profile=mkdtempSync(join(tmpdir(),'layout-lab-'))
const proc=spawn(chrome,['--headless=new','--no-first-run','--disable-background-networking','--disable-extensions',
 '--user-data-dir='+profile,'--remote-debugging-pipe','--window-size=1440,1000','about:blank'],{stdio:['ignore','ignore','ignore','pipe','pipe']})
let serial=0,sessionId,buffer=''
const pending=new Map()
proc.stdio[4].setEncoding('utf8')
proc.stdio[4].on('data',chunk=>{
 const frames=(buffer+chunk).split('\0');buffer=frames.pop()
 for(const frame of frames){
  const packet=JSON.parse(frame)
  if(packet.method==='Runtime.exceptionThrown')console.error(packet.params.exceptionDetails.exception?.description)
  pending.get(packet.id)?.(packet)
 }
})
function send(method,params={},sid=sessionId){
 return new Promise((ok,fail)=>{
  const id=++serial
  const timer=setTimeout(()=>fail(Error(method+' timed out')),10000)
  pending.set(id,p=>{pending.delete(id);clearTimeout(timer);p.error?fail(Error(JSON.stringify(p.error))):ok(p.result)})
  proc.stdio[3].write(JSON.stringify({method,params,id,sessionId:sid})+'\0')
 })
}
async function run(expression){
 const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})
 if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description)
 return r.result.value
}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function touch(x,y,drag=0){
 const point=(type,dy)=>send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:y+dy}]})
 await point('touchStart',0)
 if(drag)for(let i=1;i<=8;i++){await point('touchMove',drag*i/8);await wait(20)}
 await wait(100);await point('touchEnd',0);await wait(100)
}
try{
 console.log((await send('Browser.getVersion')).product)
 const {targetId}=await send('Target.createTarget',{url:'about:blank'})
 sessionId=(await send('Target.attachToTarget',{targetId,flatten:true})).sessionId
 await send('Runtime.enable')
 await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5})
 await send('Page.navigate',{url:new URL('../lab/index.html',import.meta.url).href})
 for(let n=0;n<60&&!await run("typeof metrics==='object'");n++)await wait(50)
 assert(await run("typeof metrics==='object'"))
 if(process.env.LAB_SHOT)writeFileSync(process.env.LAB_SHOT,Buffer.from((await send('Page.captureScreenshot')).data,'base64'))
 for(let k=0;k<3;k++){
  const results=await run(`(()=>{
   $('engine').selectedIndex=${k}
   let tests=0,errors=[],smallest=999
   for(const [w,h] of presets)for(const dir of [0,1,2])for(const [z,t,i] of [[100,100,100],[75,85,75],[150,125,100],[150,150,150]]){
    mode=dir;$('ui').value=z;$('text').value=t;$('icon').value=i;resize(w,h)
    const rect=list.getBoundingClientRect(), bar=$('return').getBoundingClientRect()
    smallest=Math.min(smallest,row,bar.height,bar.width,query.offsetHeight)
    if(list.clientHeight<row || list.scrollWidth>list.clientWidth+1 || hud.scrollWidth>w+1 ||
       rect.bottom>bar.top+1 || bar.right>hud.getBoundingClientRect().right+1 ||
       bar.bottom>hud.getBoundingClientRect().bottom+1 || query.clientWidth<font*2)errors.push([w,h,dir,z,row,list.clientHeight,query.clientWidth,hud.scrollWidth,list.scrollWidth-list.clientWidth])
    tests++
   }
   mode=0;$('normal').click();resize(844,390)
   return {tests,smallest,errors}
  })()`)
  console.log(k,results.tests,results.smallest,'errors',results.errors.length,results.errors.slice(0,3))
  assert.equal(results.errors.length,0);assert(results.smallest>=44)
  const [hx,hy]=await run("(()=>{const q=handle.getBoundingClientRect();return [q.x+22,q.y+22]})()")
  await touch(hx,hy,18)
  assert(await run("frame.clientHeight>390"))
  await run("resize(844,390)")
  const [x,y,r]=await run("(()=>{list.scrollTop=0;const q=list.getBoundingClientRect();return [q.x+110,q.y+step+row/2,row]})()")
  await touch(x,y-r/2+2)
  assert.equal(await run('selected.id'),1)
  await touch(x,y+r/2+4)
  assert.equal(await run('selected.id'),1)
  await touch(x,y)
  assert.equal(await run('selected.id'),1)
  await touch(x,y+95,-120)
  assert(await run('list.scrollTop>0 && selected.id===1'))
  const target=await run('Math.floor(list.scrollTop/step)+2')
  const tap=await run('list.getBoundingClientRect().top+step*'+target+'-list.scrollTop+row/2')
  await touch(x,tap)
  assert.equal(await run('selected.id'),target)
  const state=await run(`(()=>{
    const before=list.scrollTop/step, id=selected.id
    $('open').click();$('turn').click();$('return').click()
    const saved=selected.id===id && Math.abs(before-list.scrollTop/step)<.05
    resize(844,390);$('lock').click();resize(920,390,'w')
    const locked=Math.abs(frame.clientWidth/frame.clientHeight-844/390)<.01
    $('reset').click();query.focus()
    return {saved,locked}
  })()`)
  assert(state.saved && state.locked)
  await send('Input.insertText',{text:'星野'})
  assert(await run("resize(390,844);query.value==='星野' && items.length===6 && document.activeElement===query"))
  await run("query.value='';query.oninput();resize(844,390);choose(0)")
  const speed=await run(`(()=>{
    const t=performance.now()
    for(let j=0;j<25;j++){resize(840+j%5,390);list.getBoundingClientRect()}
    const ms=(performance.now()-t)/25
    list.scrollTop=0;return ms.toFixed(2)
  })()`)
  console.log('touch, scroll, rotation, search, ratio OK; layout ms',speed)
  const perf=await run(`(async()=>{
    const frames=[]
    for(let j=0;j<32;j++){
      await new Promise(ok=>requestAnimationFrame(ok))
      frames.push(performance.now());list.scrollTop=j*17
    }
    const times=frames.slice(1).map((v,j)=>v-frames[j]).sort((x,y)=>x-y)
    list.scrollTop=0
    return [times[15],times[29]].map(n=>n.toFixed(1))
  })()`)
  console.log('scroll interval median/p95 ms',perf)
  assert(await run(`(()=>{
    resize(844,390);$('ui').value=150;sliders()
    const ok=wide
    $('text').value=125;sliders()
    const narrow=!wide
    $('normal').click()
    resize(720,600)
    const a=wide
    resize(690,600);const b=wide
    resize(650,600);const c=!wide
    resize(690,600);const d=!wide
    resize(844,390)
    return ok && narrow && a && b && c && d
  })()`))
  await run("$('full').click();query.focus()")
  for(const height of [844,460,844]){
    await send('Emulation.setDeviceMetricsOverride',{width:390,height,deviceScaleFactor:2,mobile:true})
    await wait(150)
    const check=await run(`[metrics.w,metrics.h,document.activeElement===query,
      $('return').getBoundingClientRect().bottom<=visualViewport.height+1,
      list.clientHeight>=row,canvas?canvas.width/list.clientWidth:devicePixelRatio]`)
    assert.deepEqual(check,[390,height,true,true,true,2])
    if(k===0 && height===844 && process.env.LAB_MOBILE)
      writeFileSync(process.env.LAB_MOBILE,Buffer.from((await send('Page.captureScreenshot')).data,'base64'))
  }
  await send('Emulation.clearDeviceMetricsOverride')
  await wait(150)
  assert(await run("$('full').click();metrics.w===844 && metrics.h===390"))
  console.log('hysteresis, viewport height, DPR2 and restore OK')
 }
}finally{
 proc.kill()
 if(proc.exitCode===null)await Promise.race([new Promise(r=>proc.once('exit',r)),wait(1500)])
 rmSync(profile,{recursive:true,force:true,maxRetries:6,retryDelay:200})
}
