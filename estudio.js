'use strict'
let selectedDay='',reportIndex=0,quiet=false
function smartStart(g){
 const due=queue().filter(c=>c.due<=day()).length
 const plan=Agenda.schedule(db,day()).find(x=>x.block)
 const weak=Pulse.week(db,day()).weak
 const remain=Math.max(0,300-g.today.seconds)
 let title=remain?'Tu momento de estudiar':'¡Racha conseguida!'
 let desc=remain?'Suma '+duration(remain)+' de estudio efectivo para '+(g.streak?'mantener':'iniciar')+' tu racha.':'Hoy llevas '+duration(g.today.seconds)+' de estudio efectivo. ¿Seguimos?'
 let action='go(1)',label='Empezar sesión',symbol='play'
 if(timer&&!demo){
  title='Tu sesión sigue abierta';desc=timer.subject+' · '+timer.topic;label='Volver a la sesión'
 }else if(plan){
  title=plan.topic;desc=plan.subject+' · Hoy te quedan '+duration(plan.block)+'. Fecha límite el '+dateLabel(plan.end)+'.'
  action='beginBlock('+plan.index+')';label='Empezar · '+duration(Math.min(plan.block,1500))
 }else if(due){
  title=due===1?'Una tarjeta para hoy':due+' tarjetas para hoy';desc='Intenta recordar la respuesta antes de verla. Lúa programará tu siguiente repaso.'
  action='reviewCard()';label='Repasar ahora';symbol='book'
 }else if(weak){
  title='Refuerza '+weak.topic;desc=weak.subject+' · '+weak.right+' de '+weak.questions+' aciertos en los últimos 7 días. Practica 15 minutos.'
  label='Practicar · 15 min';action='practiceWeak()'
 }
 return `<section class="adventure dawn"><div class="intro"><div class="eyebrow">${icon('calendar')}${dateLabel(day(),{weekday:'long',day:'numeric',month:'long'})}</div>
 <h1>${html(title)}</h1><p>${html(desc)}</p><div class="tools">${demo?btn('Explorar mi plan','go(7)','calendar','dark'):btn(label,action,symbol,'dark')+btn('Añadir sesión','entry()','plus')}</div></div>
 ${owl(g.level)}</section>`
}
function practiceWeak(){
 const x=Pulse.week(db,day()).weak
 if(x&&!timer&&!demo)startBlock(x,900)
}
function startBlock(p,target){
 if(setTimer({id:crypto.randomUUID(),date:day(),subject:p.subject,topic:p.topic,target,stamp:Date.now(),mode:'focus',total:0,pause:0,lost:0,interruptions:0}))go(1)
}
function weeklyGoal(s){
 const ratio=Math.min(100,s.focus*100/db.goal)
 return `<section class="box pace"><div class="row"><h2>Meta semanal</h2>${demo?'':btn('Cambiar','goal()','edit','text')}</div>
 <div class="paceBody"><div class="orbit" style="--pct:${ratio}%"><b>${Math.floor(ratio)} %</b></div><div><b>${duration(s.focus)}</b><small>de ${duration(db.goal)} efectivos</small><small>${ratio>=100?'¡Meta alcanzada!':'Faltan '+duration(Math.ceil((db.goal-s.focus)/60)*60)}</small></div></div>
 ${btn('Informe de 7 días','openReport()','chart','outline')}</section>`
}
function seeDate(date){
 selectedDay=date
 if(tab!==7)go(7);else render()
 $('monthView').scrollIntoView({block:'start'})
}
function calendarView(){
 const today=day(),d=selectedDay||today,m=Pulse.month(d),events=Pulse.index(db,today)
 const picked=events.get(d)||{sessions:[],seconds:0,reviews:[],ends:[]}
 const pretty=k=>dateLabel(k,{day:'numeric',month:'long',year:'numeric'})
 const monthLabel=dateLabel(d,{month:'long',year:'numeric'})
 const jump=(title,date)=>btn(title,"seeDate('"+date+"')",'','text')
 return `<section id="monthView" class="box stack"><div class="row"><h2>Calendario</h2>${jump('Hoy',today)}</div><div class="monthPair">
 <div><div class="row"><button aria-label="Mes anterior" onclick="seeDate('${m.previous}')">‹</button><b >${monthLabel[0].toUpperCase()+monthLabel.slice(1)}</b><button aria-label="Mes siguiente" onclick="seeDate('${m.next}')">›</button></div>
 <div class="dates">${['L','M','X','J','V','S','D'].map(x=>'<small>'+x+'</small>').join('')}${'<span></span>'.repeat(m.gap)}
 ${m.days.map(date=>{
 const e=events.get(date),amount=e?.seconds||0
 const info=[pretty(date),duration(amount),e?.ends.length?e.ends.length+(e.ends.length===1?' meta':' metas'):'',e?.reviews.length?e.reviews.length+(e.reviews.length===1?' tarjeta':' tarjetas'):''].filter(Boolean).join(' · ')
 return `<button class="dateCell ${amount>=3600?'high':amount?'some':''}" ${date===today?'aria-current="date"':''} aria-label="${info}" aria-pressed="${date===d}" onclick="seeDate('${date}')">${Number(date.slice(-2))}<span>${e?.ends.length?'<i></i>':''}${e?.reviews.length?'<i class="teal"></i>':''}</span></button>`
 }).join('')}</div>
 <div class="keys"><span><i></i> Meta</span><span><i class="teal"></i> Repaso</span><span><i class="lilac"></i> Estudio</span></div></div>
 <div class="dateInfo" aria-live="polite"><b>${pretty(d)}</b><h2>${duration(picked.seconds)} efectivos</h2>
 ${picked.ends.map(p=>`<div class="line"><small>Fecha límite · ${html(p.subject)}</small><b>${html(p.topic)}</b><small>${p.remaining?duration(p.remaining)+' pendientes':'✓ Completado'}</small></div>`).join('')}
 ${picked.reviews.length?'<div class="line"><b>Tarjetas · '+picked.reviews.length+'</b><small>'+html([...new Set(picked.reviews.map(c=>c.source))].slice(0,3).join(' · '))+'</small>'+(d===today&&!demo?btn('Repasar','reviewCard()','book','text'):'')+'</div>':''}
 ${picked.sessions.map(s=>`<div class="line row"><div class="flex"><small>${html(s.subject)} · ${duration(net(s))}</small><b>${html(s.topic)}</b></div>${demo?'':btn('Editar',`entry('${s.id}')`,'','text')}</div>`).join('')}
 ${!events.has(d)?'<p>Sin actividad registrada para este día.</p>':''}
 ${demo?'':d<=today?btn('Añadir sesión',`entry('',false,{subject:db.subjects[0],date:'${d}',total:1500,pause:0,lost:0,interruptions:0})`,'plus'):btn('Crear meta para este día',`newPlan(undefined,'${d}')`,'plus')}
 </div></div></section>`
}
function openReport(offset=0){
 reportIndex=Math.min(0,offset)
 const w=Pulse.week(demo?sample():db,day(),reportIndex)
 const max=Math.max(1,...w.bars.flatMap(b=>[b.current,b.previous]))
 const period=(a,b)=>dateLabel(a)+' – '+dateLabel(b,{day:'numeric',month:'short',year:'numeric'})
 const row=(label,key,format)=>{
  const a=w.now[key],b=w.prev[key],delta=a-b
  const diff=!w.prev.count||!w.now.count||a==null||b==null?'Sin comparación':(delta>0?'+':delta<0?'−':'')+(key==='focus'?duration(Math.abs(delta)):key==='days'?Math.abs(delta)+' d':Math.abs(delta).toLocaleString('es-ES',{maximumFractionDigits:1})+' puntos')
  return `<div class="line row"><div><b>${label}</b><small>Antes · ${w.prev.count?format(b):'—'}</small></div><div style="text-align:right"><b>${w.now.count?format(a):'—'}</b><small>${diff}</small></div></div>`
 }
 const x=w.weak
 popup('Informe de 7 días',`<section class="full pulse"><div class="row">${btn('Anterior','openReport(reportIndex-1)','','text')}${reportIndex?btn('Siguiente','openReport(reportIndex+1)','','text'):'<small>Hasta hoy</small>'}</div>
 <h3>${period(w.start,w.end)}</h3><small>Comparado con ${period(w.before,shift(w.start,-1))}</small>
 <div class="spark">${w.bars.map(b=>`<div><small>${b.current?b.current<60?b.current+'s':Math.floor(b.current/60)+'m':'–'}</small><div class="twins" aria-label="${dateLabel(b.date)}, ${duration(b.current)}, antes ${duration(b.previous)}"><span style="height:${b.previous*100/max}%"></span><span style="height:${b.current*100/max}%"></span></div><small>${dateLabel(b.date,{weekday:'short'})}</small></div>`).join('')}</div>
 <div class="keys"><span><i class="lilac"></i> Anterior</span><span><i class="purple"></i> Actual</span></div>
 ${row('Tiempo efectivo','focus',duration)}${row('Días con sesiones','days',String)}${row('Concentración','concentration',pct)}${row('Aciertos','accuracy',pct)}
 <div class="takeaway">${!w.now.count?'Todavía no hay sesiones en estas fechas.':x?'Repasa '+html(x.subject)+' · '+html(x.topic)+'. Has acertado '+x.right+' de '+x.questions+' preguntas. Es el tema con menor porcentaje entre los que tienen al menos cinco preguntas.':w.now.questions?'Has acertado '+w.now.right+' de '+w.now.questions+' preguntas. Para detectar dificultades se requieren cinco preguntas por tema y menos del 80 % de aciertos.':'Registra aciertos y preguntas para encontrar temas que repasar.'}
 ${x&&!reportIndex&&!timer&&!demo?btn('Practicar 15 min','modal.close();practiceWeak()','play','primary'):''}</div></section>`)
 modal.scrollTop=0
}
function quietToggle(){
 quiet=!quiet;render();scrollTo(0,0)
}
