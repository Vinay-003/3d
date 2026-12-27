import {names,kinds} from './cast.mjs'
import{execFileSync as run}from'node:child_process'
import{writeFileSync}from'node:fs'
let tiles=[],html='<meta name="viewport" content="width=device-width"><title>Atlas · Cast</title><style>body{background:#0e1828;color:white;font:16px system-ui;margin:5%}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:1rem}article{background:#192538;padding-bottom:1em}a{color:#ffd281;text-decoration:none}img{width:100%}b{padding:1em}h2{color:#98b5c9}</style><h1>ATLAS &nbsp; / &nbsp; 24 actors</h1>Open any portrait for the full view or select GLB to save the model.'
for(let [i,n]of names.entries()){
 let f='portraits/'+n+'.png',k=kinds[i>>2]
 if(i%4===0)html+='<h2>'+k+'</h2><main>'
 html+='<article><a href="'+f+'"><img src="'+f+'"></a><p><b>'+n+'</b><a download href="models/'+n+'.glb">GLB ↓</a></p></article>'+(i%4===3?'</main>':'')
 tiles.push(run('ffmpeg',['-loglevel','error','-i',f,'-vf',`scale=480:480,pad=494:558:7:6:0x101825,drawtext=fontfile=/usr/share/fonts/truetype/lato/Lato-Bold.ttf:text='${n}':x=18:y=505:fontsize=32:fontcolor=white,drawtext=fontfile=/usr/share/fonts/truetype/lato/Lato-Bold.ttf:text='${k.toUpperCase()}  /  ${String(i+1).padStart(2,'0')}':x=w-tw-19:y=516:fontsize=16:fontcolor=0xf2c578`,'-f','image2pipe','-vcodec','png','-']))}
writeFileSync('index.html',html)
run('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-i','-','-vf','tile=4x6','-frames:v','1','Atlas.png'],{input:Buffer.concat(tiles)})
run('ffmpeg',['-y','-loglevel','error','-i','Atlas.png','-vf','scale=1000:-2','review/cast.jpg'])
