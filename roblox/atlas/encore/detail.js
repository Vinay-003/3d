function part(p,n,c,x,y,z,size=1,angle=0){
 const geo=geom('sculta-'+n,()=>{
  const [v,idx]=shapes[n],g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx)
  const flat=g.toNonIndexed();flat.computeVertexNormals();return flat
 })
 const mesh=obj(p,geo,c,x,y,z);mesh.name='Sculta_'+n
 mesh.scale.setScalar(size);mesh.rotation.z=angle;return mesh
}
export function make(id,life=false){
 const i=typeof id==='number'?id:names.indexOf(id),root=original(i,life)
 const get=n=>root.getObjectByName(n),hd=get('head'),ch=get('chest')
 const [a,b]=colors[i].split(' ').map(x=>parseInt(x,16)),light='!'+colors[i].split(' ')[1]
 const copper=0xb96836,leather=0x542a24,brass=0xe6a343,night=0x1c1122
 const dr=i>=12&&i<16,robot=i>=8&&i<12,hum=i<4||i>=21
 if(hum&&i!==2){
  const old=hd.children.find(m=>m.material?.color.getHex()===0x482431)
  old?.removeFromParent()
  let lips=group(hd,'expression',0,-.244,.694)
  box(lips,0x411626,0,0,0,.212,.061,.032).name='mouth'
  box(lips,0xea7469,0,-.034,.021,.112,.026,.014).name='tongue'
  for(let s of sides)box(lips,0x411626,s*.125,.01,0,.09,.045,.034).name=s<0?'lipL':'lipR'
 }
 for(let s of sides){
  let k=s<0?'L':'R',e=get('eye'+k)
  if(e&&(hum||dr)){
   e.clear()
   const lid=group(e,'lid'+k),iris=group(lid,'iris'+k,-s*.023,0,.049)
   if(hum){
    box(lid,night,0,.008,0,.376,.336,.049,.043)
    box(lid,0xffeed7,0,-.012,.028,.338,.27,.026,.027)
    box(iris,0x31152a,0,-.008,.005,.214,.268,.031,.038)
    box(iris,i===0?0x16848a:0x9d5327,0,-.046,.026,.174,.17,.023)
    box(iris,black,0,.012,.04,.132,.18,.02)
    box(iris,'!fff7e7',-.049,.046,.063,.068,.071,.014)
    box(iris,0xc6ffff,.05,-.07,.057,.029,.029,.015)
    box(e,night,0,.247,.049,.391,.073,.085).name='brow'+k
    for(let j=0;j<3;j++)box(hd,0x8d412f,s*(.39+j*.067),-.107+.044*(j%2),.686,.034,.031,.022)
   }else{
    box(lid,night,0,0,0,.657,.57,.21,.096)
    box(lid,light,0,.001,.096,.524,.407,.113,.058)
    box(iris,b,0,0,.119,.272,.395,.032,.055)
    box(iris,0x301324,0,0,.15,.128,.384,.041,.046)
    box(iris,0xffffff,-.063,.1,.181,.094,.079,.018)
    box(iris,0xffffff,.076,-.083,.178,.036,.034,.017)
    let brow=group(e,'brow'+k,0,.257,.135);brow.rotation.z=s*.205
    box(brow,a,0,0,0,.743,.184,.211)
    box(brow,gold,0,-.058,.11,.708,.034,.035)
   }
  }
  if(dr){
   let hornRing=part(hd,'band',gold,s*.861,1.242,-.426,1.05);hornRing.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(.45*s,.68,-.57).normalize())
   let wing=get('wing'+k)
   for(let j=0;j<3;j++){
    part(hd,'scale',j===1?gold:copper,s*(.954+.118*j),.04-.166*j,.815-j*.091,.69,s*(.64+j*.15)).rotation.y=s*.83
    part(wing,'scale',gold,s*(1.373+j*.334),1.756+j*.102,.203,.712,-s*.36)
   }
   for(let j=0;j<4;j++){
    part(hd,'scale',j===0?gold:0x652134,s*(.173+j*.143),.268,1.218-j*.034,.475,s*.18).rotation.x=-1.32
    gem(hd,b,s*(.257+j*.109),-.193+.042*(j%2),1.713,.033,.032,.019)
    part(ch,'scale',j%2?brass:a,s*.405,.576-j*.331,1.281,.721,s*.27)
   }
   for(let j=0;j<3;j++)part(hd,'plume',j===0?gold:a,s*(1.047+j*.122),.226-j*.235,.394,1.11,-s*1.08)
   for(let j=0;j<3;j++)rod(get('jaw'),bone,[s*.628,0,.628+.223*j],[s*.628,.144,.628+.223*j],.065,.005)
  }else{
   const knee=get('knee'+k),ankle=group(knee,'ankle'+k,0,-.78,0)
   for(const m of [...knee.children])if(m.isMesh&&m.position.y<-.55){ankle.add(m);m.position.y+=.78}
   const fore=get('elbow'+k),arm=get('arm'+k)
   part(arm,robot?'grille':'scale',robot?iron:gold,0,-.253,.422,robot?.84:.744)
   part(fore,'buckle',gold,0,-.311,.396,.792)
   for(let j=0;j<3;j++)box(get('hand'+k),i<4?leather:ink,-.143+j*.15,-.066,.309,.129,.276,.103,.034)
   if(i<4){
    box(fore,leather,0,-.413,.019,.667,.208,.758)
    for(let j=0;j<5;j++)box(fore,shine,-.238+j*.122,-.428,.399,.063,.018,.014)
    part(hd,'optic',copper,s*.851,.084,.062,.662).rotation.y=s*pi/2
   }
   if(robot){
    part(arm,'optic',iron,s*.549,.038,0,1.073).rotation.y=s*pi/2
    part(get('knee'+k),'grille',iron,0,-.097,.498,.89)
   }
   if(i>=16)for(let j=0;j<3;j++)part(arm,'plume',j===0?gold:a,s*(.135+j*.166),.27-j*.046,.474,.807,-s*(.431+j*.314))
   if(i>=4&&i<8)part(hd,'band',gold,s*1.134,.839,0,.831).rotation.y=s*1.149
  }
 }
 if(dr){
  part(hd,'crest',gold,0,.846,1.017,.95)
  gem(hd,light,0,.86,1.107,.132,.207,.083)
  box(get('jaw'),0xae3645,0,.071,.926,.931,.103,.627,.05)
  for(let j=0;j<3;j++)part(hd,'scale',a,0,.342,1.566-j*.209,.47).rotation.x=-1.48
  return root
 }
 part(ch,'buckle',gold,0,.165,.582,.961)
 if(i>=4&&i<=11)part(ch,'optic',gold,0,.971,.748,1.183)
 if(i>=16)part(ch,'crest',gold,0,.951,.677,.794)
 if(i<4){
  let pack=group(ch,'satchel',0,.836,-.971);pack.rotation.y=pi
  part(pack,'pack',leather,0,0,0)
  box(pack,0x88412b,0,.331,.234,1.316,.614,.119,.081)
  for(let s of sides){
   box(pack,0x352134,s*.469,0,.311,.172,1.389,.093)
   part(pack,'buckle',gold,s*.469,.091,.379,.558)
   for(let j=0;j<6;j++)box(pack,shine,s*.469,.191+.082*j,.361,.057,.016,.022)
   for(let j of [-1,1])gem(pack,gold,s*.552,j*.588,.24,.055)
  }
  part(pack,'crest',gold,0,.057,.311,.623);gem(pack,light,0,.056,.363,.093,.142,.051)
  rod(pack,bone,[-.824,-.526,.348],[.824,-.526,.348],.146)
  for(let s of sides)rod(pack,leather,[s*.413,-.526,.348],[s*.541,-.526,.348],.159)
  let ribbon=group(ch,'silk',-.635,1.511,-.579)
  for(let j=0;j<6;j++){
   ribbon=group(ribbon,'fold'+j,0,0,j?-.247:0)
   box(ribbon,j===4?bone:b,0,0,-.123,.312,.066,.264)
   ribbon.rotation.x=-.146
  }
  if(i===0)for(let s of sides){
   part(hd,'optic',brass,s*.406,.922,.904)
   ring(hd,copper,s*.406,.922,.966,.248,.014)
   box(hd,0x85dada,s*.406-.076,1.019,.926,.172,.046,.033).rotation.z=.684
   for(let j=0;j<4;j++)box(hd,0x301b25,s*(.573+.062*j),.544-.031*j,.674,.131,.246,.176).rotation.z=s*.19
  }
 }
 return root
}
