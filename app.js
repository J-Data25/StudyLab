'use strict'
const {day,shift,monday,net,stats,clock}=SL
const valid=d=>SL.valid(d)&&Agenda.validate(d)
const $=id=>document.getElementById(id)
const html=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const paths={
 more:'M5 11a1 1 0 1 0 .1 0M12 11a1 1 0 1 0 .1 0M19 11a1 1 0 1 0 .1 0',
 moon:'M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z',sun:'M12 7a5 5 0 1 0 .1 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',
 pdf:'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6M9 16h6',
 home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 clock:'M12 3a9 9 0 1 0 .1 0M12 7v5l4 2',
 chart:'M4 20V10m8 10V4m8 16v-7',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 history:'M3 5v5h5M3 10a9 9 0 1 1 1 7M12 7v5l3 2',
 files:'M3 15v5h18v-5M12 3v12m-5-5 5 5 5-5',
 plus:'M12 4v16M4 12h16',play:'M6 4v16l13-8Z',pause:'M8 5v14M16 5v14',
 target:'M12 2a10 10 0 1 0 .1 0M12 7a5 5 0 1 0 .1 0M12 12h.1',
 check:'M4 12l5 5L20 6',edit:'M4 16L17 3l4 4L8 20l-5 1Z M14 6l4 4',
 close:'M5 5l14 14M19 5L5 19',calendar:'M3 5h18v16H3zM7 3v5m10-5v5M3 11h18',
 code:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
 db:'M3 6C3 1 21 1 21 6S3 11 3 6V18C3 23 21 23 21 18V6M3 12c0 5 18 5 18 0',
 bolt:'M14 2L4 14h7l-1 8 10-13h-7Z'
}
const icon=k=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const colors=['#6549d5','#147e73','#c46a29','#4071c7','#c44c7f','#5b7c37']
const color=i=>'--tone:'+colors[i%6]+';--pale:'+colors[i%6]+'18'
const mark=(k,i)=>`<span class="mark" style="${color(i)}">${icon(k)}</span>`
const btn=(title,fn,k='',cls='outline')=>`<button type="button" class="${cls}" onclick="${fn}">${k?icon(k):''}${title}</button>`
const pct=x=>x==null?'—':Math.round(x)+' %'
function exactTime(n){return duration(n)+(n>=60&&n%60?" "+n%60+" s":"")}
function duration(n){
  if(n<60)return n?n+' s':'0 min'
  const m=Math.floor(n/60),h=Math.floor(m/60)
  return h?h+' h'+(m%60?' '+m%60+' min':''):m+' min'
}
const dateLabel=(d,opts={day:'numeric',month:'short'})=>new Date(d+'T12:00:00').toLocaleDateString('es-ES',opts)
const progress=(p,i=0)=>`<div class="track" style="${color(i)}"><i style="width:${Math.max(0,Math.min(p,100))}%"></i></div>`
const KEY=baseKey,TKEY=KEY+'.timer'
const initial=()=>({version:1,subjects:['Asignatura'],goal:36000,sessions:[]})
let db=initial(),timer=null,storageIssue=false,raw=null
try{
  raw=localStorage.getItem(KEY)
  if(raw){const d=JSON.parse(raw);if(!valid(d))throw Error();db=d}
 }catch{storageIssue=true}
