'use strict'
function queue(){
 return (db.deck||[]).map((c,i)=>({...c,i})).sort((a,b)=>a.due.localeCompare(b.due))
}
function planBanner(){
 const events=Pulse.index(db,day())
 const days=Array.from({length:7},(_,i)=>shift(day(),i))
 const n=queue().filter(c=>c.due<=day()).length
 return `<section class="box strip stack"><div class="row"><div><b>Próximos 7 días</b><small>${n?n+(n===1?' tarjeta para hoy':' tarjetas para hoy'):'Elige una fecha para organizarte'}</small></div>${btn('Mi plan','go(7)','calendar','text')}</div>
 <div class="dates">${days.map((date,i)=>{
 const e=events.get(date),ends=e?.ends.length||0,reviews=e?.reviews.length||0
 const info=dateLabel(date,{day:'numeric',month:'long'})+' · '+ends+' '+(ends===1?'meta':'metas')+' · '+reviews+' '+(reviews===1?'tarjeta':'tarjetas')
 return `<button title="${info}" aria-label="${info}" class="dateCell" aria-pressed="${i===0}" onclick="seeDate('${date}')"><small>${i?dateLabel(date,{weekday:'short'}):'Hoy'}</small>${Number(date.slice(-2))}<span>${ends?'<i></i>':''}${reviews?'<i class="teal"></i>':''}</span></button>`
 }).join('')}</div>
 <div class="keys"><span><i></i> Fecha límite</span><span><i class="teal"></i> Repaso</span></div></section>`
}
function newPlan(i,end){
 const p=db.plans?.[i]
 popup(p?'Editar meta':'Nueva meta',pick(p?.subject||subject)+field('Fecha límite','end',p?.end||end||shift(day(),7),'type="date" min="'+day()+'" required')+topicInput(p?.topic||'')+field('Minutos efectivos en total','minutes',p?.minutes||120,'type="number" min="1" max="60000" required','full')+
 '<small class="full">Desde el '+dateLabel(p?.start||day())+' hasta la fecha límite incluida. Cuentan las sesiones guardadas con esta asignatura y este tema. Cambiar cualquiera de los dos recalcula el avance.</small>'+(p?btn('Eliminar meta','removePlan('+i+')','','text danger'):''),f=>{
 const plans=[...(db.plans||[])],item={...f,minutes:Number(f.minutes),topic:f.topic.trim(),start:p?.start||day()}
 if(!item.topic)return warn('Indica el tema.')
 if(plans.some((x,j)=>j!==i&&Agenda.key(x)===Agenda.key(item)))return warn('Ya existe una meta para ese tema. Edita su fecha o duración.')
 plans[i??plans.length]=item
 if(save({...db,plans})){modal.close();render()}
 })
}
function removePlan(i){
 if(confirm('¿Quitar la meta? Se conservarán las sesiones.')&&save({...db,plans:db.plans.filter((_,j)=>j!==i)})){modal.close();render()}
}
function beginBlock(i){
 if(demo||timer)return go(1)
 const p=Agenda.schedule(db,day()).find(x=>x.index===i)
 if(!p?.block)return render()
 startBlock(p,Math.min(1500,p.block))
}
function planView(){
 const plans=Agenda.schedule(db,day()),cards=queue(),due=cards.filter(c=>c.due<=day())
 const total=plans.reduce((n,p)=>n+p.block,0)
 const rec=plans.find(x=>x.block)
 return `<div class="row"><h1>Mi plan</h1>${demo?'':btn('Nueva meta','newPlan()','plus','primary')}</div>
 <section class="route"><div><div class="eyebrow">HOY · ${dateLabel(day(),{weekday:'long',day:'numeric',month:'long'})}</div>
 <h2>${total?duration(total)+' por estudiar':!plans.length?'Prepara tu examen':plans.some(x=>x.left>=0)?'Al día con tus metas':'Revisa tus fechas'}</h2>
 <p>${rec?'Empieza por '+html(rec.subject)+' · '+html(rec.topic)+'. Es la fecha límite más próxima entre tus tareas pendientes.':'Elige un tema, los minutos que quieres dedicarle y una fecha. Lúa reparte el trabajo entre los días disponibles.'}</p></div>${owl(Growth.profile(db.sessions).level)}</section>
 <div class="planGrid"><section class="box"><h2>Objetivos por tema</h2><small>El tiempo pendiente se reparte de nuevo cada día. Las pausas y distracciones quedan fuera.</small>
 ${plans.map(p=>`<article class="line"><div class="row"><span class="pill">${html(p.subject)}</span>${demo?'':btn('Editar','newPlan('+p.index+')','edit','text')}</div>
 <h3>${html(p.topic)}</h3><div class="row"><small>${dateLabel(p.end,{day:'numeric',month:'short',year:'numeric'})}</small><b>${!p.remaining?'✓ Completado':p.left<0?'Fecha vencida':p.left===0?'Termina hoy':p.left===1?'Termina mañana':'Quedan '+p.left+' días'}</b></div>
 ${progress(p.done*100/(60*p.minutes),1)}<small>${duration(p.done)} de ${duration(p.minutes*60)} · ${Math.min(100,Math.floor(p.done*100/(60*p.minutes)))} %</small>
 <div class="row"><b>${p.block?'Hoy faltan '+duration(p.block):p.remaining&&p.left>=0?'✓ Hoy has cumplido':''}</b>
 ${!demo&&p.block&&!timer?btn('Empezar · '+duration(Math.min(p.block,1500)),'beginBlock('+p.index+')','play','primary'):''}</div></article>`).join('')||'<p class="stack">Por ejemplo, 100 minutos de SQL en cuatro días son 25 minutos al día.</p>'}
 </section><section class="box"><div class="row"><h2>Repaso</h2><span class="pill">${due.length} para hoy</span></div>
 <p>${cards.length?due.length?'Intenta responder antes de mirar la solución.':'Próximo repaso el '+dateLabel(cards[0].due)+'.':'Crea tarjetas o guarda los fallos al terminar un examen en Apuntes.'}</p>
 ${!demo?'<div class="tools">'+(due.length?btn('Repasar ahora','reviewCard()','book','primary'):'')+btn('Crear tarjeta','writeCard()','plus')+'</div>':''}
 <small class="stack">Si aciertas, vuelves a practicar en 1, 3, 7, 14, 30 y después cada 60 días. Si fallas, vuelves a empezar mañana.</small>
 ${cards.length?'<details class="stack"><summary>Mis tarjetas · '+cards.length+'</summary>'+cards.map(c=>`<div class="line"><small>${html(c.source)} · ${dateLabel(c.due)}</small><b>${html(c.front)}</b><p>${html(c.back)}</p>${demo?'':btn('Eliminar','dropCard('+c.i+')','','text danger')}</div>`).join('')+'</details>':''}</section></div>${calendarView()}`
}
function writeCard(){
 popup('Crear tarjeta',field('Tema','source','','maxlength="100" required','full')+field('Pregunta','front','','maxlength="500" required','full')+'<label class="full">Respuesta<textarea name="back" maxlength="2000" required></textarea></label>',f=>{
 if(Object.values(f).some(x=>!x.trim()))return warn('Completa los tres campos.')
 if(save({...db,deck:[...(db.deck||[]),{...f,due:day(),step:0}]})){modal.close();render()}
 })
}
function dropCard(i){
 if(confirm('¿Eliminar esta tarjeta y su progreso?')&&save({...db,deck:db.deck.filter((_,j)=>j!==i)}))render()
}
function reviewCard(reveal=false){
 const due=queue().filter(c=>c.due<=day()),c=due[0]
 if(!c){modal.close();toast('¡Repaso de hoy terminado!');return}
 popup('Repaso · '+due.length+' pendientes',`<div class="full recall"><small>${html(c.source)}</small><h3>${html(c.front)}</h3>
 ${reveal?'<p>'+html(c.back)+'</p><div class="tools">'+btn('Me costó','gradeCard('+c.i+',false)')+btn('Lo sabía','gradeCard('+c.i+',true)','check','primary')+'</div>':btn('Ver respuesta','reviewCard(true)','','primary')}</div>`)
}
function gradeCard(i,ok){
 const deck=db.deck.slice()
 deck[i]=Agenda.rate(deck[i],ok,day())
 if(save({...db,deck})){render();reviewCard()}
}
function keepMisses(){
 if(!quiz?.done||demo)return
 const prev=db.deck||[],deck=Agenda.add(prev,mistakes(),day()),n=deck.length-prev.length
 if(!n)return toast('Ya tienes estas tarjetas en Mi plan.')
 if(confirm('¿Guardar '+n+' tarjetas con las preguntas, los fragmentos de respuesta y la referencia de tus apuntes? Se incluirán en tu copia local.')&&save({...db,deck}))toast('Tarjetas guardadas en Mi plan · '+n)
}
