import {build} from 'esbuild'
import {zipSync} from 'fflate'
import {relative,sep} from 'node:path'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {art} from './src/art.js'
// The web build uses relative files. Standalone pages keep the original data URLs.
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
async function game(night,split=false){
 const media=split?'file':'dataurl'
 const result=await build({
  entryPoints:['src/main.js'],outdir:'public',entryNames:'game',assetNames:'assets/[name]',
  loader:{'.webp':media,'.mp3':media},plugins:split?[webIcons]:[],
  define:{NIGHT_VIEW:String(night)},bundle:true,minify:true,write:false,legalComments:'inline',target:'es2020'
 })
 let js
 for(const file of result.outputFiles){
  if(file.path.endsWith('.js'))js=file.text
  else{
   if(split)webFiles.push(relative('public',file.path).split(sep).join('/'))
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
const page=(subtitle,js)=>`<!doctype html>
<html lang="zh-CN"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover,user-scalable=no">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(house)}"><title>晴湾小镇 · ${subtitle}</title>
${js?'':'<link rel="preload" as="image" href="./assets/cover.webp">'}
${js?'<style>'+css+'</style>':'<link rel="stylesheet" href="./game.css">'}
</head><body>
<canvas id="game"></canvas><div id="ui"></div>
<div id="boot"><div>${house}<b>晴湾小镇</b><small id="bootmsg">正在准备草地…</small></div></div>
${js?'<script>'+js+'</script>':'<script src="./game.js"></script>'}
</body></html>`
fs.mkdirSync('public',{recursive:true})
const main=await game(false)
fs.writeFileSync('public/game.css',css)
fs.writeFileSync('public/game.js',await game(false,true))
fs.writeFileSync('public/index.html',page('无限建造'))
fs.writeFileSync('public/offline.html',page('无限建造',main))
const upload=Object.fromEntries(webFiles.map(name=>[name,fs.readFileSync('public/'+name)]))
fs.writeFileSync('public/sunbay-web.zip',zipSync(upload))
console.log('已生成平台上传包 public/sunbay-web.zip')
if(process.argv.includes('--html-only')){
 console.log('已生成 public/index.html、game.css、game.js、assets/ 和单文件 offline.html')
 process.exit(0)
}
fs.writeFileSync('public/night.html',page('星光花街',await game(true)))
// A standalone, read-only field guide. It does not load or write any player data.
const {Group}=await import('three')
const volumes=['wonders','residences','boutiques','district']
const listings={},pics=JSON.parse(fs.readFileSync('src/catalog-pics.json'))
for(const key of volumes){
 const lib=await import('./src/'+key+'.js')
 for(const o of lib[key]){
  const g=new Group();o.build(g)
  let animated=false;g.traverse(n=>{if(n.userData.spin)animated=true})
  listings[o.id]={pic:pics[o.id],animated}
 }
}
const gallery=(await build({entryPoints:['src/gallery.js'],bundle:true,minify:true,write:false,legalComments:'inline',target:'es2020',plugins:[{
 name:'catalog-data',
 setup(ctx){
  ctx.onResolve({filter:/^new-catalog$/},()=>({path:'list',namespace:'catalog'}))
  ctx.onLoad({filter:/.*/,namespace:'catalog'},()=>({contents:JSON.stringify(listings),loader:'json'}))
 }
}]})).outputFiles[0].text
fs.writeFileSync('public/gallery.html',fs.readFileSync('src/gallery.html','utf8').replace('/*bundle*/',()=> '/*'+licenses+'*/\n'+gallery))

// Build a fresh archive so removed files cannot survive a rebuild.
fs.copyFileSync('AGENTS.md','public/AGENTS.md')
const temp=fs.mkdtempSync('public/.sources-')
try{
 const zip=temp+'/sunbay-source.zip'
 execFileSync('zip',['-qr',zip,'src','assets/sunbay-cover.png','assets/cover.webp','examples','README.md','AGENTS.md','LICENSES.txt',
  'package.json','package-lock.json','audit.mjs','footpaths-test.mjs','range.mjs',
  'build.mjs','icons.mjs','verify-html.mjs','serve.py'])
 fs.renameSync(zip,'public/sunbay-source.zip')
}finally{
 fs.rmSync(temp,{recursive:true,force:true})
}
console.log('已构建主游戏、星光花街、图鉴、开发指南和源码包，见 public/')
