'use strict'
const Lua=(()=>{
 const slots={hat:'Cabeza',relic:'Reliquias',cape:'Capas',eyes:'Gafas',neck:'Cuello',coat:'Plumaje',sky:'Fondos',pal:'Compañía'}
 // id, categoría, nombre, coste, nivel gratuito, color
 const items=[
 ["corsair", "hat", "Sombrero de los siete mares", 20, 0, "#edba58"],
 ["ninja", "hat", "Banda del viento", 15, 0, "#35456c"],
 ["viking", "hat", "Casco de fiordo", 45, 0, "#7896ab"],
 ["chef", "hat", "Gran chef", 10, 0, "#fffdf2"],
 ["dj", "hat", "Auriculares neón", 30, 0, "#db71e6"],
 ["witch", "hat", "Luna de bruja", 50, 0, "#493474"],
 ["north", "cape", "Guardia del invierno", 65, 0, "#313c5a"],
 ["ember", "cape", "Orden del fuego", 35, 0, "#bb3451"],
 ["wings", "cape", "Alas de aurora", 55, 0, "#79e9e4"],
 ["royal", "cape", "Manto imperial", 30, 0, "#733da7"],
 ["ranger", "cape", "Bosque antiguo", 20, 0, "#259c7a"],
 ["saber", "relic", "Sable de fotones", 45, 0, "#19c8ff"],
 ["plasma", "relic", "Sable de plasma", 55, 0, "#ff4378"],
 ["katana", "relic", "Katana del alba", 35, 0, "#98ebdc"],
 ["starrod", "relic", "Cetro estelar", 25, 0, "#ffce47"],
 ["trident", "relic", "Tridente abisal", 40, 0, "#14c6bf"],
 ["quill", "relic", "Pluma de poeta", 10, 0, "#ec97b6"],
 ["brush", "relic", "Pincel de tinta", 15, 0, "#8561bd"],
 ["wand", "relic", "Vara de cristal", 30, 0, "#b988fa"],
 ["drake", "pal", "Brasa · mini dragón", 75, 0, "#7fce9f"],
 ["fox", "pal", "Kitsu · zorro", 35, 0, "#f69652"],
 ["bot", "pal", "Byte · robot", 45, 0, "#75bbdf"],
 ["slime", "pal", "Gota · gelatina", 15, 0, "#74dbce"],
 ["bat", "pal", "Mora · murciélago", 25, 0, "#aa95ef"],
 ["sprout", "pal", "Brote · semilla", 10, 0, "#8fca53"],
 ["copper", "coat", "Cobre lunar", 20, 0, "#d9855d"],
 ["indigo", "coat", "Índigo", 25, 0, "#4252aa"],
 ["lemon", "coat", "Limonada", 10, 0, "#ffcf62"],
 ["orchid", "coat", "Orquídea", 25, 0, "#ce79cb"],
 ["reef", "coat", "Arrecife", 30, 0, "#27abc8"],
 ['glasses','eyes','Gafas de biblioteca',0,2,'#483d75'],
 ['scarf','neck','Bufanda menta',0,5,'#55d1ba'],
 ['crown','hat','Corona solar',0,10,'#ffcb4d'],
 ['peach','coat','Melocotón',0,15,'#ed956a'],
 ['moon','sky','Luna creciente',0,20,'#5256a9'],
 ['cap','hat','Birrete de honor',0,25,'#4e528b'],
 ['comet','pal','Cometa',0,35,'#ffd164'],
 ['winter','neck','Aurora polar',0,50,'#73deff'],
 ['crystal','eyes','Óptica de cristal',0,65,'#17babe'],
 ['nebula','coat','Nebulosa',0,80,'#833be5'],
 ['galaxy','sky','Vía Láctea',0,100,'#443186'],
 ['flower','hat','Margarita',10,0,'#fff6d8'],
 ['beret','hat','Boina de artista',35,0,'#eb6d72'],
 ['wizard','hat','Sombrero astral',80,0,'#7457dc'],
 ['frog','hat','Ranita',55,0,'#86dd91'],
 ['straw','hat','Playa de Málaga',40,0,'#f8c667'],
 ['rose','eyes','Montura coral',15,0,'#ec637c'],
 ['sunny','eyes','Sol de verano',30,0,'#354064'],
 ['heart','eyes','Corazones',50,0,'#e6497e'],
 ['gold','eyes','Gafas doradas',70,0,'#d79821'],
 ['bow','neck','Pajarita cereza',10,0,'#ec5375'],
 ['jade','neck','Lazo de jade',25,0,'#00a690'],
 ['autumn','neck','Bufanda de otoño',30,0,'#f7893d'],
 ['medal','neck','Estrella del norte',85,0,'#ffcb41'],
 ['mint','coat','Bosque menta',25,0,'#3aaf9e'],
 ['berry','coat','Frambuesa',35,0,'#e96891'],
 ['night','coat','Medianoche',60,0,'#354679'],
 ['snow','coat','Nieve',45,0,'#e1e9fa'],
 ['sunset','sky','Atardecer',30,0,'#ffb18e'],
 ['forest','sky','Pinar',45,0,'#93debf'],
 ['ocean','sky','Mar de verano',60,0,'#81c9fa'],
 ['stars','sky','Noche estrellada',90,0,'#383675'],
 ['bee','pal','Abeja Miel',25,0,'#ffd458'],
 ['ghost','pal','Fantasmita',40,0,'#e6deff'],
 ['cat','pal','Gato Miso',55,0,'#f19a62'],
 ['planet','pal','Saturno',95,0,'#bf95fc']
 ].map(([id,slot,name,cost,level,color])=>({id,slot,name,cost,level,color}))
 const item=id=>items.find(x=>x.id===id)
 function closet(data){
  const w=data?.closet
  const owned=[...new Set(Array.isArray(w?.owned)?w.owned.filter(id=>item(id)?.cost):[])]
  const wear={}
  for(const s of Object.keys(slots)){
   const id=w?.wear?.[s]
   if(id==='off'||item(id)?.slot===s)wear[s]=id
  }
  return {owned,wear}
 }
 function outfit(data,level){
  const {owned,wear}=closet(data),look={}
  const defaults={hat:'crown',neck:'scarf',eyes:'glasses'}
  for(const slot of Object.keys(slots)){
   const it=item(wear[slot]??defaults[slot])
   if(it&&(it.level?level>=it.level:owned.includes(it.id)))look[slot]=it
  }
  return look
 }
 function wallet(data,g){
  const spent=closet(data).owned.reduce((v,id)=>v+item(id).cost,0)
  return {spent,balance:Math.max(0,g.coins-spent),gap:Math.max(0,spent-g.coins)}
 }
 function equip(data,g,id){
  const it=item(id)
  if(!it||g.level<it.level)return null
  const c=closet(data)
  if(it.cost&&!c.owned.includes(id)){
   if(wallet(data,g).balance<it.cost)return null
   c.owned.push(id)
  }
  c.wear[it.slot]=outfit(data,g.level)[it.slot]?.id===id?'off':id
  return {...data,closet:c}
 }
 function chains({peak,minutes,best,right,questions,level,days,perfect}){
  const badges=[]
  function series(family,icon,value,thresholds,unit){
   thresholds.forEach((goal,i)=>badges.push([family+' · '+goal+unit,'',value,goal,icon,family,unit,i]))
  }
  series('Concentración','target',peak,Array.from({length:20},(_,i)=>(i+1)*5),' %')
  series('Tiempo efectivo','clock',minutes,[5,15,30,90,120,300,1200,3000,6000,15000,30000,60000],' min')
  series('Racha','bolt',best,[2,5,10,14,21,45,60,90,180,365],' días')
  series('Aciertos','check',right,[5,10,50,100,250,500,1000,2500,5000],'')
  series('Práctica','book',questions,[5,20,50,200,500,1000,2500,5000,10000],'')
  series('Días activos','calendar',days,[3,7,15,30,60,100,200,365,500,1000],' días')
  series('Plenos','target',perfect,[1,3,5,10,25,50,100],'')
  series('Nivel','chart',level,[2,5,10,15,20,25,35,50,65,80,100,150,200,300,500,1000],'')
  return badges
 }
 return {items,slots,item,closet,outfit,wallet,equip,chains}
})()
if(typeof module!=='undefined')module.exports=Lua
