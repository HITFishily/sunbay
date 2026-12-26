// Smoke-test the actual offline build using an isolated browser context.
// Only the split entry may request its local assets. Offline copies must be self-contained.
import {unzipSync} from 'fflate'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {chromium} from 'playwright-core'

const standalone=readFileSync('public/offline.html','utf8')
const assets=new Map([['index.html','text/html'],['game.js','application/javascript'],['game.css','text/css'],['offline.html','text/html']])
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
assert.deepEqual(Object.keys(upload).sort(),[...assets.keys()].filter(name=>name!=='offline.html').sort())
for(const [name,bytes] of Object.entries(upload)){
 assert.ok(readFileSync('public/'+name).equals(bytes),name)
}
const town=JSON.parse(readFileSync('examples/sakura.json','utf8'))
const browser=await chromium.launch({
 executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',
 args:['--enable-unsafe-swiftshader']
})
// Chrome can handle <a download> outside Playwright's request interception.
const server=createServer((req,res)=>{
 const file=req.url.slice('/sunbay/'.length)
 if(!req.url.startsWith('/sunbay/')||!assets.has(file))return res.writeHead(404).end()
 res.writeHead(200,{'Content-Type':assets.get(file)})
 res.end(file==='offline.html'?standalone:upload[file])
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const key='sunbay.island.v2'
async function check(source,city){
 const split=source===null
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
  if(split&&req.url().startsWith(base)&&assets.has(req.url().slice(base.length))){
   requests.add(req.url().slice(base.length))
   return route.continue()
  }
  if(!split&&req.url()===url && req.isNavigationRequest()){
   return route.fulfill({contentType:'text/html; charset=utf-8',body:source})
  }
  issues.push(req.url().slice(0,120))
  return route.abort()
 })
 if(city)await page.addInitScript(({key,city})=>localStorage.setItem(key,JSON.stringify(city)),{key,city})
 await page.goto(url)
 await page.waitForSelector('#launch')
 const action=name=>page.locator('[data-act="'+name+'"]:visible').first().click()
 await page.locator('#launch img').evaluate(img=>img.decode())
 assert.equal(requests.has('assets/cover.webp'),split)
 assert.ok(!requests.has('assets/sunbay.mp3'))
 assert.ok(![...requests].some(path=>path.startsWith('assets/icons/')))
 await action('help')
 await page.waitForFunction(()=>window.theme?.currentTime>0)
 assert.equal(requests.has('assets/sunbay.mp3'),split)
 await action('close')
 await action('settings')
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
 if(split){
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
 assert.equal(icons.length>0,split)
 assert.ok(icons.length<Object.keys(pics).length)
 await action('shop')
 let saved
 if(!city){
  await action('settings')
  const pending=page.waitForEvent('download')
  await action('offline')
  const download=await pending
  saved=readFileSync(await download.path(),'utf8')
 }else{
  await action('settings')
  await action('crowd-3')
  await action('close')
  await page.waitForFunction(()=>localStorage.getItem('sunbay.graphics.pedestrians')==='3')
 }
 await page.waitForTimeout(400)
 assert.deepEqual(issues,[])
 await ctx.close()
 return saved
}
try{
 const downloaded=await check(null,null)
 assert.ok(downloaded===standalone,'下载内容应为完整单文件')
 const offline=await check(downloaded,null)
 console.log('分体版启动、商业卡片、离线下载和单文件再次导出通过')
 await check(offline,town)
 console.log('离线副本可独立启动，樱汐市 '+town.list.length+' 个放置项与行人设置通过')
}finally{server.close();await browser.close()}
