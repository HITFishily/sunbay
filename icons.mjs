import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import fs from 'node:fs'
const links=process.argv.includes('--crossover')
let code=(await build({stdin:{contents:`
import {defs} from './src/world.js'
import {icon} from './src/render.js'
const pictures={},large={}
for(let d of Object.values(defs)){
 if(${links}&&d.cat!=='crossover')continue
 if(${process.argv.includes('--new')}&&!d.fresh)continue
 if(${process.argv.includes('--outdoor')}&&!(d.cat==='road'||d.cat==='green'))continue
 const img=new Image()
 img.src=icon(d)
 await img.decode()
 const c=document.createElement('canvas')
 c.width=156;c.height=156
 let ctx=c.getContext('2d')
 ctx.imageSmoothingQuality='high'
 ctx.drawImage(img,0,0,156,156)
 pictures[d.id]=c.toDataURL('image/webp',.9)
 if(d.fresh&&d.id.startsWith("bay_")){
  c.width=c.height=296
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(img,0,0,296,296)
  large[d.id]=c.toDataURL('image/webp',.956)
 }
}
document.body.innerText=JSON.stringify({pictures,large});document.body.dataset.ready='yes'
`,resolveDir:process.cwd()},bundle:true,format:'esm',minify:true,write:false})).outputFiles[0].text
const html=(`<!doctype html><canvas id="game"></canvas><script type=module>${code}</script>`)
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
const p=await b.newPage()
p.on('pageerror',console.error);p.on('console',m=>console.log(m.text().slice(0,900)))
await p.route('http://localhost:3000/generate.html',r=>r.fulfill({body:html,contentType:'text/html'}))
await p.goto('http://localhost:3000/generate.html',{timeout:180000})
await p.waitForFunction(()=>document.body.dataset.ready==='yes',undefined,{timeout:160000})
let {pictures:data,large}=JSON.parse(await p.locator('body').innerText())
if(links||process.argv.includes('--outdoor'))large=JSON.parse(fs.readFileSync('src/catalog-pics.json'))
if(links||process.argv.includes('--new')||process.argv.includes('--outdoor'))data={...JSON.parse(fs.readFileSync('src/pics.json')), ...data}
if(Object.keys(large).length!==104||Object.keys(data).length!==430||Object.values(data).some(v=>v.length<1000))throw Error('Verify model previews')
console.log(Object.keys(data).length)
fs.writeFileSync('src/pics.json',JSON.stringify(data))
fs.writeFileSync('src/catalog-pics.json',JSON.stringify(large))
await b.close()

