const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
process.chdir(__dirname+'/docs')
const files=fs.readdirSync('.'),html=files.filter(x=>x.endsWith('.html'))
assert(html.includes('index.html')&&files.includes('.nojekyll')&&files.includes('sitemap.xml'))
let count=0
for(const file of files){
 if(file.endsWith('.js'))new vm.Script(fs.readFileSync(file,'utf8'),{filename:file})
 if(!/\.(css|html)$/.test(file))continue
 const data=fs.readFileSync(file,'utf8')
 for(const match of data.matchAll(/(?:\b(?:href|src|srcset)="|url\()([^")]+)/g)){
 const url=match[1]
 if(/^(?:https?:|tel:|mailto:|data:|#)/.test(url)) continue
 const name=url.split(/[?#]/)[0]
 assert(files.includes(name),file+' → '+url);count++
 }
 for(const m of data.matchAll(/<script[^>]*type="application\/(?:ld\+)?json"[^>]*>(.*?)<\/script>/gs))JSON.parse(m[1])
}
for(const row of Object.values(require('./src/prices.json'))){
 assert(row.solo.length===15&&row.monthly.length===15)
 assert([...row.solo,...row.monthly,row.soloReport,row.zero,row.quarter].every(x=>Number.isFinite(x)&&x>0))
}
console.log(html.length+' страниц, проверено ссылок и ресурсов — '+count)
