'use strict'
function suggestion(db,timer,today,demo=false){
 const plan=Agenda.schedule(db,today).find(x=>x.block)
 const due=(db.deck||[]).filter(c=>c.due<=today).length
 const weak=Pulse.week(db,today).weak
 if(timer&&!demo)return [timer.subject,timer.topic,'Continuar','go(1)','play']
 if(plan)return [plan.subject,plan.topic,demo?'Ver mi plan':'Estudiar · '+duration(Math.min(plan.block,1500)),demo?'go(7)':'beginBlock('+plan.index+')',demo?'calendar':'play']
 if(due)return ['Repaso',due===1?'Una tarjeta pendiente':due+' tarjetas pendientes',demo?'Ver mi plan':'Repasar',''+(demo?'go(7)':'reviewCard()'),'book']
 if(weak&&!demo)return [weak.subject,weak.topic,'Practicar · 15 min','practiceWeak()','play']
 return ['',typeof db.alias==='string'&&db.alias.trim()?'¿Estudiamos, '+db.alias.slice(0,24)+'?':'¿Estudiamos?',demo?'Ver mi plan':'Empezar a estudiar',demo?'go(7)':'go(1)','play']
}
function simpleHome(){
 const today=day(),g=Growth.profile(db.sessions,today)
 const [tag,title,label,action,symbol]=suggestion(db,timer,today,demo)
 const seconds=stats(db.sessions.filter(x=>x.date>=monday(today))).focus
 const date=dateLabel(today,{weekday:'long',day:'numeric',month:'long'})
 const shortDate=date[0].toUpperCase()+date.slice(1)
 return `<div class="simpleHome">
 <section class="welcome">
 <div class="friend"><button class="visitLua" aria-label="Ver el refugio de Lúa, nivel ${g.level}${nestState(g).ready?' · Abrir cofre':''}" onclick="openLua(4)">${habitat(g)}<span>${nestState(g).ready?"✦ Abrir cofre":"Lúa · Nv. "+g.level}</span></button></div>
 <div class="welcomeText"><small>${db.avatar?avatarOf(db)+' ':''}${html(tag||shortDate)}</small><h1>${html(title)}</h1>
 ${btn(label,action,symbol,'begin')}
 ${demo?'':timer?btn('Añadir sesión','entry()','plus','text'):tag?btn('Elegir otro tema','go(1)','','text'):btn('Añadir sesión','entry()','plus','text')}</div>
 </section>
 <button class="weekLink" onclick="go(8)"><div class="weekTop"><strong>Esta semana</strong><span>${duration(seconds)} / ${duration(db.goal)}</span><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M7 4l6 6-6 6"/></svg></div>
 ${progress(100*seconds/db.goal,1)}</button></div>`
}
function navigation(){
 const links=[[0,'Inicio','home'],[7,'Mi plan','calendar'],[5,'Apuntes','book'],[6,'Progreso','bolt'],[-1,'Más','more']]
 return links.map(([i,title,k])=>{
  const active=i===tab||(i===-1&&[1,2,3,4,8,9].includes(tab))
  return `<button ${active?'class="selected" aria-current="page"':''} onclick="${i===-1?'moreMenu()':i===6?'openLua(0)':'go('+i+')'}">${icon(k)}${title}</button>`
 }).join('')
}
function moreMenu(){
 const links=[[timer?'Continuar sesión':'Estudiar','clock','go(1)'],['Añadir sesión','plus','entry()'],['Análisis','chart','go(2)'],['Historial','history','go(3)'],['Asignaturas','book','go(4)'],['Informe de 7 días','calendar','openReport()'],['Tienda de Lúa','bolt','openLua(1)'],['Mis datos','files','files()'],["Visita guiada","book","tour()"]]
 if(!demo)links.splice(2,0,["Mi perfil","home","go(9)"])
 if(!demo)links.push(["Recordatorio","clock","reminderDialog()"],["Tu espacio","home","profileSetup()"],["Beta de 14 días","chart","pilot()"],["Privacidad y uso","files","privacy()"])
 popup('Más',links.filter((_,i)=>!demo||i>1).map(([label,k,fn])=>btn(label,'modal.close();'+fn,k,'menuLink')).join(''))
}
if(typeof module!=='undefined')module.exports={suggestion}
