let demoRoom={}
const Nest=(()=>{
 const groups=[
  ['Ambiente','Lavanda','Menta','Melocotón','Medianoche'],
  ['Ventana','Valle','Océano','Aurora','Cerezos'],
  ['Luces','Ámbar','Perlas','Luceros','Festival']
 ]
 const gifts=[[1,1],[0,2],[2,2],[1,2],[0,3],[2,3],[1,3]]
 function state(data,date,seconds){
  const r=data.room||{}
  const days=[...new Set((Array.isArray(r.days)?r.days:[]).filter(d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)))]
  const unlocked=(i,j)=>Number.isInteger(i)&&i>=0&&i<3&&(j===0||i!==1&&j===1||gifts.slice(0,days.length).some(([a,b])=>i===a&&j===b))
  const choices=groups.map((_,i)=>unlocked(i,r.choices?.[i])?r.choices[i]:0)
  return {days,choices,unlocked,ready:seconds>=900&&!days.includes(date),claimed:days.includes(date)}
 }
 function update(s,i,j,date){
  const {days,choices}=s
  if(i===-1){
   if(!s.ready||days.includes(date))return
   return {days:[...days,date],choices}
  }
  if(!s.unlocked(i,j))return
  return {days,choices:choices.map((x,k)=>k===i?j:x)}
 }
 function validBackup(data,today){
  if(data.reminder!==undefined&&(typeof data.reminder!=='string'||(data.reminder&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(data.reminder))))return false
  if(data.room===undefined)return true
  const r=data.room
  if(!Array.isArray(r?.days)||!Array.isArray(r.choices)||r.choices.length!==3)return false
  const normalized=state(data,today,0)
  return normalized.days.length===r.days.length&&r.days.every(d=>d<=today&&SL.shift(d,0)===d)&&r.choices.every((j,i)=>normalized.unlocked(i,j))
 }
 return {groups,gifts,state,update,validBackup}
})()
if(typeof module!=='undefined')module.exports=Nest
function nestState(g){return Nest.state(db,day(),g.today.seconds)}
function habitat(g){
 const [a,w,l]=nestState(g).choices
 const [wall,trim,wood,edge]=[['#c6b7f4','#9583d2','#ffceaa','#c58078'],['#bde6d7','#579f9e','#ffe0ac','#bf8561'],['#ffc5b4','#d78797','#ffdbb5','#ae645c'],['#453b77','#7366ac','#ab85ae','#56457e']][a]
 const [sky,horizon,far,near]=[['#9185ed','#ffd6ab','#ae88ce','#715eac'],['#56bdea','#ffefba','#399aca','#247dba'],['#242865','#73ffdb','#4d72af','#353476'],['#fb92bd','#fff2bc','#d287aa','#a24884']][w]
 const light=['#ffda67','#f5ffff','#fff3a1','#ff927b'][l]
 let bird=owl(g.level).replace('class="owl"','x="107" y="65" width="426" height="280"')
 if(g.today.seconds>=900)bird=bird.replace(/<g class="blink".*?<\/g>/,'<path d="M136 99q11-20 22 0m43 0q11-20 22 0" fill="none" stroke-width="7"/><path stroke="#ff928b" stroke-width="8" d="M130 112h12m75 0h12"/>')
 else if(!g.today.seconds&&new Date().getHours()>=21)bird=bird.replace(/<g class="blink".*?<\/g>/,'<path d="M136 95q11 15 22 0m43 0q11 15 22 0" fill="none" stroke-width="6"/>')
 return `<svg class="habitat" viewBox="0 0 640 376" role="img" aria-label="Refugio de Lúa · ${Nest.groups[0][a+1]} · ${Nest.groups[1][w+1]}">
 <defs><linearGradient id="glass" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="${horizon}"/></linearGradient><clipPath id="windowView"><rect x="340" y="32" width="254" height="182" rx="26"/></clipPath></defs>
 <path fill="${wall}" d="M0 0h640v376H0z"/><path fill="${trim}" opacity=".28" d="M0 0h27v300H0zM612 0h28v300h-28zM0 246h640v16H0z"/>
 <rect x="329" y="21" width="276" height="206" rx="34" fill="#fff5da"/>
 <g clip-path="url(#windowView)"><path fill="url(#glass)" d="M340 32h254v182H340z"/>
 <circle cx="527" cy="111" r="44" fill="#fff8d5" opacity=".27"/><circle cx="527" cy="111" r="32" fill="#fffbd2"/>
 ${w===1?'<path fill="'+far+'" d="M340 142h254v72H340z"/><path stroke="#ffeca6" stroke-width="5" d="M495 150h63m-55 12h42m-27 12h22"/>':'<path fill="'+far+'" d="M340 170l80-61 80 66 66-49 40 22v85H340Z"/>'}
 <path fill="${near}" d="M340 163q76-32 157 12t110-10v65H340z"/>
 ${w===3?'<g fill="#ffd7e1"><circle cx="568" cy="163" r="25"/><circle cx="594" cy="138" r="32"/><circle cx="535" cy="187" r="23"/></g>':''}
 <path stroke="#fff5da" stroke-width="9" d="M460 32v182M340 80h254"/></g>
 <rect x="315" y="213" width="302" height="16" rx="8" fill="${wood}"/>
 <g transform="translate(40 73)"><rect width="146" height="167" rx="9" fill="${trim}"/>
 ${Array.from({length:14},(_,i)=>'<rect x="'+(9+i%7*18)+'" y="'+(24+81*Math.floor(i/7)+i%3*6)+'" rx="3" width="16" height="'+(54-i%3*6)+'" fill="'+['#f88b82','#ffda7c','#6ed2c1','#6051aa','#fff2dc'][i%5]+'"/>').join('')}
 <path stroke="${wood}" stroke-width="12" d="M-5 79h156M-5 161h156"/></g>
 <path fill="${edge}" d="M0 264h640v112H0z"/><path fill="${wood}" d="M0 273h640v103H0z"/>
 <path stroke="${edge}" opacity=".5" stroke-width="4" d="M0 310h640M0 354h640M50 290h85m366 43h61"/>
 <path d="M0 1Q171 108 333 1Q480 111 640 0" stroke="#483865" stroke-width="4" fill="none"/>
 ${Array.from({length:10},(_,i)=>'<g class="glow" transform="translate('+(37+i*63)+' '+[29,52,61,55,33,18,48,61,54,30][i]+')" fill="'+light+'"><circle r="24" opacity=".23"/>'+['<circle r="11"/>','<circle r="8"/>','<path d="M0-17L5-5 17 0 5 5 0 17-5 5-17 0-5-5Z"/>','<rect x="-12" y="-10" width="24" height="32" rx="9"/><path stroke="#fff6ae" stroke-width="4" d="M0 22v9"/>'][l]+'</g>').join('')}
 <g class="tenant">${bird}</g>
 <g transform="translate(49 275)"><ellipse cx="22" cy="55" rx="43" ry="9" fill="${edge}" opacity=".4"/><circle cx="52" cy="27" r="14" fill="none" stroke="#fff8e6" stroke-width="9"/><rect width="53" height="54" rx="13" fill="#fff8e6"/><ellipse cx="26" cy="6" rx="21" ry="5" fill="#91505b"/><path stroke="#fff" opacity=".8" fill="none" stroke-width="5" stroke-linecap="round" d="M20-7q13-8 1-19t3-19"/></g>
 </svg>`
}
function roomView(g){
 const s=nestState(g),n=s.days.length,min=Math.floor(g.today.seconds/60)
 return `<section class="box hideout">${habitat(g)}<div><div class="row"><h2>Mi refugio</h2><span class="pill">✦ ${n} ${n===1?"sello":"sellos"}</span></div>
 <div class="treasure">${s.claimed?'✓ Hoy ya has conseguido tu sello':s.ready?btn('Abrir cofre de hoy','decorate(-1)','','primary'):'Cofre diario · '+min+' / 15 min efectivos<progress max="900" value="'+g.today.seconds+'"></progress>'}
 <small>${n<7?'Próxima pieza · '+Nest.groups[Nest.gifts[n][0]][Nest.gifts[n][1]+1]:'Colección completa · Consigue un sello cada día'}</small></div>
 ${Nest.groups.map(([title,...opts],i)=>'<h3>'+title+'</h3><div class="samples">'+opts.map((name,j)=>'<button aria-pressed="'+(s.choices[i]===j)+'" '+(s.unlocked(i,j)?'onclick="decorate('+i+','+j+')"':'disabled')+'>'+name+(s.unlocked(i,j)?'':' · '+(Nest.gifts.findIndex(([a,b])=>a===i&&b===j)+1)+' ✦')+'</button>').join('')+'</div>').join('')}</div></section>`
}
function decorate(i,j){
 const data=demoData(),g=Growth.profile(data.sessions),date=day(),s=Nest.state(data,date,g.today.seconds)
 const room=Nest.update(s,i,j,date)
 if(!room)return render()
 if(demo)demoRoom=room
 else if(!save({...db,room}))return
 const y=window.scrollY
 render();scrollTo(0,y)
 if(i===-1){
  const gift=Nest.gifts[s.days.length]
  popup('¡Un sello para tu refugio!',`<div class="full loot"><strong>✦</strong><h2>${gift?Nest.groups[gift[0]][gift[1]+1]:'Día '+room.days.length}</h2>${gift?btn('Usar ahora','modal.close();decorate('+gift.join(',')+')','','primary'):'Mañana podrás sumar otro sello.'}</div>`)
 }
}
function tour(i=0){
 const steps=[['Elige un objetivo','Pulsa Estudiar o crea un plan por asignatura. Las pausas y distracciones se descuentan del tiempo efectivo.','Mi plan','go(7)'],['Practica con tus apuntes','Importa un PDF con texto y revisa las preguntas antes de practicar.','Apuntes','go(5)'],['Visita a Lúa','Guarda 15 minutos efectivos en un día y toca a Lúa para abrir el cofre. Los siete primeros sellos desbloquean decoración.','Mi refugio','openLua(4)']]
 const [title,copy,label,fn]=steps[i]
 popup('Primeros pasos · '+(i+1)+'/3','<div class="full"><h3>'+title+'</h3><p>'+copy+'</p><div class="tools">'+btn(label,'modal.close();'+fn)+(i<2?btn('Siguiente','tour('+(i+1)+')','','primary'):btn('Terminar','modal.close()','','primary'))+'</div></div>')
}
function activityDay(d){
 const rows=demoData().sessions.filter(x=>x.date===d)
 popup(dateLabel(d,{weekday:'long',day:'numeric',month:'long'}),'<div class="full">'+(rows.map(x=>'<p><b>'+html(x.subject)+'</b> · '+duration(net(x))+'<br>'+html(x.topic)+'</p>').join('')||'Sin sesiones en esta selección.')+'</div>')
}
function reminderDialog(){
 const time=typeof db.reminder==='string'?db.reminder:''
 popup('Recordatorio diario',field('Hora local','at',time,'type="time" required','full')+'<p class="full">Solo con StudyLab abierto y si aún no has estudiado hoy. No envía notificaciones al móvil.</p>'+(time?btn('Desactivar','setReminder()'):''),f=>setReminder(f.at))
}
function setReminder(reminder=""){
 if(save({...db,reminder})){modal.close();toast(reminder?'Recordatorio guardado':'Recordatorio desactivado')}
}
function checkStudyTime(){
 if(!db.reminder||demo||timer||modal.open||document.hidden||tab===5||!/^([01]\d|2[0-3]):[0-5]\d$/.test(db.reminder))return
 const d=day()
 if(new Date().toTimeString().slice(0,5)<db.reminder||db.reminded===d||db.sessions.some(x=>x.date===d&&net(x)>0))return
 if(save({...db,reminded:d}))popup('¿Estudiamos un rato?', '<p class="full">Lúa te espera. Puedes empezar con un bloque de 15 minutos.</p>'+btn('Ahora no','modal.close()')+btn('Estudiar','modal.close();go(1)','clock','primary'))
}
