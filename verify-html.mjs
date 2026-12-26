// Serve the actual platform ZIP from a subdirectory without external resources.
import {unzipSync} from 'fflate'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {pathToFileURL} from 'node:url'
import {chromium} from 'playwright-core'

const assets=new Map([['index.html','text/html'],['game.js','application/javascript'],['game.css','text/css']])
assets.set('assets/cover.webp','image/webp')
assets.set('assets/sunbay.mp3','audio/mpeg')
const pics=JSON.parse(readFileSync('src/pics.json'))
const webScript=readFileSync('public/game.js','utf8')
assert.doesNotMatch(webScript,/data:(image\/(webp|png)|audio\/mpeg);base64,/)
for(const [id,url] of Object.entries(pics)){
 const path='assets/icons/'+id+'.webp'
 assets.set(path,'image/webp')
 assert.ok(webScript.includes('./'+path),path)
 assert.ok(readFileSync('public/'+path).equals(Buffer.from(url.split(',')[1],'base64')),id)
}
const upload=unzipSync(readFileSync('public/sunbay-web.zip'))
assert.deepEqual(Object.keys(upload).sort(),[...assets.keys()].sort())
for(const [name,bytes] of Object.entries(upload)){
 assert.ok(readFileSync('public/'+name).equals(bytes),name)
}
const town=JSON.parse(readFileSync('examples/sakura.json','utf8'))
const browser=await chromium.launch({
 executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',
 args:['--enable-unsafe-swiftshader']
})
const server=createServer((req,res)=>{
 const file=req.url.slice('/sunbay/'.length)
 if(!req.url.startsWith('/sunbay/')||!assets.has(file))return res.writeHead(404).end()
 res.writeHead(200,{'Content-Type':assets.get(file)})
 res.end(upload[file])
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const key='sunbay.island.v2'
async function check(city){
 const ctx=await browser.newContext({viewport:{width:1080,height:760},serviceWorkers:'block'})
 const page=await ctx.newPage()
 page.setDefaultTimeout(45000)
 const issues=[]
 const requests=new Set()
 await page.addInitScript(()=>{
  window.Audio=class extends Audio{
   constructor(...args){super(...args);window.theme=this}
  }
 })
 page.on('pageerror',e=>issues.push(e.message))
 page.on('console',m=>{if(m.type()==='error')issues.push(m.text().slice(0,300))})
 const base='http://127.0.0.1:'+server.address().port+'/sunbay/'
 const url=base+'index.html'
 await ctx.route('**/*',route=>{
  const req=route.request()
  if(req.url().startsWith(base)&&assets.has(req.url().slice(base.length))){
   requests.add(req.url().slice(base.length))
   return route.continue()
  }
  issues.push(req.url().slice(0,120))
  return route.abort()
 })
 if(city)await page.addInitScript(({key,city})=>localStorage.setItem(key,JSON.stringify(city)),{key,city})
 await page.addInitScript(()=>localStorage.setItem('sunbay.graphics.keepSharp','false'))
 await page.goto(url)
 await page.waitForSelector('#launch')
 const action=name=>page.locator('[data-act="'+name+'"]:visible').first().click()
 await page.locator('#launch img').evaluate(img=>img.decode())
 assert.equal(requests.has('assets/cover.webp'),true)
 assert.ok(!requests.has('assets/sunbay.mp3'))
 assert.ok(![...requests].some(path=>path.startsWith('assets/icons/')))
 await action('help')
 const guide=await page.locator('#modal .guideItem p').allTextContents()
 assert.equal(guide.length,4)
 assert.ok(guide.every(text=>/^[^。]+。$/.test(text)))
 await page.waitForFunction(()=>window.theme?.currentTime>0)
 assert.equal(requests.has('assets/sunbay.mp3'),true)
 await action('close')
 await action('settings')
 assert.equal(await page.locator('[data-act=clarity]').count(),0)
 await page.locator('.musicLevel input').press('Home')
 await page.locator('.musicLevel input').press('ArrowRight')
 assert.equal(await page.locator('.musicLevel output').textContent(),'1%')
 await action('close')
 if(city){
  await action('new')
  await action('close')
  await action('load')
  assert.equal(await page.locator('#savedTown').textContent(),city.name+' · 18:35 · '+city.list.length+' 个放置项')
  await action('continue')
 }else{
  assert.equal(await page.evaluate(key=>localStorage.getItem(key),key),null)
  await action('new')
 }
 await page.waitForSelector('#townname')
 assert.equal(await page.locator('#game').evaluate(e=>getComputedStyle(e).position),'fixed')
 const stored=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key)
 assert.deepEqual(stored.list,city?.list??[])
 assert.ok(!('day' in stored))
 if(!city){
  await page.setViewportSize({width:375,height:812})
  await action('bulldoze')
  await action('dock')
  assert.equal(await page.locator('#game.build').count(),0)
  await action('dock')
  await action('clock')
  await page.waitForSelector('#sunTime')
  await action('sidebar')
  await page.waitForSelector('#sunTime',{state:'detached'})
  await page.waitForFunction(()=>document.querySelector('#townTools').getBoundingClientRect().left>=innerWidth)
  assert.equal(await page.locator('.fold').getAttribute('aria-expanded'),'false')
  const center=await page.locator('.fold').evaluate(el=>el.offsetTop+el.offsetHeight/2)
  assert.equal(center,page.viewportSize().height/2)
  assert.equal(await page.evaluate(()=>document.elementFromPoint(innerWidth-80,innerHeight/2).id),'game')
  await action('sidebar')
  await action('town')
  await page.waitForSelector('#name')
  await action('close')
  await page.setViewportSize({width:1080,height:760})
 }
 // Both a roadless island and a dense imported town can launch.
 assert.equal(await page.locator('[data-act="orbit"],[data-act="plus"],[data-act="minus"]').count(),0)
 const flyer=page.locator('#townTools #flyer')
 assert.ok((await flyer.boundingBox()).y<(await page.locator('#walker').boundingBox()).y)
 await flyer.click()
 await page.waitForSelector('body.flying #flightKeys')
 const exit=await page.locator('.map-return').boundingBox()
 assert.ok(exit.y>page.viewportSize().height*.8)
 const height=()=>page.locator('#streetLabel').innerText().then(t=>Number(t.split(' ')[1]))
 const initial=await height()
 await page.keyboard.down('Space')
 await page.waitForFunction(y=>Number(document.querySelector('#streetLabel').textContent.split(' ')[1])>y+.5,initial)
 await page.keyboard.up('Space')
 await page.locator('[data-move=sink]').click()
 await page.mouse.move(501,351)
 await page.mouse.wheel(0,260)
 await page.waitForFunction(y=>Number(document.querySelector('#streetLabel').textContent.split(' ')[1])<y,initial)
 await page.locator('#minimap').click()
 await page.keyboard.down('w')
 await page.waitForTimeout(240)
 await page.keyboard.up('w')
 if(city){
  await action('photo')
  const shot=page.waitForEvent('download')
  await action('shot')
  assert.ok((await shot).suggestedFilename().endsWith('.png'))
  await action('photoexit')
  await action('returnMap')
 }else await page.keyboard.press('Escape')
 await flyer.waitFor({state:'visible'})
 assert.deepEqual(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).view,key),stored.view)
 if(!city){
  await action('clock')
  await page.locator('#sunTime').press('End')
  assert.equal(await page.locator('#time').textContent(),'23:59')
  await action('cycle-auto')
  await page.waitForFunction(()=>document.querySelector('#time').textContent.startsWith('00:'))
  const midnight=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key)
  assert.deepEqual([midnight.hour,midnight.minute],[0,0])
  assert.ok(!('day' in midnight))
  await page.reload()
  await action('load')
  await action('continue')
  await page.waitForSelector('#townname')
 }
 if(city){
  await action('photo')
  const pending=page.waitForEvent('download')
  await action('shot')
  assert.equal((await pending).suggestedFilename(),city.name+'-18-35.png')
  await action('photoexit')
 }
 await action('shop')
 await page.waitForSelector('#tray .pick img')
 await page.locator('#tray .pick img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())))
 const icons=[...requests].filter(path=>path.startsWith('assets/icons/'))
 assert.equal(icons.length>0,true)
 assert.ok(icons.length<Object.keys(pics).length)
 if(!city){
  await action('prev')
  const pageBeforeFold=await page.locator('#tray .count').innerText()
  await action('dock')
  await page.waitForFunction(()=>document.querySelector('#buildTools').getBoundingClientRect().top>=innerHeight)
  assert.equal(await page.locator('.dockFold').getAttribute('aria-expanded'),'false')
  assert.equal(await page.evaluate(()=>document.elementFromPoint(innerWidth/2,innerHeight-70).id),'game')
  await action('dock')
  assert.equal(await page.locator('#tray .count').innerText(),pageBeforeFold)
  assert.equal(await page.locator('.category.active').getAttribute('data-act'),'shop')
  await action('next')
  for(const cat of ['shop','home','civic','landmark','green']){
   if(cat!=='shop')await action(cat)
   await action('prev')
   assert.equal(await page.locator('#tray [data-act="fresh"],#tray .isnew').count(),0)
   assert.doesNotMatch(await page.locator('#tray').innerText(),/上新/)
  }
  await action('lamps')
  assert.equal(await page.locator('#tray .pick').count(),8)
  await action('lamps')
  await action('shop')
  assert.equal(await page.locator('#tray .count').innerText(),'8 / 8')
 }
 await action('shop')
 if(!city){
  const savedList=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)).list,key)
  await action('crossover')
  assert.equal(await page.locator('#tray .heading small').textContent(),'共 175 种')
  for(const theme of ['wild','ki','hero','orbit','realm','shinobi','nba']){
   await action('theme-'+theme)
   assert.equal(await page.locator('#tray .heading small').textContent(),'共 25 种')
   assert.equal(await page.locator('#tray .count').innerText(),'1 / 4')
   await action('prev')
   assert.equal(await page.locator('#tray .pick').count(),4)
   assert.equal(await page.locator('[data-act^="pick-link_'+theme+'_"]').count(),4)
  }
  await action('theme-hero')
  assert.equal(await page.locator('#tray .count').innerText(),'4 / 4')
  await action('next')
  await action('pick-link_hero_arc')
  await action('turn')
  await page.mouse.click(540,380)
  const placed=await savedList()
  assert.equal(placed[0].id,'link_hero_arc')
  assert.equal(placed[0].r,1)
  await action('undo')
  assert.deepEqual(await savedList(),[])
  await action('redo')
  assert.deepEqual(await savedList(),placed)
  await page.reload()
  await action('load')
  await action('continue')
  assert.deepEqual(await savedList(),placed)
  await page.setViewportSize({width:375,height:812})
  await action('crossover')
  assert.equal(await page.locator('.themes [aria-pressed=true]').innerText(),'漫威')
  assert.equal(await page.locator('.pick.recent').innerText().then(t=>t.includes('方舟能源塔')),true)
  await action('theme-orbit')
  assert.equal(await page.locator('.themes button:visible').count(),8)
  await action('crossover')
  await page.setViewportSize({width:1080,height:760})
  for(const theme of ['wild','ki','hero','orbit','realm','shinobi','nba']){
   const file='examples/'+theme+'.json'
   const demo=JSON.parse(readFileSync(file))
   const buildings=demo.list.filter(o=>o.id.startsWith('link_'+theme+'_'))
   assert.equal(new Set(buildings.map(o=>o.id)).size,25)
   await action('settings')
   await page.setInputFiles('#file',file)
   await action('confirm-imported')
   assert.deepEqual(await savedList(),demo.list)
  }
  // Extend an old city across the water, then reload with the camera on the islands.
  const east={...town,hour:22,light:'fixed',view:{x:40,z:-6,angle:0,pitch:1,span:15},
   list:[...town.list,...[[34,-19],[40,-6],[35,7]].map(([x,z])=>({id:'h01',x,z,r:0})),
    {id:'seaglass',x:44,z:-6,r:0},
    ...[[34,-27],[29,-8],[38,16]].map(([x,z])=>({id:'gaslamp',x,z,r:0})),
    ...Array.from({length:17},(_,i)=>({id:'street',x:25+i,z:-4,r:0}))]}
  await action('settings')
  await page.setInputFiles('#file',{name:'east.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(east))})
  await action('confirm-imported')
  assert.deepEqual(await savedList(),east.list)
  await page.reload()
  await action('load')
  await action('continue')
  assert.deepEqual(await savedList(),east.list)
  assert.deepEqual(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).view,key),east.view)
 }
 await action('settings')
 assert.equal(await page.locator('[data-act=clarity]').count(),0)
 await page.locator('#modal [data-act=help]').click()
 assert.deepEqual(await page.locator('#modal .guideItem p').allTextContents(),guide)
 await page.locator('#modal [data-act=settings]').click()
 assert.equal(await page.locator('[data-act="offline"],[data-act="atlas"],[data-act="code"]').count(),0)
 if(city){
  await action('crowd-3')
  await action('close')
  await page.waitForFunction(()=>localStorage.getItem('sunbay.graphics.pedestrians')==='3')
 }
 await page.waitForTimeout(400)
 assert.deepEqual(issues,[])
 await ctx.close()
}
async function checkGalleries(){
 const page=await browser.newPage({viewport:{width:375,height:812}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.goto(pathToFileURL('public/gallery.html').href)
 const cards=page.locator('.card')
 assert.equal(await cards.count(),385)
 await page.click('[data-category=crossover]')
 await page.selectOption('select','hero')
 assert.equal(await cards.count(),25)
 await page.fill('input','link_hero_arc')
 assert.equal(await cards.count(),1)
 await cards.first().click()
 assert.match(await page.innerText('#modelinfo'),/src\/crossover\/hero.js/)
 await page.click('#light')
 await page.keyboard.press('Escape')
 await page.click('a[href="npc.html"]')
 await page.waitForSelector('.card')
 assert.equal(await cards.count(),10)
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
 await page.click('[data-category=hat]')
 assert.equal(await cards.count(),3)
 const download=page.waitForEvent('download')
 await page.click('#export')
 const csv=readFileSync(await (await download).path(),'utf8')
 assert.equal(csv.split('\r\n').length,4)
 assert.ok(csv.includes('visitor_1'))
 await cards.first().click()
 assert.equal(await page.innerText('#asset span'),'visitor_1')
 await page.click('#next')
 assert.equal(await page.innerText('#asset span'),'visitor_4')
 await page.click('#back')
 assert.equal(await page.evaluate(key=>localStorage.getItem(key),key),null)
 assert.deepEqual(errors,[])
 await page.close()
 console.log('建筑图鉴和 NPC 图鉴的筛选、模型预览及 CSV 导出通过')
}
try{
 await checkGalleries()
 await check(null)
 await check(town)
 console.log('平台 ZIP 启动、侧边栏与建造栏收放、跨午夜、缩略图、联动选单与七个主题街区、拍照和樱汐市 '+town.list.length+' 个放置项验证通过')
}finally{server.close();await browser.close()}
