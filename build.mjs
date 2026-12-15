import {build} from 'esbuild'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {art} from './src/art.js'
const game=async night=>(await build({entryPoints:['src/main.js'],define:{NIGHT_VIEW:String(night)},bundle:true,minify:true,write:false,legalComments:'inline',target:'es2020'})).outputFiles[0].text
const house=art('home').replaceAll('town-paint-','loading-logo-')
const licenses=['three','lucide'].map(k=>fs.readFileSync('node_modules/'+k+'/LICENSE','utf8')).join('\n')
fs.writeFileSync('LICENSES.txt',licenses)
const page=(js,subtitle)=>`<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover,user-scalable=no"><link rel="icon" href="data:image/svg+xml,${encodeURIComponent(house)}"><title>晴湾小镇 · ${subtitle}</title><style>${fs.readFileSync('src/ui.css')}</style></head><body><canvas id="game"></canvas><div id="ui"></div><div id="boot"><div>${house}<b>晴湾小镇</b><small id="bootmsg">正在准备草地…</small></div></div><script>/*${licenses}*/\n${js}</script></body></html>`
fs.mkdirSync('public',{recursive:true})
fs.writeFileSync('public/index.html',page(await game(false),'无限建造'))
if(process.argv.includes('--html-only')){
 console.log('单文件已生成 public/index.html')
 process.exit(0)
}
fs.writeFileSync('public/night.html',page(await game(true),'星光花街'))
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
 execFileSync('zip',['-qr',zip,'src','examples','README.md','AGENTS.md','LICENSES.txt',
  'package.json','package-lock.json','audit.mjs','footpaths-test.mjs','range.mjs',
  'build.mjs','icons.mjs','verify-html.mjs','serve.py'])
 fs.renameSync(zip,'public/sunbay-source.zip')
}finally{
 fs.rmSync(temp,{recursive:true,force:true})
}
console.log('已构建主游戏、星光花街、图鉴、开发指南和源码包，见 public/')
