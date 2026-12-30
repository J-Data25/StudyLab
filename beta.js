'use strict'
const PREV=baseKey+'.previous', DAILY=baseKey+'.daily', PILOT=accountId?baseKey+'.pilot':'studylab.beta65'
function profileWelcome(){
 popup('Hola, soy Lúa',`<section class="full greet">${owl(1)}
 <h2>¿Qué quieres aprender?</h2><p>Elige tus asignaturas y una meta semanal. Yo te acompaño en cada sesión.</p>
 ${btn('Preparar mi espacio','profileSetup()','play','primary')}
 ${!window.StudyAndroid?btn('Cuenta y descargas','accountMenu()','home','text'):''}
 ${btn('Usar una copia anterior','files()','files','text')}
 ${btn('Empezar sin configurar','skipSetup()','','text')}</section>`)
}
function skipSetup(){
 if(save({...db,configured:true})){modal.close();render()}
}
function replaceableSubject(){return db.subjects.length===1&&db.subjects[0]==='Asignatura'&&!timer&&!db.sessions.length&&!db.plans?.length}
function profileSetup(){
 const fresh=replaceableSubject()
 popup('Tu espacio',field('¿Cómo te llamo? (opcional)','alias',db.alias||'','maxlength="24" autocomplete="off"','full')+
 '<label class="full">Avatar<select name="avatar">'+avatars.map((v,i)=>'<option '+(avatarOf(db)===v?'selected':'')+' value="'+v+'">'+v+' '+['Lúa','Dragón','Zorro','Saturno','Luna','Brote','Graduación','Gato'][i]+'</option>').join('')+'</select></label>'+
 field(fresh?'Asignaturas, separadas por comas':'Añadir asignaturas (opcional)','topics','','maxlength="600" placeholder="Asignatura"','full')+
 field('Horas por semana','hours',db.goal/3600,'type="number" step="0.5" min="0.5" max="168" required','full')+
 '<small class="full">Puedes cambiar la meta cuando quieras. El perfil invitado se conserva en este dispositivo.</small>',f=>{
 const names=f.topics.split(',').map(s=>s.trim()).filter(Boolean)
 const subjects=fresh?(names.length?names:['Asignatura']):[...db.subjects,...names]
 const goal=Number(f.hours)*3600
 if(!subjects.length||subjects.some(n=>n.length>40)||new Set(subjects.map(n=>n.toLowerCase())).size!==subjects.length)return warn('Indica asignaturas diferentes de hasta 40 caracteres.')
 if(!Number.isInteger(goal/1800)||goal<1800||goal>604800)return warn('Elige entre media hora y 168 horas en pasos de media hora.')
 if(!timerFresh())return
 if(save({...db,avatar:avatars.includes(f.avatar)?f.avatar:avatarOf(db),alias:f.alias.trim().slice(0,24),subjects,goal,configured:true})){modal.close();go(0)}
 },'Guardar y empezar')
}
function getSnapshot(key){
 try{
  const x=JSON.parse(localStorage.getItem(key))
  if(!x||!Number.isSafeInteger(x.time)||typeof x.value!=='string')return
  const d=JSON.parse(x.value)
  if(valid(d)&&Nest.validBackup(d,day()))return {...x,count:d.sessions.length}
 }catch{}
}
function snapshotBefore(value){
 if(!value)return
 try{
  const pack=JSON.stringify({time:Date.now(),value})
  const daily=getSnapshot(DAILY)
  if(!daily||day(new Date(daily.time))!==day())localStorage.setItem(DAILY,pack)
  localStorage.setItem(PREV,pack)
 }catch{toast('Sin espacio para otra copia local. Descarga una copia JSON.')}
}
function backups(){
 const items=[PREV,DAILY].map((key,i)=>{
  const x=getSnapshot(key)
  if(!x)return ''
  return '<div class="full"><b>'+(i?'Antes del primer cambio del día':'Antes del último cambio')+'</b><p>'+new Date(x.time).toLocaleString('es-ES')+' · '+x.count+' sesiones</p><div class="tools">'+btn('Recuperar','useSnapshot('+i+')')+btn('Descargar','useSnapshot('+i+',true)','files','text')+'</div></div>'
 }).join('')
 popup('Copias automáticas','<p class="full">Se conservan hasta dos versiones anteriores en este dispositivo. No incluyen el reloj en curso ni los PDF. Descarga una copia aparte antes de desinstalar.</p>'+(items||'<p class="full">Aún no hay versiones anteriores.</p>')+btn('Mis datos','files()','files','text'))
}
function useSnapshot(i,exportOnly=false){
 const x=getSnapshot([PREV,DAILY][i])
 if(!x)return warn('Copia no disponible.')
 if(exportOnly)return download('StudyLab-respaldo-'+day()+'.json',x.value,'application/json')
 return restore({text:async()=>x.value})
}
function privacy(){
 popup('Privacidad y uso',`<div class="full policies"><b>Cuenta opcional en la web</b><p>En los perfiles anteriores de la versión 7.0, se guarda una copia de tu perfil, sesiones, notas, tarjetas, objetivos y armario en el servidor de StudyLab asociada a tu identificador. Se actualiza tras guardar. Usa Mi cuenta para descargarla, borrarla o cerrar sesión. El invitado sigue siendo local. En dispositivos compartidos, cierra sesión y revisa también los datos de invitado.</p><b>En este dispositivo</b><p>StudyLab guarda tus preferencias, sesiones, planes, tarjetas y recompensas. Las copias locales guardan estados anteriores. Los PDF y exámenes abiertos se mantienen en memoria. Las tarjetas y notas guardadas pueden incluir fragmentos.</p>
 <b>Voz y permisos</b><p>El micrófono es opcional. El audio se descarta al cambiar de pregunta o salir. La lectura en voz alta usa el motor del dispositivo, que puede utilizar servicios externos. La web depende de su proveedor de alojamiento.</p>
 <b>Tú decides qué compartir</b><p>El diario de la beta es local y voluntario. Los archivos exportados quedan donde elijas guardarlos. Para eliminar el historial y las copias locales, borra los datos de StudyLab en Android o los del sitio en el navegador. Elimina aparte los archivos descargados.</p>
 <b>Beta 7.0.1</b><p>Usa material autorizado. Comprueba las respuestas con la fuente original. El resultado orienta el repaso y puede contener errores. Guarda una copia externa antes de actualizar.</p></div>`)
}
function pilotData(){
 try{
  const b=JSON.parse(localStorage.getItem(PILOT))
  if(b&&/^\d{4}-\d\d-\d\d$/.test(b.start)&&shift(b.start,0)===b.start&&Array.isArray(b.visits)&&Array.isArray(b.features))return b
 }catch{}
}
function pilotWrite(b){
 try{localStorage.setItem(PILOT,JSON.stringify(b));return true}catch{return warn('No hay espacio para el diario de la beta.')}
}
function trackPilot(){
 if(demo||storageIssue)return
 const b=pilotData(),d=day()
 if(!b||d<b.start||d>shift(b.start,13))return
 if(b.visits.includes(d)&&b.features.includes(tab))return
 if(!b.visits.includes(d))b.visits.push(d)
 if(!b.features.includes(tab))b.features.push(tab)
 pilotWrite(b)
}
function pilotStart(){
 if(!confirm('¿Activar el diario local durante 14 días? Puedes borrarlo en cualquier momento.'))return
 if(pilotWrite({start:day(),visits:[day()],features:[tab]}))pilot()
}
function pilotStop(){
 if(!confirm('¿Borrar solo el diario de la beta? Tu historial de estudio se conserva.'))return
 localStorage.removeItem(PILOT);pilot()
}
function pilotSummary(b,data){
 const end=shift(b.start,13)
 const rows=data.sessions.filter(s=>s.date>=b.start&&s.date<=end)
 const features=['Inicio','Reloj','Análisis','Historial','Asignaturas','Apuntes','Progreso','Plan','Semana']
 return {version:'7.0',dias_con_uso:new Set(b.visits).size,dias_con_estudio:stats(rows).days,sesiones:rows.length,minutos_efectivos:Math.round(stats(rows).focus/60),secciones:features.filter((_,i)=>b.features.includes(i)),regreso_dia_7:b.visits.includes(shift(b.start,6)),regreso_dia_14:b.visits.includes(end)}
}
function pilot(){
 const b=pilotData()
 if(!b)return popup('Beta de 14 días','<div class="full"><h3>Ayúdanos a mejorar</h3><p>Si participas, se guardarán localmente los días que uses la app y las secciones visitadas. El informe suma las sesiones registradas en esas fechas. No incluye alias, asignaturas, documentos ni notas.</p><p>Es opcional. Solo tú puedes descargarlo y decidir si lo compartes.</p></div>'+btn('Participar','pilotStart()','','primary')+btn('Ahora no','modal.close()','','text'))
 const report=pilotSummary(b,db)
 popup('Diario de la beta',`<div class="full"><b>${dateLabel(b.start)} – ${dateLabel(shift(b.start,13))}</b><p>${report.dias_con_uso} días de uso · ${report.sesiones} sesiones · ${report.minutos_efectivos} min efectivos</p><p>${report.secciones.join(' · ')}</p><small>El informe incluye días de estudio y si volviste los días 7 y 14. Se descarga solo en este dispositivo.</small></div>
 <label class="full">¿Cómo valorarías la app?<select name="score" required><option value="">Elige una puntuación</option>${[1,2,3,4,5].map(i=>'<option value="'+i+'">'+i+' de 5</option>').join('')}</select></label>
 <label class="full">¿Qué falló?<select name="issue">${['Nada','Reloj','Apuntes','Guardado','Navegación','Otro'].map(v=>'<option>'+v+'</option>').join('')}</select></label>
 ${btn('Borrar diario','pilotStop()','','text')}`,f=>{
 if(!pilotData())return warn('El diario se ha eliminado.')
 download('StudyLab-beta-'+day()+'.json',JSON.stringify({...report,satisfaccion:Number(f.score),incidencia:f.issue},null,2),'application/json')
 },'Descargar informe')
}
