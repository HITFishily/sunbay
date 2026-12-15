// Smoke-test the actual offline build using an isolated browser context.
// Every HTTP(S) request is intercepted. Only each page's initial document is allowed.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'

const game=readFileSync('public/index.html','utf8')
const town=JSON.parse(readFileSync('examples/sakura.json','utf8'))
const browser=await chromium.launch({
 executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',
 args:['--enable-unsafe-swiftshader']
})
const key='sunbay.island.v2'
async function check(source,city){
 const ctx=await browser.newContext({viewport:{width:1080,height:760},serviceWorkers:'block'})
 const page=await ctx.newPage()
 page.setDefaultTimeout(45000)
 const issues=[]
 page.on('pageerror',e=>issues.push(e.message))
 page.on('console',m=>{if(m.type()==='error')issues.push(m.text().slice(0,300))})
 const url='http://localhost:3000/index.html'
 await ctx.route('**/*',route=>{
  const req=route.request()
  if(req.url()===url && req.isNavigationRequest()){
   return route.fulfill({contentType:'text/html; charset=utf-8',body:source})
  }
  issues.push(req.url().slice(0,120))
  return route.abort()
 })
 if(city)await page.addInitScript(({key,city})=>localStorage.setItem(key,JSON.stringify(city)),{key,city})
 await page.goto(url)
 await page.waitForSelector('#townname')
 const stored=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key)
 assert.deepEqual(stored.list,city?.list??[])
 const action=name=>page.locator('[data-act="'+name+'"]:visible').first().click()
 await action('shop')
 await page.waitForFunction(()=>document.querySelector('#tray .pick img')?.naturalWidth>0)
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
 const offline=await check(game,null)
 console.log('主游戏空岛启动、商业卡片和离线导出通过')
 await check(offline,town)
 console.log('离线副本可独立启动，樱汐市 '+town.list.length+' 个放置项与行人设置通过')
}finally{await browser.close()}
