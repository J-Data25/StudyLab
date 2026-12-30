'use strict'
function paintSky(sky,level){
 const id=sky?.id,c=sky?.color||'#d5cdff'
 const prestige=Math.floor(level/25)
 let stars=''
 for(let i=0;i<Math.min(14,prestige);i++){
  const angle=(i-6.5)*.212
  stars+=`<circle cx="${185+117*Math.sin(angle)}" cy="${126-117*Math.cos(angle)}" r="3.7" fill="hsl(${(prestige*41)%360} 92% 63%)" stroke="#584581" stroke-width="1"/>`
 }
 return `<circle cx="185" cy="121" r="104" fill="${c}"/>${stars}`+({
  moon:'<path d="M113 28Q65 67 114 99Q86 96 76 72Q69 43 113 28" fill="#ffffcd"/>',
  stars:'<path stroke="#e7dfff" stroke-width="3" d="M104 69l45-37 39 15 34-23 34 31" fill="none"/><circle cx="151" cy="30" r="6" fill="#fff5a6"/>',
  galaxy:'<ellipse cx="176" cy="121" rx="157" ry="43" fill="none" stroke="#ac8afa" stroke-width="12" transform="rotate(-25 176 121)"/>',
  ocean:'<path fill="#409ee4" d="M38 138q26-30 52 0t52 0h110q39-27 79 0l-32 58H74Z"/><path fill="#25c8d1" d="M70 154q30-18 60 0h121q29-21 62 0l-13 40H93Z"/>',
  forest:'<path fill="#228e76" d="M76 60l-41 88h82ZM286 43l-38 100h76Z"/><path fill="#45b797" d="M42 93l-28 79h56ZM307 87l-36 81h72Z"/>',
  sunset:'<circle cx="263" cy="85" r="36" fill="#ffef9f"/><path fill="#de7980" d="M26 160L93 89l59 80 118-76 73 67Z"/>'
 }[id]||'')
}
function paintStyle({hat,neck,eyes}){
 let h='',n='',e=''
 if(hat){
  const c=hat.color
  h={
   corsair:'<path d="M118 47Q121 7 159 6H200Q235 8 242 47Z"/><path d="M117 34Q184 24 243 34V51H117Z" fill="#ca344f"/><path d="M75 53Q103 33 181 43T285 53Q272 69 181 57T75 53Z"/><path d="M139 22l7-7m11 5l7-7m11 5l7-7" stroke="#ad712b"/><circle cx="221" cy="36" r="8" fill="#ffdd79"/>',
   ninja:'<path d="M118 37L43 14L91 45L53 72L117 55Z"/><path d="M103 35Q180 17 257 35V61Q180 46 103 61Z"/><rect x="147" y="28" width="65" height="25" rx="8" fill="#b9d1db"/><path d="M165 42l18-8-4 9 15-3" fill="none"/>',
   viking:'<path d="M122 37Q87 47 83 9Q69 54 116 57M238 37Q273 47 277 9Q291 54 244 57" fill="#ffe5aa"/><path d="M108 54Q116 7 180 5Q244 7 252 54Z"/><path d="M180 9V53M109 51H251" stroke="#fcdc89" stroke-width="9"/>',
   chef:'<path d="M129 55L123 39Q79 7 150 13Q181-10 210 13Q278 7 237 39L231 55Z"/><path d="M129 43H231M160 39V24M199 39V24" stroke="#ac9bcf"/>',
   dj:'<path d="M102 91C79-19 281-19 258 91" stroke="#362953" stroke-width="12" fill="none"/><rect x="84" y="62" width="29" height="54" rx="12"/><rect x="247" y="62" width="29" height="54" rx="12"/>',
   witch:'<path d="M119 47L156 7L220 6L193 20L237 47Z"/><ellipse cx="180" cy="49" rx="97" ry="12"/><path d="M171 14Q146 42 195 36Q171 34 171 14" fill="#ffd46a" stroke="none"/>',
   flower:'<g transform="translate(121 56)">'+[0,60,120,180,240,300].map(a=>`<ellipse cy="-12" rx="8" ry="12" transform="rotate(${a})"/>`).join('')+'<circle r="9" fill="#ffc143"/></g>',
   beret:'<path d="M117 53Q105 25 167 18T232 44L216 55Q162 39 117 53"/><path d="M166 18l3-10"/>',
   crown:'<path d="M137 47L130 12l28 15 21-24 21 24 28-15-6 35Z"/>',
   cap:'<path d="M134 29h93v24q-43-13-93 0Z"/><path d="M99 23l81-21 81 21-81 19Z"/><path d="M245 28v30" stroke="#febc3c" stroke-width="6"/>',
   wizard:'<path d="M119 45Q160-11 230 9l-39 16 49 23Z"/><path d="M104 52q70-31 152 0l-3 10q-77-20-147 0Z"/><path d="M164 14l5 8 10 1-7 6 1 9-9-5-8 5 1-10-7-5 10-1Z" fill="#ffd663" stroke="none"/>',
   frog:'<path d="M119 51Q123 26 145 22Q146-4 168 17H195Q213-5 219 22Q241 33 241 51Z"/><path d="M153 18v4m54-4v4m-36 8q9 8 18 0" fill="none"/>',
   straw:'<path d="M126 45Q126 5 180 6T234 45Z"/><rect x="127" y="29" width="106" height="16" fill="#f46a58"/><ellipse cx="180" cy="47" rx="92" ry="10"/>'
  }[hat.id]
  h=`<g fill="${c}">${h}</g>`
 }
 if(eyes){
  const id=eyes.id,c=eyes.color
  e='<path d="M170 96q9-8 19 0"/>'+[146,213].map(x=>{
    if(id==='heart')return `<path d="M${x} 117C${x-55} 80 ${x-11} 62 ${x} 83 C${x+11} 62 ${x+55} 80 ${x} 117Z" fill="${c}"/>`
    if(id==='sunny')return `<rect x="${x-25}" y="77" width="50" height="36" rx="12" fill="${c}"/><path d="M${x-13} 95l10-10" stroke="#ccd4ff"/>`
    return `<circle cx="${x}" cy="96" r="24" fill="none" stroke="${c}" stroke-width="5"/>`
  }).join('')
 }
 if(neck){
  const c=neck.color
  if(['bow','jade'].includes(neck.id))n=`<path d="M181 143q-45-36-35 14l35-10q44 30 33-19Z" fill="${c}"/><circle cx="180" cy="144" r="9" fill="${c}"/>`
  else if(neck.id==='medal')n='<path d="M143 133l37 17 37-17" stroke="#e99721" fill="none"/><path d="M180 132l6 10 11 2-8 9 2 11-11-6-11 6 2-11-8-9 12-2Z" fill="#ffd54b"/>'
  else n=`<path d="M116 132q64 20 128 0l-4 14q-60 21-121 0Z" fill="${c}"/>`+(neck.id==='winter'?'<path d="M136 139v10m22-6v10m22-8v10m22-12v10m22-14v10" stroke="white"/>':'')
 }
 return h+n+e
}
function paintFriend(pal){
 if(sagaFriend(pal))return sagaFriend(pal)
 if(!pal)return ''
 const art={
 bee:'<ellipse cx="-8" cy="-19" rx="11" ry="14" fill="white"/><ellipse cx="10" cy="-20" rx="10" ry="14" fill="white"/><ellipse rx="25" ry="19"/><path d="M-11-16v32m-6-28v24"/>',
 cat:'<path d="M-24 1l2-30 16 12h14l15-12 1 31q0 22-24 22T-24 1Z"/><path d="M-7 9q7 8 14 0" fill="none"/>',
 ghost:'<path d="M-23 24v-25a23 23 0 0 1 46 0v25l-11-7-12 7-11-7Z"/>',
 planet:'<circle r="22"/><ellipse rx="36" ry="8" transform="rotate(-25)" fill="none" stroke="#ffbb54" stroke-width="5"/>',
 comet:'<path d="M-8 2L-41-38 8-15Z" fill="#ffa47f"/><path d="M0-29l10 18 20 3-15 14 3 19-18-9-18 9 3-19-15-14 20-3Z"/>'
 }
 return `<g class="buddy" transform="translate(57 128)" fill="${pal.color}">${art[pal.id]}<path d="M-5-3v4m15-4v4"/></g>`
}
let luaPage=0,category='hat',preview='',badgeFilter='Concentración',onlyMine=false,tryOn={}
function openLua(i){luaPage=i;preview='';go(6)}
const coin=n=>`<span class="luaCoin" aria-label="${n} monedas"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#ffca4f" stroke="#ad6505" stroke-width="1.5"/><path d="M12 3.5L15 9l5.5 2-5.5 3-3 6-3-6-5.5-3L9 9Z" fill="#fff5bb" stroke="#b8770c" stroke-width="1.4"/></svg>${n}</span>`
function levelNote(g){
 const next=Lua.items.find(i=>i.level>g.level)
 return next?'Nivel '+next.level+' · Desbloquea '+next.name:'Tu halo cambia en el nivel '+(Math.floor(g.level/25)+1)*25+'.'
}
function levels(g){
 const milestones=Lua.items.filter(i=>i.level)
 const prestige=Math.floor(g.level/25)
 return `<section class="box pet"><div class="flex"><h2>Nivel ${g.level} · ${g.xp} XP</h2>${progress(g.xp%150/1.5)}
 <p>Te faltan ${150-g.xp%150} XP para el nivel ${g.level+1}.</p><small>Cada 25 niveles cambia el color del halo de Lúa. Puedes seguir subiendo sin límite.</small></div>${owl(g.level)}</section>
 <h2 class="stack">Desbloqueos gratuitos</h2><div class="rack">${milestones.map(it=>`<button class="box goods" onclick="inspect('${it.id}')">${owl(it.level,{[it.slot]:it})}<b>${it.name}</b><small>${g.level>=it.level?'✓ Disponible':'Nivel '+it.level}</small></button>`).join('')}</div>
 <section class="box stack"><h2>Próximos cambios de halo</h2><div class="rack">${[1,2,3].map(i=>{const lv=(prestige+i)*25;return `<div class="goods">${owl(lv,Lua.outfit(db,g.level))}<b>Nivel ${lv}</b><small>Halo ${prestige+i}</small></div>`}).join('')}</div></section>`
}
function inspect(id){category=Lua.item(id).slot;onlyMine=false;luaPage=1;preview=id;go(6)}
function demoData(){return demo?{...sample(),closet:tryOn,room:demoRoom}:db}
function outfitAction(){
 const data=demoData(),g=Growth.profile(data.sessions)
 const it=Lua.item(preview)
 if(!it)return
 const next=Lua.equip(data,g,it.id)
 if(!next)return toast('Revisa el nivel y las monedas disponibles.')
 if(demo)tryOn=next.closet
 else if(!save(next))return
 const active=Lua.outfit(next,g.level)[it.slot]?.id===it.id
 preview='';render();toast(active?it.name+' · Equipado':'Accesorio retirado')
}
function shop(g){
 const data=demoData(),funds=Lua.wallet(data,g),wardrobe=Lua.closet(data)
 const mine=it=>!!it&&(it.cost?wardrobe.owned.includes(it.id):it.level<=g.level)
 const list=Lua.items.filter(x=>x.slot===category&&(!onlyMine||mine(x)))
 const outfit=Lua.outfit(data,g.level),equipped=outfit[category]
 const it=Lua.item(preview)||equipped
 if(!preview&&it)preview=it.id
 const active=it&&it.id===equipped?.id
 const locked=it&&it.level>g.level
 const model={...outfit}
 if(it)model[category]=it
 const title=!it?'':active?'Quitar':locked?'Nivel '+it.level:mine(it)?'Equipar':funds.balance>=it.cost?'Comprar y equipar · '+it.cost:'Faltan '+(it.cost-funds.balance)+' monedas'
 return `<div class="boutique"><aside class="box mirror"><div class="row"><h2>Vestidor de Lúa</h2>${coin(funds.balance)}</div>
 ${owl(g.level,model)}
 <div class="try"><div class="flex"><small>${active?'En uso':it?'Vista previa':'Tu conjunto'}</small><b>${it?.name||'Elige un artículo'}</b></div>
 ${it?`<button class="primary" onclick="outfitAction()" ${locked||(!mine(it)&&funds.balance<it.cost)?'disabled':''}>${title}</button>`:''}</div>
 ${it?.cost&&!mine(it)?progress(100*funds.balance/it.cost,1):''}
 <details><summary>Movimientos de monedas</summary><p>Ganadas en misiones · ${g.coins}<br>Gastadas · ${funds.spent}<br>Saldo · ${funds.balance}</p>${funds.gap?'<small>Faltan '+funds.gap+' monedas para cubrir compras tras editar el historial.</small>':''}
 ${wardrobe.owned.map(id=>'<small>'+Lua.item(id).name+' · −'+Lua.item(id).cost+'</small>').join('')}<small>Solo se ganan estudiando. No tienen valor monetario.</small></details>
 </aside>
 <section class="box catalogue"><div class="row"><h2>Catálogo · ${wardrobe.owned.length}/${Lua.items.filter(x=>x.cost).length}</h2><label class="tools"><input type="checkbox" ${onlyMine?'checked':''} onchange="onlyMine=this.checked;preview='';render()"> Solo míos</label></div>
 <details class="sagas"><summary>Colecciones de aventura</summary>
 ${[['Alta mar','corsair','trident','reef'],['Reinos de hielo','north','drake','katana'],['Entre galaxias','saber','bot','indigo'],['Bosque mágico','ranger','wand','sprout']].map(([name,...ids])=>'<h3>'+name+' · '+ids.filter(id=>mine(Lua.item(id))).length+'/3</h3><div class="tools">'+ids.map(id=>btn((mine(Lua.item(id))?'✓ ':'')+Lua.item(id).name,"inspect('"+id+"')")).join('')+'</div>').join('')}</details>
 <div class="filters">${Object.entries(Lua.slots).map(([id,title])=>btn(title,`category='${id}';preview='';render()`,'',category===id?'selected':'')).join('')}</div>
 <div class="rack">${list.map(item=>`<button class="goods ${item.id===it?.id?'choiceOn':''}" aria-pressed="${item.id===it?.id}" onclick="preview='${item.id}';render()">
 ${owl(g.level,{...outfit,[category]:item})}<b>${item.name}</b>${equipped?.id===item.id?'<small>✓ En uso</small>':mine(item)?'<small>En tu armario</small>':item.level?'<small>Nivel '+item.level+'</small>':coin(item.cost)}</button>`).join('')}</div>
 ${list.length?'':'<p class="empty">Todavía no tienes artículos en esta categoría.</p>'}
 <small class="stack">Elige una pieza para verla en Lúa. Solo se gastan monedas al pulsar «Comprar y equipar».</small></section></div>`
}
function emblem(m,i){
 const earned=m[2]>=m[3],type=(m[7]??i)%5
 const c=earned?['#328c80','#566dc4','#8851c6','#cd5b71','#c9831a'][type]:'#9896ae'
 const shape=['M32 6L53 17V40L32 54L11 40V17Z','M32 5L56 28L32 54L8 28Z','M10 10Q32 17 54 10V31Q54 46 32 55Q10 46 10 31Z','M32 4L40 11L52 10L53 21L59 29L52 37L52 48L42 47L32 55L22 47L12 48L12 37L5 29L11 21L12 10L24 11Z','M32 4L40 19L57 21L45 33L48 51L32 43L16 51L19 33L7 21L24 19Z'][type]
 return `<svg width="62" height="68" viewBox="0 0 64 68" aria-hidden="true"><path d="M19 36L12 65L25 60L31 66L35 38L38 64L46 58L55 64L46 36Z" fill="${c}"/><path d="${shape}" stroke="${c}" stroke-width="5" fill="${earned?'#ffebae':'#eeeeF5'}" stroke-linejoin="round"/><circle cx="32" cy="29" r="15" fill="${c}"/><path d="${paths[m[4]]}" fill="none" stroke="white" transform="translate(22 19)scale(.83)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
}
function badges(g){
 const all=g.medals,groups=[...new Set(all.map(m=>m[5]||'Clásicas'))]
 const list=all.filter(m=>(m[5]||'Clásicas')===badgeFilter)
 const next=list.find(m=>m[2]<m[3])
 return `<section class="box"><div class="row"><h2>Colección de insignias</h2><span class="pill">${g.unlocked} / ${all.length}</span></div>${progress(100*g.unlocked/all.length,1)}
 <div class="filters">${groups.map(n=>btn(n,`badgeFilter='${n}';render()`,'',badgeFilter===n?'selected':'')).join('')}</div>
 <div class="source"><b>${next?'Siguiente · '+next[0]:'¡Colección completa!'}</b><p>${({'Concentración':'Récord de '+g.peak+' %. Cuenta tu mejor sesión de al menos 5 minutos sin incluir pausas. Se divide el tiempo efectivo entre el tiempo sin pausas. Ganas todos los pasos del 5 % que alcances.','Plenos':'Sesiones con cinco preguntas o más y todas correctas.','Días activos':'Días distintos con al menos cinco minutos efectivos.','Nivel':'Cada nivel requiere 150 XP. Los niveles continúan después del último hito.'})[badgeFilter]||'Cada sesión guardada suma a tu historial. Las insignias se recalculan cuando lo corriges.'}</p></div>
 <div class="rack awards">${list.map((m,i)=>`<div class="goods ${m[2]>=m[3]?'earned':'muted'}">${emblem(m,i)}<b>${m[0]}</b><small>${m[1]||((m[2]>=m[3]?'✓ Conseguida':m[2]+' / '+m[3]+m[6]))}</small>${progress(100*m[2]/m[3],m[2]>=m[3]?1:0)}</div>`).join('')}</div></section>`
}
