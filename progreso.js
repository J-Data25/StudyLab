'use strict'
const Growth=(()=>{
 const api=typeof module==='undefined'?SL:require('./metrics.js')
 const {shift,monday,net,day}=api
 const rewards=typeof module==='undefined'?Lua:require('./lua.js')
 function profile(sessions,today=day()){
  const days=new Map(),weeks=new Map(),subjects=new Set()
  let focus=0,questions=0,right=0,coins=0,peak=0,perfect=0,active=0
  for(const s of sessions){
   if(s.date>today)continue
   const d=days.get(s.date)||{seconds:0,questions:0}
   const n=net(s)
   const working=s.total-s.pause
   if(working>=300)peak=Math.max(peak,Math.floor(100*n/working))
   if(s.questions>=5&&s.right===s.questions)perfect++
   focus+=n;questions+=s.questions;right+=s.right;subjects.add(s.subject)
   d.seconds+=n;d.questions+=s.questions;days.set(s.date,d)
   const key=monday(s.date)
   const week=weeks.get(key)||{days:0,minutes:0}
   week.minutes=(Math.round(week.minutes*60)+n)/60;weeks.set(key,week)
  }
  let bonus=0,last='',best=0,run=0
  for(const k of [...days.keys()].sort()){
   const d=days.get(k)
   if(d.seconds>=1500){bonus+=15;coins+=10}
   if(d.questions>=5){bonus+=10;coins+=5}
   if(d.seconds>=300){
    active++;weeks.get(monday(k)).days++
    run=last&&shift(last,1)===k?run+1:1
    best=Math.max(run,best);last=k
   }
  }
  for(const w of weeks.values()){
   if(w.days>=3){bonus+=40;coins+=25}
   if(w.minutes>=120){bonus+=30;coins+=20}
  }
  const streak=last>=shift(today,-1)?run:0
  const d=days.get(today)||{seconds:0,questions:0}
  const week=weeks.get(monday(today))||{days:0,minutes:0}
  const xp=Math.floor(focus/60)+bonus
  const level=1+Math.floor(xp/150)
  const missions=[
   ['Bloque de concentración',Math.floor(d.seconds/60),25,'min',15,'clock',10],
   ['Practica con 5 preguntas',d.questions,5,'preguntas',10,'check',5],
   ['Estudia 3 días distintos',week.days,3,'días',40,'calendar',25],
   ['Suma 2 horas de estudio',Math.floor(week.minutes),120,'min',30,'target',20]
  ]
  const medals=[
   ['Primer paso','Guarda tu primera sesión',days.size,1,'play'],
   ['Tiempo de calidad','Acumula 60 minutos efectivos',Math.floor(focus/60),60,'clock'],
   ['En racha','Estudia 3 días seguidos',best,3,'bolt'],
   ['Mente curiosa','Estudia 3 asignaturas',subjects.size,3,'book'],
   ['Buena puntería','Suma 25 aciertos',right,25,'target'],
   ['Semana completa','Estudia 7 días seguidos',best,7,'calendar'],
   ['Diez horas','Suma 600 minutos efectivos',Math.floor(focus/60),600,'chart'],
   ['Cien respuestas','Responde 100 preguntas',questions,100,'check'],
   ['Constancia','Estudia 30 días seguidos',best,30,'bolt']
  ]
  medals.push(...rewards.chains({peak,minutes:Math.floor(focus/60),best,right,questions,level,days:active,perfect}))
  return {xp,level,bonus,coins,peak,days,best,streak,missions,medals,focus,today:d,unlocked:medals.filter(m=>m[2]>=m[3]).length}
 }
 return {profile}
})()
if(typeof module!=='undefined')module.exports=Growth