let timerWarning=false
if(!storageIssue){
 try{
  timer=JSON.parse(localStorage.getItem(TKEY))
  if(timer!==null){
   if(raw===null&&typeof timer?.subject==='string'&&timer.subject.trim()&&timer.subject.length<=40)db.subjects=[timer.subject]
   if(!timer||typeof timer.id!=='string'||!/^[a-z0-9-]{1,60}$/i.test(timer.id)||
    !db.subjects.includes(timer.subject)||typeof timer.topic!=='string'||!timer.topic.trim()||timer.topic.length>100||
    typeof timer.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(timer.date)||shift(timer.date,0)!==timer.date||
    !['focus','pause','lost'].includes(timer.mode)||!Number.isSafeInteger(timer.stamp)||timer.stamp<=0||
    !['total','pause','lost','interruptions','target'].every(k=>Number.isSafeInteger(timer[k])&&timer[k]>=0)||net(timer)<0)throw Error()
   if(db.sessions.some(x=>x.id===timer.id)){localStorage.removeItem(TKEY);timer=null}
  }
 }catch{
  timer=null;timerWarning=true
  try{
   const broken=localStorage.getItem(TKEY)
   if(broken!==null){localStorage.setItem(TKEY+'.recovery',broken);localStorage.removeItem(TKEY)}
  }catch{storageIssue=true}
 }
}
let demo=false,tab=0,subject='',range='week',page=0,messageTimeout
const modal=$('modal')
function toast(s){$('toast').textContent=s;clearTimeout(messageTimeout);messageTimeout=setTimeout(()=>$('toast').textContent='',4200)}
function warn(s){if(modal.open&&$('err'))$('err').textContent=s;else toast(s);return false}
function save(next,recover=false){
  if(demo)return warn('Sal del ejemplo para guardar.')
  if((storageIssue&&!recover)||!valid(next))return warn('No se pudo guardar. Revisa los datos y el almacenamiento.')
  try{
    if(raw!==localStorage.getItem(KEY))return warn('Hay cambios en otra pestaña. Recarga antes de guardar.')
    const value=JSON.stringify(next)
    if(recover&&storageIssue&&raw!==null)localStorage.setItem(KEY+'.recovery.'+Date.now(),raw)
    localStorage.setItem(KEY,value)
    if(!storageIssue)snapshotBefore(raw)
    if(recover)storageIssue=false
    raw=value;db=next;queueCloud();return true
  }catch{return warn('No se pudo guardar. Comprueba el espacio disponible.')}
}
function sample(){
  let d=initial()
  d.subjects=['Matemáticas','Historia','Biología','Lengua']
  for(let i=0;i<35;i++)for(let j=0;j<(i%4===2?1:2);j++){
    const a=(i+j)%4
    d.sessions.push({id:'demo'+i+'-'+j,subject:d.subjects[a],topic:['Fracciones','Edad Media','La célula','Literatura'][a],
      date:shift(day(),-i),total:(45+((i*17+j*29)%50))*60,pause:300,lost:60*(1+i%9),interruptions:i%3+1,questions:10,right:6+(i+j)%5,note:''})
  }
  d.plans=[{subject:d.subjects[0],topic:'Fracciones',start:shift(day(),-2),end:shift(day(),3),minutes:200},{subject:d.subjects[1],topic:'Edad Media',start:day(),end:shift(day(),6),minutes:300}]
  d.deck=[{front:'¿Qué representa el denominador?',back:'El número de partes iguales de la unidad.',source:'Matemáticas',due:day(),step:0}]
  return d
}
function toggleDemo(){demoRoom={};selectedDay="";tryOn={};preview='';onlyMine=false;demo=!demo;subject='';page=0;range=demo?'seven':'week';go(0)}
function go(n){syncExamTime(n);if(tab===5&&n!==5)stopVoice();tab=n;page=0;render();scrollTo(0,0)}
const sorted=()=>db.sessions.slice().sort((a,b)=>b.date.localeCompare(a.date))
const selectOptions=(v,all=false)=>(all?'<option value="">Todas las asignaturas</option>':'')+db.subjects.map(s=>`<option ${v===s?'selected':''}>${html(s)}</option>`).join('')
const periods={week:'Esta semana',previous:'Semana pasada',seven:'Últimos 7 días',month:'Últimos 30 días',all:'Todo el historial'}
function filters(){
 return `<div class="tools stack"><select aria-label="Periodo" onchange="range=this.value;page=0;render()">${Object.entries(periods).map(([v,n])=>`<option value="${v}" ${range===v?'selected':''}>${n}</option>`).join('')}</select><select aria-label="Asignatura" onchange="subject=this.value;page=0;render()">${selectOptions(subject,true)}</select></div>`
}
function subset(data=sorted()){
 const start={previous:shift(monday(day()),-7),week:monday(day()),seven:shift(day(),-6),month:shift(day(),-29),all:''}[range]
 return data.filter(s=>s.date>=start&&(range!=='previous'||s.date<monday(day()))&&(!subject||s.subject===subject))
}
function metric(i,k,label,value,sub){
 return `<div class="box metric"><div class="tools">${mark(k,i)}${label}</div><strong>${value}</strong><small>${sub}</small></div>`
}
function cards(a){
 return '<div class="cards">'+metric(0,'clock','Tiempo efectivo',duration(a.focus),duration(a.total)+' en total')+
 metric(1,'target','Concentración',pct(a.concentration),duration(a.lost)+' de distracción')+
 metric(2,'book','Sesiones',a.count,a.days+(a.days===1?' día de estudio':' días de estudio'))+
 metric(3,'check','Aciertos',pct(a.accuracy),a.questions?a.right+' de '+a.questions+' preguntas':'Sin ejercicios evaluados')+'</div>'
}
function graph(list,start){
 const keys=Array.from({length:7},(_,i)=>shift(start,i))
 const values=keys.map(d=>stats(list.filter(s=>s.date===d)).focus)
 const top=Math.max(2,Math.ceil(Math.max(...values)/7200)*2)
 return `<div class="box"><div class="row"><h2>Actividad diaria</h2><span class="muted">${dateLabel(start)} – ${dateLabel(keys[6])}</span></div>
 <small>Toca un día para ver sus sesiones</small>
 <div class="chart"><div class="axis">${[4,3,2,1,0].map(i=>'<span>'+String(top*i/4).replace('.',',')+' h</span>').join('')}</div>
 <div class="bars">${keys.map((d,i)=>`<button type="button" onclick="activityDay('${d}')" class="barcol ${d===day()?'today':''}" title="${dateLabel(d)} · ${duration(values[i])}"><b>${values[i]?duration(values[i]).replaceAll(' ','').replace('min','m'):''}</b><i style="height:${values[i]*100/(top*3600)}%"></i><span>${['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'][(new Date(d+'T12:00').getDay()+6)%7]}</span></button>`).join('')}</div></div></div>`
}
function groups(list){
 return db.subjects.map((s,i)=>({s,i,...stats(list.filter(a=>a.subject===s))})).sort((a,b)=>b.focus-a.focus)
}
function subjects(list,manage=false){
 const total=stats(list).focus
 let rows=groups(list)
 if(!manage)rows=rows.filter((x,i)=>x.focus||(!total&&i<4)).slice(0,5)
 return `<div class="box"><div class="row"><h2>${manage?'Tiempo acumulado':'Por asignatura'}</h2>${manage?'':btn('Ver todas','go(4)','','text')}</div>
 ${rows.map(x=>`<div class="line row">${mark(['db','code','chart','book'][x.i%4],x.i)}<div class="flex"><div class="row"><b>${html(x.s)}</b><span style="white-space:nowrap">${duration(x.focus)}</span></div>${progress(100*x.focus/(total||1),x.i)}</div>${manage&&!demo?btn('Editar','editSubject('+x.i+')','','text'):''}</div>`).join('')}</div>`
}
function sessions(list,short=false){
 const rows=short?list.slice(0,4):list.slice(page*12,page*12+12)
 return `<section class="box stack"><div class="row"><h2>${short?'Últimas sesiones':'Sesiones · '+list.length}</h2>${short?btn('Ver historial','range=&quot;all&quot;;subject=&quot;&quot;;go(3)','','text'):btn('CSV','csv()','files','text')}</div>
 ${rows.map(s=>`<div class="line row">${mark('book',db.subjects.indexOf(s.subject))}<div class="flex"><b>${html(s.topic)}</b><small>${html(s.subject)} · ${dateLabel(s.date,{day:'numeric',month:'short',year:'numeric'})}</small>${short?'':`<small>Pausas ${duration(s.pause)} · ${s.interruptions} ${s.interruptions===1?"distracción":"distracciones"} (${duration(s.lost)}) · Aciertos ${s.questions?s.right+'/'+s.questions:'—'}</small><p style="white-space:pre-wrap">${html(s.note)}</p>`}</div><b>${duration(net(s))}</b>${demo?'':btn('Editar',`entry('${s.id}')`,'','text')}</div>`).join('')||'<div class="empty">Aún no hay sesiones en este periodo.</div>'}
 ${!short&&list.length>12?`<div class="row stack">${page?btn('Anterior','page--;render()'):''}<span>${page+1} / ${Math.ceil(list.length/12)}</span>${(page+1)*12<list.length?btn('Siguiente','page++;render()'):''}</div>`:''}</section>`
}
function home(){
 const start=demo?shift(day(),-6):monday(day()),list=sorted().filter(s=>s.date>=start),a=stats(list)
 return `<div class="row"><h1>Resumen</h1>${btn('Inicio','go(0)','home','text')}</div>
 <div class="stack">${weeklyGoal(stats(db.sessions.filter(x=>x.date>=monday(day()))))}</div>${planBanner()}
 <div class="row stack"><h2>${demo?'Últimos siete días':'Esta semana'}</h2>${btn('Ver análisis','go(2)','chart','text')}</div>
 ${cards(a)}
 ${demo?"":studyBanner()}
 <div class="pair">${graph(list,start)}${subjects(list)}</div>
 ${!list.length&&db.sessions.length===0?'<div class="box stack row"><p>¿Quieres ver cómo funciona el panel?</p>'+btn('Ver ejemplo','toggleDemo()','chart','text')+'</div>':sessions(sorted(),true)}`
}
function trends(list){
 const weeks=new Map()
 for(const s of list){
   const key=monday(s.date)
   if(!weeks.has(key))weeks.set(key,[])
   weeks.get(key).push(s)
 }
 if(weeks.size<2)return ''
 const rows=[...weeks].map(([key,v])=>({key,...stats(v)}))
 const max=Math.max(...rows.map(r=>r.focus))
 return `<section class="box stack"><h2>Evolución por semana</h2><small>Semanas con actividad dentro del periodo elegido. La primera y la última pueden estar incompletas.</small>
 ${rows.map(r=>`<div class="line"><div class="row"><b>${dateLabel(r.key)} – ${dateLabel(shift(r.key,6),{day:'numeric',month:'short',year:'numeric'})}</b><span>${duration(r.focus)}</span></div>${progress(100*r.focus/max)}<small>Concentración ${pct(r.concentration)} · Aciertos ${pct(r.accuracy)} · ${r.questions} preguntas</small></div>`).join('')}</section>`
}
function analytics(){
 const list=subset(),a=stats(list),rows=groups(list).filter(x=>x.count)
 const topics=new Map()
 for(const s of list){
  const k=s.subject+' · '+s.topic
  if(!topics.has(k))topics.set(k,[])
  topics.get(k).push(s)
 }
 const weak=[...topics].map(([name,ls])=>({name,...stats(ls)})).filter(x=>x.questions>=5).sort((a,b)=>a.accuracy-b.accuracy)[0]
 return `<div class="row"><h1>Análisis</h1>${btn('Exportar CSV','csv()','files')}</div>${filters()}${cards(a)}
 <section class="box stack"><h2>Comparativa por asignatura</h2>
 ${rows.length?`<div class="scroll"><table><thead><tr>${['Asignatura','Sesiones','Tiempo total','Efectivo','Concentración','Aciertos','Resultado'].map(t=>'<th>'+t+'</th>').join('')}</tr></thead><tbody>${rows.map(x=>`<tr><td>${html(x.s)}</td><td>${x.count}</td><td>${duration(x.total)}</td><td>${duration(x.focus)}</td><td>${pct(x.concentration)}</td><td>${x.questions?x.right+'/'+x.questions:'—'}</td><td>${pct(x.accuracy)}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Sin sesiones. Prueba otro periodo o registra tu primera sesión.</div>'}
 </section><div class="pair"><div class="box"><h2>Distribución del tiempo</h2>
 ${[['Estudio efectivo',a.focus],['Descansos',a.pause],['Distracciones',a.lost]].map(([l,v],i)=>`<div class="stack"><div class="row"><span>${l}</span><b>${duration(v)}</b></div>${progress(v*100/(a.total||1),i)}</div>`).join('')}</div>
 <div class="box"><h2>Para tu próximo repaso</h2><p class="stack">${weak?`<b>${html(weak.name)}</b><br>${weak.right} de ${weak.questions} aciertos (${pct(weak.accuracy)}). ${weak.right===weak.questions?'Has acertado todo. Prueba ejercicios nuevos.':'Es el porcentaje más bajo entre los temas con cinco o más preguntas. Revisa los errores con ejercicios similares.'}`:'Registra al menos cinco preguntas de un mismo tema para ver una sugerencia de repaso.'}</p></div></div>
 ${trends(list)}<div class="box stack"><h2>Por tema</h2>${[...topics].map(([name,ls])=>{let x=stats(ls);return `<div class="line row"><div class="flex">${html(name)}<small>${x.count} ${x.count===1?"sesión":"sesiones"} · ${x.questions} preguntas · ${pct(x.accuracy)} de aciertos</small></div><b>${duration(x.focus)}</b></div>`}).join('')||'<p class="muted">Los temas aparecerán al guardar sesiones.</p>'}
 <details><summary>Cómo se calculan los indicadores</summary><p>El tiempo efectivo descuenta pausas y distracciones. La concentración divide el tiempo efectivo entre el tiempo sin pausas. Los aciertos se calculan sobre todas las preguntas registradas, sin promediar porcentajes. Un guion indica que faltan datos. La dificultad de los ejercicios puede variar.</p></details></div>`
}
function render(){
 if(tab!==1||!timer)quiet=false
 document.body.classList.toggle('quiet',quiet)
 updateThemeButton()
 $('profileBtn').hidden=demo;$('profileBtn').innerHTML=avatarOf(db)+" <span>"+"Mi perfil"+"</span>"
 const real=db
 if(demo)db={...sample(),closet:tryOn,room:demoRoom}
 document.body.classList.toggle('landing',tab===0)
 $('nav').innerHTML=navigation()
 $('backup').innerHTML=icon('files')
 $('notice').innerHTML=storageIssue?'<div class="banner">Almacenamiento no disponible o datos incompatibles. No se guardarán cambios. Revisa los permisos del navegador.</div>':demo?'<div class="row banner">Ejemplo · Datos simulados'+btn('Volver a mis datos','toggleDemo()','','text')+'</div>':timer&&tab!==1&&tab!==0?'<div class="row banner">Sesión abierta · '+html(timer.subject)+btn('Continuar','go(1)','','text')+'</div>':''
 $('app').innerHTML=[simpleHome,study,analytics,()=>'<div class="row"><h1>Historial</h1>'+(demo?'':btn('Añadir sesión','entry()','plus','primary'))+'</div>'+filters()+sessions(subset()),()=>'<div class="row"><h1>Asignaturas</h1>'+(demo?'':btn('Nueva','editSubject()','plus','primary'))+'</div><div class="stack">'+subjects(sorted(),true)+'</div>',notebook,achievements,planView,home,playerProfile][tab]()
 db=real
 trackPilot();tick()
}
function popup(title,body,action,label='Guardar'){
 modal.innerHTML=`<div class="row"><h2>${title}</h2>${btn('Cerrar','modal.close()','close','text')}</div><form id="form"><div class="formgrid">${body}</div><p class="error" id="err" role="alert"></p>${action?'<button class="primary stack" style="width:100%">'+label+'</button>':''}</form>`
 $('form').onsubmit=e=>{e.preventDefault();if(action)action(Object.fromEntries(new FormData(e.target)))}
 if(!modal.open)modal.showModal()
}
const field=(label,key,value,attrs='',full='')=>`<label class="${full}">${label}<input name="${key}" value="${html(value)}" ${attrs}></label>`
const num=(label,key,value,max=99999)=>field(label,key,value,'type="number" min="0" max="'+max+'" required')
const pick=s=>`<label>Asignatura<select name="subject">${selectOptions(s)}</select></label>`
const topicInput=t=>field('Tema','topic',t,'maxlength="100" placeholder="Nombre del tema" required','full')
function editSubject(i){
 if(i==null&&replaceableSubject())i=0
 const old=db.subjects[i]
 popup(old?'Editar asignatura':'Nueva asignatura',field('Nombre','name',old,'maxlength="40" required','full')+(old?btn('Eliminar','removeSubject('+i+')','','text danger'):''),
 f=>{
   const name=f.name.trim()
   if(!name||db.subjects.some((x,j)=>j!==i&&x.toLowerCase()===name.toLowerCase()))return warn('Usa un nombre único.')
   if(!timerFresh())return
   if(timer&&timer.subject===old)return warn('Finaliza primero la sesión en curso.')
   const subjects=[...db.subjects];subjects[i??subjects.length]=name
   if(save({...db,subjects,plans:(db.plans||[]).map(x=>x.subject===old?{...x,subject:name}:x),sessions:db.sessions.map(x=>x.subject===old?{...x,subject:name}:x)})){
    if(subject===old)subject=name
    if(examSubject===old)examSubject=name
    if(quiz&&quiz.subject===old)quiz.subject=name
    modal.close();render()
   }
 })
}
function removeSubject(i){
 if(!timerFresh())return
 const s=db.subjects[i]
 if(db.plans?.some(x=>x.subject===s))return warn("Quita primero las metas de esta asignatura en Mi plan.")
 if(db.subjects.length<2||db.sessions.some(x=>x.subject===s)||timer?.subject===s)return warn('Conserva al menos una asignatura. Solo se pueden eliminar las que no tienen sesiones.')
 if(confirm('¿Eliminar '+s+'?')&&save({...db,subjects:db.subjects.filter(x=>x!==s)})){subject='';modal.close();render()}
}
function goal(){
 popup('Objetivo semanal',field('Horas efectivas de lunes a domingo','hours',db.goal/3600,'type="number" min="0.5" step="0.5" max="168" required','full'),f=>{
   if(save({...db,goal:Math.round(f.hours*3600)})){modal.close();render()}
 })
}
const asMinutes=n=>Number((n/60).toFixed(4))
function entry(id='',fromTimer=false,preset=null){
 const current=db.sessions.find(x=>x.id===id)
 let x=preset||current||(fromTimer?timer:{subject:subject||db.subjects[0],date:day(),total:1500,pause:0,lost:0,interruptions:0})
 const long=x.total>86400
 const adjustment=long?'<p class="full banner">Sesión de más de un día. Revisa los minutos antes de guardar. Se admiten hasta 24 horas sin pausas y hasta 30 días en total.</p>':''
 const time=(label,k)=>field(label,k,asMinutes(x[k]),'type="number" step="any" min="0" max="'+(long&&k!=='lost'?43200:1440)+'" required')
 popup(current?'Editar sesión':fromTimer?'Finalizar sesión':'Añadir sesión',
 adjustment+pick(x.subject)+field('Fecha','date',x.date,'type="date" max="'+day()+'" required')+topicInput(x.topic)+
 '<small class="full">El total incluye pausas y distracciones. Puedes ajustar los tiempos en minutos.</small>'+
 time('Total (min)','total')+time('Pausas (min)','pause')+time('Distracción (min)','lost')+num('N.º de distracciones','interruptions',x.interruptions)+
 '<b class="full" id="estimate"></b>'+num('Preguntas realizadas','questions',x.questions||0)+num('Aciertos','right',x.right||0)+
 `<label class="full">Notas y dudas (opcional)<textarea name="note" maxlength="600" placeholder="¿Qué quieres repasar?">${html(x.note)}</textarea></label>`+
 (id&&!preset?.examResult?btn('Eliminar sesión',`removeEntry('${id}')`,'','danger text'):''),
 f=>{
  const s={...f,id:id||(fromTimer?timer.id:crypto.randomUUID()),topic:f.topic.trim(),note:f.note.trim()}
  for(const k of ['total','pause','lost'])s[k]=Math.round(60*f[k])
  for(const k of ['questions','right','interruptions'])s[k]=Number(f[k])
  if(!s.topic)return warn('Escribe un tema.')
  if(net(s)<=0)return warn('El tiempo efectivo debe ser positivo. Revisa las pausas y distracciones.')
  if(s.total-s.pause>86400)return warn('Revisa el tiempo sin pausas. El máximo es de 24 horas.')
  if(s.right>s.questions)return warn('Los aciertos no pueden superar las preguntas.')
  if(fromTimer&&!timerFresh())return
  if(save({...db,sessions:[s,...db.sessions.filter(y=>y.id!==s.id)]})){
    if(fromTimer)setTimer(null)
    if(preset?.examResult&&quiz)quiz.saved=true
    modal.close();subject='';range='all';go(3);if(!current)celebrate(s);else toast('Sesión actualizada')
  }
 },'Guardar sesión')
 const estimate=()=>{
   const f=Object.fromEntries(new FormData($('form')))
   const n=Math.round(f.total*60)-Math.round(f.pause*60)-Math.round(f.lost*60)
   $('estimate').textContent=n>0?'Tiempo efectivo · '+exactTime(n):'Revisa los tiempos'
 }
 $('form').oninput=estimate;estimate()
}
function removeEntry(id){
 if(confirm('¿Eliminar esta sesión del historial?')&&save({...db,sessions:db.sessions.filter(s=>s.id!==id)})){modal.close();page=0;render()}
}
function timerFresh(){
 try{if(JSON.stringify(timer)===JSON.stringify(JSON.parse(localStorage.getItem(TKEY))))return true}catch{}
 return warn('La sesión ha cambiado en otra pestaña. Recarga para continuar.')
}
function setTimer(t){
 try{
   if(storageIssue||!timerFresh())return false
   if(raw!==localStorage.getItem(KEY))return warn('Recarga para sincronizar los datos.')
   if(t)localStorage.setItem(TKEY,JSON.stringify(t));else localStorage.removeItem(TKEY)
   timer=t;render();return true
 }catch{return warn('No se pudo actualizar el reloj. Comprueba el almacenamiento del navegador.')}
}
function study(){
 if(demo)return '<div class="box empty">El cronómetro está disponible con tus propios datos.'+btn('Salir del ejemplo','toggleDemo()')+'</div>'
 if(!timer)return `<div class="hero"><div class="eyebrow">${icon('clock')} Cronómetro</div><h1>Prepara tu sesión</h1><p>El reloj sigue en marcha aunque cambies de pestaña.</p></div>
 <div class="box stack" style="max-width:680px;margin-inline:auto"><h2>¿Qué vas a estudiar?</h2>
 <form onsubmit="startStudy(event)"><div class="formgrid">${pick(subject)}<label>Meta de concentración<select name="target"><option value="25">25 minutos</option><option value="45">45 minutos</option><option value="60">60 minutos</option><option value="90">90 minutos</option><option value="0">Sin límite</option></select></label>${topicInput('')}</div>
 <div class="tools stack"><button class="primary">${icon('play')} Iniciar cronómetro</button>${btn('Nueva asignatura','editSubject()','plus','text')}</div></form></div>`
 const active=timer.mode==='focus'
 return `<div class="box timer"><div class="tools">${btn(quiet?'Salir del modo concentración':'Modo concentración','quietToggle()',quiet?'close':'moon','text')}<span class="pill">${html(timer.subject)}</span></div><h1 style="overflow-wrap:anywhere">${html(timer.topic)}</h1>
 <div class="dial" id="dial"><div><span>${({focus:'Estudiando',pause:'En pausa',lost:'Distracción'})[timer.mode]}</span><strong id="watch"></strong><small id="target"></small></div></div>
 <p class="muted" id="breaks"></p><div class="tools stack">
 ${active?btn('Pausar','switchMode(&quot;pause&quot;)','pause')+btn('Me he distraído','switchMode(&quot;lost&quot;)','bolt'):btn('Retomar estudio','switchMode(&quot;focus&quot;)','play','primary')}
 ${btn('Finalizar','finish()','check','dark')}</div><div class="tools stack">${btn('Descartar sesión','discard()','','danger text')}</div></div>`
}
function startStudy(e){
 e.preventDefault()
 const f=Object.fromEntries(new FormData(e.target))
 if(!f.topic.trim())return toast('Escribe el tema de estudio.')
 setTimer({id:crypto.randomUUID(),date:day(),subject:f.subject,topic:f.topic.trim(),target:f.target*60,stamp:Date.now(),mode:'focus',total:0,pause:0,lost:0,interruptions:0})
}
function switchMode(mode){
 const now=Date.now()
 return setTimer({...timer,...clock(timer,now),mode,stamp:timer.stamp+Math.max(0,Math.floor((now-timer.stamp)/1000))*1000,interruptions:timer.interruptions+(mode==='lost'?1:0)})
}
function discard(){if(confirm('¿Descartar esta sesión sin guardarla?'))setTimer(null)}
function finish(){if(switchMode('pause'))entry('',true)}
function tick(){
 if(!timer||!$('watch'))return
 const t=clock(timer,Date.now()),n=net(t),goal=timer.target
 $('watch').textContent=[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(s=>String(s).padStart(2,'0')).join(':')
 $('target').textContent=goal?(n>=goal?'¡Meta alcanzada!':'Meta · '+duration(goal)):'Tiempo efectivo'
 $('dial').style.setProperty('--progress',goal?Math.min(100,n*100/goal)+'%':'100%')
 $('breaks').textContent='Total '+exactTime(t.total)+' · Pausas '+exactTime(t.pause)+' · Distracciones '+timer.interruptions+' ('+exactTime(t.lost)+')'
}
setInterval(()=>{if(timer&&tab===1&&!document.hidden)tick()},1000)
function download(name,body,type){
 if(window.StudyAndroid){window.StudyAndroid.exportText(name,body);return}
 const url=URL.createObjectURL(new Blob([body],{type})),a=document.createElement('a')
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function csv(){
 const list=demo?subset(sample().sessions):subset()
 if(!list.length)return toast('No hay sesiones en este periodo.')
 const cell=v=>'"'+(/^[\s]*[=+@-]/.test(String(v))?"'":'')+String(v).replaceAll('"','""')+'"'
 const rows=[['fecha','asignatura','tema','total_s','pausas_s','distraccion_s','efectivo_s','interrupciones','preguntas','aciertos','notas'],...list.map(s=>[s.date,s.subject,s.topic,s.total,s.pause,s.lost,net(s),s.interruptions,s.questions,s.right,s.note])]
 download('StudyLab-'+(demo?'ejemplo-':'')+day()+'.csv','\ufeff'+rows.map(row=>row.map(cell).join(';')).join('\r\n'),'text/csv;charset=utf-8')
}
function files(){
 if(demo)return popup('Mis datos','<p class="full">Estás viendo datos de ejemplo. Sal para gestionar tus copias.</p>'+btn('Salir del ejemplo','modal.close();toggleDemo()'))
 popup('Mis datos',`<p class="full">El historial, las metas y las tarjetas con fragmentos de apuntes se guardan en este dispositivo. Para cambiar de dispositivo o antes de borrar los datos del navegador, descarga una copia JSON. La sesión en curso queda fuera de la copia.</p>
 ${btn('Descargar copia','backupJSON()','files','primary')}${btn('Restaurar copia',"$('importer').click()")}
 ${btn('Copias automáticas','backups()','history')}${btn('Privacidad y uso','privacy()','book')}
 <input hidden type="file" id="importer"  accept=".json" onchange="restore(this.files[0])">
 <p class="full muted">Para analizar sesiones en Excel o Python, abre Análisis, elige el periodo y exporta el CSV. Las duraciones se expresan en segundos.</p>
 ${btn(demo?'Salir del ejemplo':'Ver ejemplo','modal.close();toggleDemo()','chart','text')}`)
}
function backupJSON(){
 if(demo)return warn('Sal del ejemplo para descargar tus datos.')
 if(storageIssue)return warn('No se pueden leer los datos.')
 download('StudyLab-'+day()+'.json',JSON.stringify(db,null,2),'application/json')
}
async function restore(file){
 if(!file)return
 if(quiz&&!quiz.saved)return warn('Guarda o cierra el examen antes de restaurar.')
 if(timer||demo||!timerFresh())return warn('Cierra la sesión o sal del ejemplo antes de restaurar.')
 try{
  const next=JSON.parse(await file.text())
  if(!valid(next)||!Nest.validBackup(next,day()))throw Error()
  if(timer||!timerFresh())return warn('Hay una sesión abierta. Finalízala antes de restaurar.')
  if(confirm((storageIssue?'Se conservará el registro dañado en el dispositivo. ':'')+'La copia contiene '+next.sessions.length+' sesiones. ¿Reemplazar los datos actuales?')&&save(next,true)){
    stopVoice();quiz=null;examSubject='';subject='';range='week';modal.close();go(0);toast('Copia restaurada')
  }
 }catch{warn('La copia no tiene un formato válido de StudyLab.')}
}
window.addEventListener('storage',e=>{if([KEY,TKEY,null].includes(e.key))toast('Hay cambios en otra pestaña. Recarga antes de continuar.')})
render()

if(accountId)launchAccount()
else if(raw===null&&!storageIssue&&!timer&&!timerWarning)profileWelcome()
if(timerWarning)toast('No se pudo reanudar el reloj. El historial sigue guardado.')
setInterval(checkStudyTime,30000)
