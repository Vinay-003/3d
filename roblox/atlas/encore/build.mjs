import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
const read=f=>readFileSync(f,'utf8'),data={}
for(const file of readdirSync('parts').filter(f=>f.endsWith('.pipe'))){
 const n=file.split('.')[0],path='review/'+n+'.obj'
 const log=execFileSync('sculta',['eval','parts/'+file,'-o',path],{encoding:'utf8'})
 if(!log.includes('WT=ok'))throw Error(log)
 const v=[],idx=[]
 for(const line of read(path).split('\n')){
  let [op,...p]=line.split(/ +/)
  if(op==='v')v.push(...p.map(Number))
  if(op==='f')for(let j=1;j<p.length-1;j++)idx.push(...[p[0],p[j],p[j+1]].map(t=>parseInt(t)-1))
 }
 if(!idx.length||idx.length%3)throw Error(n)
 data[n]=[v,idx]
}
const base=read('../cast.mjs').replace('export function make(','function original(')
writeFileSync('cast.mjs',base+'\nconst shapes='+JSON.stringify(data)+'\n'+read('detail.js'))
const film=read('../film.mjs').replace(' dust.forEach',read('acting.js')+'\n dust.forEach')
writeFileSync('film.mjs',film)
