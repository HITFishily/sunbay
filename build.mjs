import {build} from 'esbuild'
import {zipSync} from 'fflate'
import {relative,sep} from 'node:path'
import fs from 'node:fs'
import {art} from './src/art.js'
// Only package files emitted by this build, never stale assets or Finder metadata.
const webFiles=['index.html','game.js','game.css']
const webIcons={
 name:'web-icons',
 setup(ctx){
  ctx.onLoad({filter:/[/\\]pics\.json$/},({path})=>{
   const pics=JSON.parse(fs.readFileSync(path,'utf8'))
   fs.mkdirSync('public/assets/icons',{recursive:true})
   for(const [id,url] of Object.entries(pics)){
    const prefix='data:image/webp;base64,'
    if(!/^[a-z0-9_]+$/i.test(id)||!url.startsWith(prefix))throw Error('无效的缩略图 '+id)
    pics[id]='./assets/icons/'+id+'.webp'
    webFiles.push(pics[id].slice(2))
    fs.writeFileSync('public/'+pics[id],Buffer.from(url.slice(prefix.length),'base64'))
   }
   return {contents:JSON.stringify(pics),loader:'json'}
  })
 }
}
async function game(){
 const result=await build({
  entryPoints:['src/main.js'],outdir:'public',entryNames:'game',assetNames:'assets/[name]',
  loader:{'.webp':'file','.mp3':'file'},plugins:[webIcons],
  define:{NIGHT_VIEW:'false'},bundle:true,minify:true,write:false,legalComments:'inline',target:'es2020'
 })
 let js
 for(const file of result.outputFiles){
  if(file.path.endsWith('.js'))js=file.text
  else{
   webFiles.push(relative('public',file.path).split(sep).join('/'))
   fs.writeFileSync(file.path,file.contents)
  }
 }
 return script(js)
}
const house=art('home').replaceAll('town-paint-','loading-logo-')
const licenses=['three','lucide'].map(k=>fs.readFileSync('node_modules/'+k+'/LICENSE','utf8')).join('\n')
fs.writeFileSync('LICENSES.txt',licenses)
const css=fs.readFileSync('src/ui.css','utf8')
const script=js=>'/*'+licenses+'*/\n'+js
const page=`<!doctype html>
<html lang="zh-CN"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover,user-scalable=no">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(house)}"><title>晴湾小镇 · 无限建造</title>
<link rel="preload" as="image" href="./assets/cover.webp">
<link rel="stylesheet" href="./game.css">
</head><body>
<canvas id="game"></canvas><div id="ui"></div>
<div id="boot"><div>${house}<b>晴湾小镇</b><small id="bootmsg">正在准备草地…</small></div></div>
<script src="./game.js"></script>
</body></html>`
fs.mkdirSync('public',{recursive:true})
fs.writeFileSync('public/game.css',css)
fs.writeFileSync('public/game.js',await game())
fs.writeFileSync('public/index.html',page)
const upload=Object.fromEntries(webFiles.map(name=>[name,fs.readFileSync('public/'+name)]))
fs.writeFileSync('public/sunbay-web.zip',zipSync(upload))
console.log('已生成平台上传包 public/sunbay-web.zip')

// Read-only local catalogs share one bundle and the game's existing thumbnails.
// Keep them out of the platform upload.
const gallery=await build({entryPoints:['src/gallery.js'],bundle:true,write:false,minify:true,target:'es2020',define:{NIGHT_VIEW:'false'}})
fs.writeFileSync('public/gallery.js',script(gallery.outputFiles[0].text))
const template=fs.readFileSync('src/gallery.html','utf8')
const pages={gallery:'建筑图鉴',npc:'NPC 图鉴'}
for(const [kind,title] of Object.entries(pages)){
 const other=kind==='npc'?'gallery':'npc'
 fs.writeFileSync('public/'+kind+'.html',template.replaceAll('{{title}}',title).replace('{{kind}}',kind)
  .replace('{{otherPage}}',other+'.html').replace('{{otherTitle}}',pages[other]))
}