function owl(level,look=Lua.outfit(db,level)){
 const stage=level>=10?3:level>=5?2:level>=2?1:0
 return `<svg class="owl" viewBox="0 0 360 236" aria-label="Lúa, tu búho de estudio, nivel ${level}" role="img">
 <ellipse cx="176" cy="214" rx="158" ry="15" fill="#a28ae0" opacity=".32"/>
 ${paintSky(look.sky,level)}
 <g fill="#8262db"><path d="M56 42q2 13 14 15-12 1-14 15-2-14-14-15 12-2 14-15M307 110q2 13 14 15-12 1-14 15-2-14-14-15 12-2 14-15"/></g>
 <g fill="#ffb135"><path d="M270 25q3 17 17 19-14 2-17 19-3-17-17-19 14-2 17-19M79 110q2 9 10 11-8 1-10 11-2-10-10-11 8-2 10-11"/></g>
 <g stroke="#29234d" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
 <rect x="28" y="188" width="115" height="22" rx="6" fill="#7362da"/><path d="M37 193h87v11H37q-7-5 0-11" fill="#fffdf3"/>
 <rect x="45" y="167" width="88" height="20" rx="4" fill="#ffc352"/><path d="M61 176h44M69 168v17" fill="none"/>
 <path d="M279 180q-18-29 5-59 16 28-5 59M284 182q7-43 38-41-5 28-38 41M280 181q-40-8-35-32 19 1 35 32" fill="#56bda2"/>
 <path d="M257 176h55l-8 35h-39Z" fill="#f99787"/><rect x="254" y="171" width="61" height="10" rx="4" fill="#ffb49a"/>
 <path d="M108 110Q90 62 111 27L146 48Q182 36 215 48L249 27Q267 63 250 104Q273 162 226 195H134Q91 168 108 110Z" fill="${look.coat?.color||(stage>=2?'#5855bd':'#8270ea')}"/>
 <ellipse cx="179" cy="153" rx="53" ry="46" fill="#e1dcff" stroke="none"/>
 <path d="M180 75C144 31 92 78 121 119Q141 143 180 130Q223 143 241 115C265 72 209 38 180 75" stroke="none" fill="#fffaf0"/>
 <g class="blink" fill="#282247" stroke="none"><ellipse cx="147" cy="95" rx="10" ry="14"/><ellipse cx="212" cy="95" rx="10" ry="14"/><circle fill="white" cx="150" cy="90" r="3.8"/><circle fill="white" cx="215" cy="90" r="3.8"/></g>
 <path d="M169 110Q180 98 191 110L180 122Z" fill="#ffbd3e"/>
 <path d="M130 116h10m79 0h10" stroke="#f59b98" stroke-width="6"/>
 ${paintStyle(look)}
 <path d="M180 173Q139 152 81 149L101 203Q144 204 180 217Q213 204 258 203L278 149Q220 152 180 173Z" fill="#0c907f"/>
 <path d="M180 168Q144 144 92 142L106 195Q150 198 180 210Q213 197 252 195L267 142Q214 144 180 168Z" fill="#fffbed"/>
 <path d="M180 168v42M117 161l42 11M121 174l39 10M200 172l42-11M200 184l38-10" stroke="#c6b6e4"/>
 <path d="M104 130q-29 12-16 46 8 15 27-9 13-14-11-37M254 130q30 12 17 46-8 15-27-9-13-14 10-37" fill="${look.coat?.color||'#9887fa'}"/>
 ${paintFriend(look.pal)}
 <path d="M215 179l8 40 6-7 9 3-10-39" fill="#ff846e"/>
 </g></svg>`
}
function dashboard(g){
 const remain=Math.max(0,300-g.today.seconds)
 return `<section class="adventure">
 <div class="intro"><div class="eyebrow">${icon('calendar')}${dateLabel(day(),{weekday:'long',day:'numeric',month:'long'})}</div>
 <h1>${demo?'Tu progreso de ejemplo':!g.days.size?'Tu primera misión':remain?'¡Vamos a por hoy!':'¡Día conseguido!'}</h1>
 <p>${remain?'Estudia '+duration(Math.ceil(remain/60)*60)+' más para '+(g.streak?'mantener tu racha.':'iniciar tu racha.'):'Hoy llevas '+duration(g.today.seconds)+' de estudio efectivo.'}</p>
 <div class="tools">${demo?btn('Salir del ejemplo','toggleDemo()','close','dark'):btn(timer?'Volver a la sesión':'Empezar sesión','go(1)','play','dark')+btn('Añadir sesión','entry()','plus')}</div></div>
 ${owl(g.level)}</section>
 <div class="journey box"><button class="progressBtn" onclick="go(6)"><span class="rank">${g.level}</span><div class="flex"><div class="row"><b>Nivel ${g.level}</b><small>${g.xp} XP</small></div>${progress(g.xp%150/1.5)}<small>Faltan ${150-g.xp%150} XP para subir</small></div></button>
 <button onclick="go(6)">${mark('bolt',2)}<div>${g.streak} ${g.streak===1?'día':'días'}<small>Racha actual</small></div></button>
 <button onclick="openLua(2)">${mark('target',1)}<div>${g.unlocked} / ${g.medals.length}<small>Medallas</small></div></button>
 ${btn(coin(Lua.wallet(db,g).balance)+' Tienda','openLua(1)','','primary')}</div>`
}
function missionList(g,weekly=false){
 return g.missions.slice(weekly?2:0,weekly?4:2).map(([name,value,max,unit,xp,k,cash],i)=>{
  const done=value>=max
  return `<div class="line"><div class="row">${mark(done?'check':k,done?1:i+2)}<div class="flex"><b>${name}</b><small>${Math.min(value,max)} / ${max} ${unit}</small></div><span class="pill ${done?'won':''}">${done?'✓ ':''}+${xp} XP ${coin(cash)}</span></div>${progress(value/max*100,done?1:0)}</div>`
 }).join('')
}
function activity(g){
 const first=shift(monday(day()),-77)
 return `<div class="box stack"><div class="row"><h2>12 semanas de estudio</h2><small>Récord de racha · ${g.best} ${g.best===1?"día":"días"}</small></div>
 <div class="heat">${Array.from({length:84},(_,i)=>{
 const k=shift(first,i),s=g.days.get(k)?.seconds||0
 const name=dateLabel(k)+' · '+duration(s)
 return `<button ${k>day()?'disabled':''} title="${name}" aria-label="${name}" class="heat${s>=3600?4:s>=1500?3:s>=300?2:s?1:0}" onclick="document.getElementById('heatValue').textContent=this.title"></button>`
 }).join('')}</div>
 <div class="row"><small id="heatValue">Toca un día para ver su tiempo</small><small>Más oscuro = más tiempo</small></div></div>`
}
function achievements(){
 const g=Growth.profile(db.sessions)
 const tabs=['Misiones','Tienda','Insignias','Niveles']
 return `<div class="row"><h1>Mi progreso</h1><span class="pill">Nivel ${g.level} · ${g.xp} XP</span></div>
 <div class="sectionTabs">${tabs.map((n,i)=>`<button aria-pressed="${luaPage===i}" class="${luaPage===i?'selected':''}" onclick="openLua(${i})">${n}</button>`).join('')}</div>
 ${luaPage===0?overview(g):luaPage===1?shop(g):luaPage===2?badges(g):levels(g)}`
}
function overview(g){
 const funds=Lua.wallet(db,g)
 return `<section class="box pet"><div class="flex"><h2>Lúa · Nivel ${g.level}</h2><p>${levelNote(g)}</p>${progress(g.xp%150/1.5)}<small>${g.xp%150} / 150 XP · ${g.bonus} XP de misiones en total</small>
 <div class="tools stack">${btn(coin(funds.balance)+' Ir a la tienda','openLua(1)','','primary')}${btn('Ver '+g.unlocked+' insignias','openLua(2)','','text')}</div></div>${owl(g.level)}</section>
 <div class="pair quest"><section class="box"><h2>Misiones de hoy</h2>${missionList(g)}<small class="stack">Cada día con 5 minutos efectivos suma a tu racha.</small></section>
 <section class="box"><h2>Misiones semanales</h2>${missionList(g,true)}<small class="stack">De lunes a domingo · Tiempo efectivo acumulado</small></section></div>
 ${activity(g)}
 <details class="box"><summary>Cómo se calculan tus recompensas</summary><p>Cada minuto efectivo vale 1 XP. Las misiones añaden XP y monedas una vez por periodo. Cada 150 XP subes de nivel, sin límite. La racha sigue activa si estudiaste ayer y aún te queda el día de hoy. Al editar o borrar sesiones se recalculan los premios. Si ya gastaste las monedas, conservas los artículos y las próximas ganancias cubren la diferencia antes de volver a comprar.</p></details>`
}
function gained(session){
 const g=Growth.profile(db.sessions),old=Growth.profile(db.sessions.filter(x=>x.id!==session.id))
 const unlocked=g.medals.filter((m,i)=>m[2]>=m[3]&&old.medals[i][2]<m[3])
 const wear=Lua.items.filter(x=>x.level>old.level&&x.level<=g.level)
 const cash=g.coins-old.coins
 return `<div class="full"><div class="row"><b>+${g.xp-old.xp} XP</b>${cash?coin('+'+cash):''}<span class="pill">${g.level>old.level?'¡Nuevo nivel! ':''}Nivel ${g.level}</span></div>${progress(g.xp%150/1.5)}
 ${wear.length?'<p>Nuevo para Lúa · '+wear.map(x=>x.name).join(', ')+'</p>':''}
 ${unlocked.length?`<div class="row"><b>${unlocked.length} ${unlocked.length===1?'insignia nueva':'insignias nuevas'}</b>${btn('Ver colección','modal.close();openLua(2)','','text')}</div><small>${unlocked.filter(m=>m[5]!=='Concentración').slice(0,3).map(m=>m[0]).concat(unlocked.some(m=>m[5]==='Concentración')?['Concentración hasta '+g.peak+' %']:[]).join(' · ')}</small>`:''}</div>`
}
function themeChange(){
 const dark=document.documentElement.classList.toggle('night')
 try{localStorage.setItem('sl.theme',dark?'night':'light')}catch{}
 updateThemeButton()
}
function updateThemeButton(){
 const night=document.documentElement.classList.contains('night')
 $('theme').setAttribute('aria-label',night?'Modo claro':'Modo oscuro')
 $('theme').title=$('theme').getAttribute('aria-label')
 $('theme').innerHTML=icon(night?'sun':'moon')
}
