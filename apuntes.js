'use strict'
const phrases=[
 ['Si he visto más lejos, es porque me he apoyado en hombros de gigantes.','Isaac Newton','Carta a Robert Hooke · Traducción propia','https://www.jbs.cam.ac.uk/wp-content/uploads/2020/08/2012-11-20-slides-raven.pdf#page=9'],
 ['Lo que debemos aprender a hacer, lo aprendemos haciéndolo.','Aristóteles','Ética a Nicómaco, II · Traducción propia','https://classics.mit.edu/Aristotle/nicomachaen.2.ii.html'],
 ['Caminante, no hay camino, se hace camino al andar.','Antonio Machado','Campos de Castilla · Proverbios y cantares, XXIX','https://www.cervantesvirtual.com/obra-visor/tres-simbolos-en-la-poesia-de-machado/html/68b6af1a-a101-11e1-b1fb-00163ebf5e63_4.html'],
 ['La ciencia se construye con hechos, como una casa con piedras.','Henri Poincaré','La ciencia y la hipótesis · Fragmento, traducción propia','https://www.gutenberg.org/files/37157/37157-pdf.pdf#page=181'],
 ['El que lee mucho y anda mucho, ve mucho y sabe mucho.','Miguel de Cervantes','Don Quijote, II, XXV · Ortografía actualizada','https://cvc.cervantes.es/literatura/clasicos/quijote/edicion/parte2/cap25/cap25_02.htm']
]
function celebrate(s){
 const idx=(db.sessions.length-1)%phrases.length
 const [words,author,book,url]=phrases[idx]
 const w=stats(db.sessions.filter(x=>x.date>=monday(day())))
 const next=s.questions&&s.right<s.questions?'Antes de cerrar, elige un error y explica por qué fallaste.':s.questions?'Prueba a explicar una respuesta sin mirar tus notas.':'Escribe de memoria la idea más importante de hoy.'
 popup('¡Sesión completada!',`<section class="full reward"><div class="starburst" aria-hidden="true">✦ <span>★</span> ✦</div><b>${duration(net(s))} de estudio efectivo · ${html(s.subject)}</b>
 <blockquote>«${words}»</blockquote><strong>${author}</strong><a href="${url}" rel="noreferrer" target="_blank">${book} ↗</a></section>
 ${gained(s)}<div class="full"><div class="row"><b>Objetivo semanal</b><span>${duration(w.focus)} / ${duration(db.goal)}</span></div>${progress(w.focus*100/db.goal,1)}</div>
 <p class="full">${next}</p>${nestState(Growth.profile(db.sessions)).ready?btn("Abrir cofre","modal.close();openLua(4)","bolt"):btn('Ver análisis','modal.close();go(2)','chart')}${btn('Hecho','modal.close()','check','primary')}`)
}
let documents=[],busy=false,reading='',errors=[],quiz=null,mode='test',quantity=10,detail=5,examSubject='',reader
let recording=null,stream=null,audioURL='',voiceSession=0
const modes={test:['Tipo test','Elige la opción que completa la frase.','check'],written:['Desarrollo','Escribe y compara con tus apuntes.','edit'],oral:['Oral','Escucha, responde y revisa tu voz.','bolt']}
const selectedDocs=()=>documents.filter(d=>d.selected)
function studyBanner(){
 return `<div class="preview-band row"><span class="mark">${icon('pdf')}</span><div class="flex"><b>Estudia con tus PDF</b><small>Resúmenes y exámenes de tus temas</small></div>${btn(quiz?'Volver al examen':'Abrir apuntes','go(5)','','text')}</div>`
}
function redraw(){if(tab===5)render()}
function notebook(){
 if(demo)return '<div class="box empty">Sal del ejemplo para usar tus propios apuntes.'+btn('Salir del ejemplo','toggleDemo()')+'</div>'
 if(quiz)return examView()
 const chosen=selectedDocs()
 return `<div class="row"><h1>Mis apuntes</h1><span class="pill">Solo en esta pestaña</span></div>
 <div class="pair notebook"><section>
 <div class="drop" ondragover="event.preventDefault();this.classList.add('over')" ondragleave="this.classList.remove('over')" ondrop="event.preventDefault();this.classList.remove('over');readFiles(event.dataTransfer.files)">
 <svg width="98" height="74" viewBox="0 0 98 74" aria-hidden="true"><g stroke="#292550" stroke-width="2.2" stroke-linejoin="round"><rect x="21" y="12" width="43" height="54" rx="6" fill="#b9abfc" transform="rotate(-15 43 40)"/><path d="M37 5H65L78 18V63H37Z" fill="#fff"/><path d="M65 5V18H78M46 26H67M46 33H61" fill="none"/><rect x="46" y="41" width="38" height="18" rx="5" fill="#ffd974"/></g><text x="52" y="54" fill="#292550" font-size="12" font-weight="800">PDF</text><path d="M12 12L15 5L18 12L25 15L18 18L15 25L12 18L5 15Z" fill="#5c47cb"/></svg>
 <h2>${busy?'Leyendo los apuntes…':'Añade uno o varios temas'}</h2><p class="muted" id="reading">${busy?html(reading):'Arrastra tus PDF aquí o elígelos en tu dispositivo.'}</p>
 <input hidden type="file" id="pdfInput" accept=".pdf,application/pdf" multiple onchange="readFiles(this.files)">
 <div class="tools">${busy?'':btn('Seleccionar PDF',"$('pdfInput').click()",'plus','primary')+btn('Pegar texto','pasteLesson()','','outline')}</div>
 <small>Hasta 10 temas · 25 MB y 250 páginas por PDF · Texto seleccionable</small></div>
 ${errors.map(s=>'<p class="banner stack">'+html(s)+'</p>').join('')}
 ${documents.length?`<div class="box stack"><div class="row"><h2>Temas · ${chosen.length} de ${documents.length}</h2>${btn('Quitar todos','clearDocs()','','text')}</div><small>Marca los que quieras resumir y examinar.</small>
 ${documents.map((d,i)=>`<div class="row line"><label class="tools flex"><input type="checkbox" ${d.selected?'checked':''} onchange="documents[${i}].selected=this.checked;redraw()"><span class="flex">${html(d.name)}<small>${d.pages} pág. · ${d.rows.length} fragmentos${d.empty?' · '+d.empty+' pág. sin texto':''}</small></span></label>${btn('Quitar','documents.splice('+i+',1);redraw()','','text')}</div>`).join('')}</div>`:''}
 </section>
 <section class="box setup"><h2>Configura tu examen</h2><div class="choices">${Object.entries(modes).map(([m,[title,desc,k]],i)=>`<button class="choice ${mode===m?'chosen':''}" aria-pressed="${mode===m}" onclick="mode='${m}';redraw()">${mark(k,i)}<span class="flex">${title}<small>${desc}</small></span><i></i></button>`).join('')}</div>
 <div class="formgrid"><label>Preguntas<select onchange="quantity=+this.value">${[3,5,10,15,20,30].map(n=>`<option ${quantity===n?'selected':''}>${n}</option>`).join('')}</select></label><label>Asignatura<select onchange="examSubject=this.value">${selectOptions(db.subjects.includes(examSubject)?examSubject:timer?.subject)}</select></label></div>
 <button class="primary stack" style="width:100%" onclick="beginExam()" ${busy||!chosen.length?'disabled':''}>${icon('play')}Empezar examen</button>
 <small>${mode==='test'?'Corrección automática con la frase original.':'Autoevaluación con el fragmento original.'} La cantidad se adapta al material disponible.</small></section></div>
 ${chosen.length?`<section class="box stack"><div class="row"><h2>Resumen por tema</h2><div class="tools"><select aria-label="Extensión del resumen" onchange="detail=+this.value;redraw()">${[[3,'Breve'],[5,'Medio'],[10,'Detallado']].map(([n,t])=>`<option value="${n}" ${detail===n?'selected':''}>${t}</option>`).join('')}</select>${btn('Descargar','summaryDownload()','files','text')}</div></div>
 <p class="muted">Selección automática de hasta ${detail} frases clave por tema, en el orden de los apuntes.</p>
 ${chosen.map(d=>`<article class="summary"><h3>${html(d.name)}</h3><ul>${Learn.summary(d,detail).map(r=>`<li>${html(r.text)} <b>p. ${r.page}</b></li>`).join('')}</ul></article>`).join('')}</section>`:''}
 <p class="muted stack">Los apuntes, los resúmenes y los exámenes se eliminan al recargar o cerrar la pestaña. Puedes guardar el resultado en el historial y conservar los fallos como tarjetas en Mi plan. No se leen imágenes ni PDF escaneados sin texto.</p>`
}
function clearDocs(){if(!busy&&confirm('¿Quitar todos los temas de esta pestaña?')){documents=[];errors=[];redraw()}}
function pasteLesson(){
 popup('Añadir texto',field('Nombre del tema','name','','required maxlength="100"','full')+'<label class="full">Contenido<textarea maxlength="150000" required name="content" rows="8"></textarea></label>',f=>{
  try{addLesson(f.name.trim(),[f.content]);modal.close();errors=[];redraw()}catch(e){warn(e.message)}
 },'Preparar tema')
}
function addLesson(name,pages){
 if(!name||documents.some(d=>d.name===name))throw Error('Utiliza un nombre de tema distinto.')
 if(documents.length>=10)throw Error('Ya hay diez temas. Quita uno antes de continuar.')
 const d=Learn.parse(name,pages)
 if(!d.rows.length)throw Error('No encontré frases suficientes. Prueba con texto seleccionable o pega el contenido.')
 documents.push(d)
}
function pageText(items){
 let output='',last
 for(const item of items){
  if(typeof item.str!=='string')continue
  if(last&&(last.hasEOL||Math.abs(last.transform[5]-item.transform[5])>Math.max(3,item.height*.6)))output+='\n'
  else if(last&&item.transform[4]-last.transform[4]-last.width>1)output+=' '
  output+=item.str;last=item
 }
 return output.trim()
}
async function readFiles(files){
 if(busy||!files.length)return
 const queue=Array.from(files);busy=true;errors=[];redraw()
 try{
  reader=reader||await import('./pdf.min.mjs')
  reader.GlobalWorkerOptions.workerSrc=new URL('./pdf.worker.min.mjs',location.href).href
  for(const file of queue){
   let task
   try{
    if(!/\.pdf$/i.test(file.name)||file.size>25*1024*1024)throw Error('Elige un PDF de hasta 25 MB.')
    if(documents.length>=10)throw Error('Máximo de diez temas.')
    task=reader.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,disableFontFace:true,useWasm:false})
    const pdf=await task.promise
    if(pdf.numPages>250)throw Error('Divide el documento en bloques de hasta 250 páginas.')
    const pages=[]
    let length=0
    for(let i=1;i<=pdf.numPages;i++){
     reading=file.name+' · '+i+' / '+pdf.numPages
     if($('reading'))$('reading').textContent=reading
     const page=await pdf.getPage(i)
     const t=pageText((await page.getTextContent()).items)
     length+=t.length
     if(length>1000000)throw Error('Demasiado texto. Divide el PDF en partes.')
     pages.push(t);page.cleanup()
    }
    addLesson(file.name.replace(/\.pdf$/i,''),pages)
   }catch(e){errors.push(file.name+' · '+(e.name==='PasswordException'?'El archivo requiere una contraseña.':e.name==='Error'?e.message:'No se pudo leer este PDF. Abre otra copia o pega su texto.'))}
   finally{if(task)await task.destroy().catch(()=>{})}
  }
 }catch{errors.push('No se pudo iniciar el lector de PDF. Recarga la aplicación o pega el texto.')}
 finally{busy=false;reading='';redraw()}
}
function summaryDownload(){
 download('StudyLab-resumen.txt',selectedDocs().map(d=>d.name+'\n'+Learn.summary(d,detail).map(r=>'• '+r.text+' (p. '+r.page+')').join('\n\n')).join('\n\n'),'text/plain;charset=utf-8')
}
function syncExamTime(next){
 if(!quiz||quiz.done)return
 const active=next===5&&!demo&&!document.hidden
 if(!active&&quiz.since!=null){
  quiz.elapsed+=Math.max(0,Date.now()-quiz.since)
  quiz.since=null
 }else if(active&&quiz.since==null)quiz.since=Date.now()
}
window.addEventListener('visibilitychange',()=>{syncExamTime(tab);if(!document.hidden){trackPilot();tick()}})
window.addEventListener('pagehide',()=>syncExamTime(-1))
window.addEventListener('pageshow',()=>syncExamTime(tab))
function beginExam(retry){
 stopVoice()
 const chosen=selectedDocs()
 const qs=retry||Learn.questions(chosen,mode,quantity)
 if(!qs.length)return toast('Faltan frases para crear estas preguntas. Añade otro tema o cambia de modalidad.')
 if(!retry&&qs.length<quantity)toast('Hay material para '+qs.length+' preguntas distintas.')
 const selected=db.subjects.includes(examSubject)?examSubject:(timer?.subject||db.subjects[0])
 const linked=timer&&selected===timer.subject
 if(timer&&!linked&&timer.mode!=='pause'){
  if(!confirm('El examen de '+selected+' se guardará por separado. ¿Pausar el reloj de '+timer.subject+' y empezar?')||!switchMode('pause'))return
 }
 if(linked&&timer.mode!=='focus'){
  if(!confirm('¿Retomar el reloj de '+selected+' para contar el tiempo de examen?')||!switchMode('focus'))return
 }
 quiz={qs:qs.map(q=>({...q})),answers:[],start:Date.now(),elapsed:0,since:null,timerId:linked?timer.id:undefined,subject:selected,draft:'',saved:false}
 go(5)
}
function endQuiz(){
 if(!quiz.saved&&!confirm(quiz.done?'¿Salir sin guardar la nota en el historial?':'¿Salir de este examen? Se perderán las respuestas en curso.'))return
 stopVoice();quiz=null;go(5)
}
function examView(){
 if(quiz.done)return resultView()
 const i=quiz.answers.length,q=quiz.qs[i],revealed=quiz.shown
 const current=quiz.choice
 return `<section class="box exam"><div class="row"><span class="pill">${modes[mode][0]} · ${i+1} de ${quiz.qs.length}</span>${btn('Salir','endQuiz()','close','text')}</div>
 ${progress(100*(i+(revealed?1:0))/quiz.qs.length)}
 <div class="eyebrow stack">${icon('pdf')}${html(q.name)} · pág. ${q.page}</div>
 <small>${mode==='test'?'Completa el fragmento según el documento.':mode==='oral'?'Responde en voz alta. Grabar es opcional.':'Desarrolla la idea con tus propias palabras.'}</small>
 <h2 class="stack">${html(q.prompt)}</h2>
 ${mode==='test'?`<div class="choices">${q.options.map((v,j)=>`<button ${revealed?'disabled':''} class="choice ${revealed?(v===q.answer?'right':j===current?'wrong':''):''}" onclick="reveal(${j})"><span class="mark">${'ABCD'[j]}</span><span class="flex">${html(v)}</span>${revealed&&v===q.answer?icon('check'):revealed&&current===j?icon('close'):''}</button>`).join('')}</div>`:
 mode==='written'?`<label class="stack">Tu respuesta<textarea id="draft" rows="6" maxlength="4000" oninput="quiz.draft=this.value" ${revealed?'readonly':''}>${html(quiz.draft)}</textarea></label>`:
 `<div class="tools stack">${btn('Escuchar pregunta','speakQuestion()','play')}${!revealed?'<button id="mic" class="outline" onclick="recordVoice()">'+(recording?'Detener grabación':'Grabar respuesta')+'</button>':''}</div>
 <div id="audioPlayer">${audioURL?audioControl():''}</div><small>La grabación solo se conserva hasta que pases a la siguiente pregunta o salgas del examen. Si tu dispositivo no admite voz, lee la pregunta y responde en voz alta.</small>`}
 ${revealed?`<div class="source stack"><b>${mode==='test'?(q.options[current]===q.answer?'¡Correcto!':'La respuesta es «'+html(q.answer)+'».'):'Compara tu respuesta con los apuntes'}</b><p>${html(q.text)}</p><small>${html(q.name)} · pág. ${q.page}</small></div>
 ${mode==='test'?btn(i+1===quiz.qs.length?'Ver resultado':'Siguiente pregunta','advance()','check','primary stack'):`<p class="muted stack">¿Has explicado la idea central sin contradecir el texto?</p><div class="tools stack">${btn('Necesito repasar','advance(false)')}${btn('La he explicado bien','advance(true)','check','primary')}</div>`}`:
 mode==='test'?'':btn('Mostrar respuesta de referencia','reveal()','book','primary stack')}
 </section>`
}
function reveal(choice){
 if(quiz.shown)return
 if(recording){finishRecording();return toast('Reproduce tu respuesta y pulsa de nuevo para comparar.')}
 if(mode==='written'&&!quiz.draft.trim())return toast('Escribe primero tu respuesta.')
 window.speechSynthesis?.cancel()
 quiz.choice=choice;quiz.shown=true;redraw()
}
function advance(correct){
 if(!quiz.shown)return
 const q=quiz.qs[quiz.answers.length]
 stopVoice()
 quiz.answers.push({right:mode==='test'?q.options[quiz.choice]===q.answer:correct,response:mode==='test'?q.options[quiz.choice]:quiz.draft})
 quiz.draft='';quiz.choice=null;quiz.shown=false
 if(quiz.answers.length===quiz.qs.length){
   syncExamTime(-1);quiz.done=true;quiz.seconds=Math.max(1,Math.round(quiz.elapsed/1000))
 }
 go(5)
}
function mistakes(){return quiz.qs.filter((_,i)=>!quiz.answers[i].right)}
function resultView(){
 const linked=timer&&timer.id===quiz.timerId
 const recorded=db.sessions.some(s=>s.id===quiz.timerId)
 const total=quiz.answers.length,bad=mistakes(),score=total-bad.length
 const names=[...new Set(quiz.qs.map(q=>q.name))]
 return `<div class="box exam"><div class="score"><span class="pill">${mode==='test'?'Tipo test · Corrección automática':modes[mode][0]+' · Autoevaluación'}</span><h1>${score} / ${total}</h1>
 <p>${pct(100*score/total)} de aciertos · ${duration(quiz.seconds)}</p><h2>${score===total?'¡Has completado el examen sin fallos!':'Ya sabes qué repasar'}</h2></div>
 ${names.map(name=>{const n=quiz.qs.filter(q=>q.name===name).length,r=n-bad.filter(q=>q.name===name).length;return `<div class="line"><div class="row"><b>${html(name)}</b><span>${r}/${n}</span></div>${progress(100*r/n,1)}</div>`}).join('')}
 <div class="tools stack">${quiz.saved?'<b>Guardado en tu historial</b>':btn(linked?'Finalizar sesión con resultado':recorded?'Añadir nota a la sesión':'Guardar como sesión','saveExam()','check','primary')}
 ${bad.length?btn('Guardar fallos en Mi plan','keepMisses()','book')+btn('Repetir fallos','retryMissed()','history'):''}${btn('Volver a apuntes','endQuiz()','book','text')}</div>
 <p class="muted stack">${recorded?'La nota se añade sin duplicar la duración.':linked?'Si guardas, se usará la sesión del cronómetro para evitar contar el tiempo dos veces.':'Guarda antes de iniciar otro examen si quieres conservar la nota.'}</p>
 <h2 class="stack">Revisión</h2>
 ${quiz.qs.map((q,i)=>`<details class="review" ${quiz.answers[i].right?'':'open'}><summary>${quiz.answers[i].right?'✓ Acierto':'↺ Repasar'} · ${i+1}. ${html(q.name)} · pág. ${q.page}</summary><b>${html(q.prompt)}</b>${quiz.answers[i].response?'<p>Tu respuesta · '+html(quiz.answers[i].response)+'</p>':''}<p class="source">${html(q.text)}</p></details>`).join('')}</div>`
}
function retryMissed(){
 if(!quiz.saved&&!confirm('¿Repetir los fallos sin guardar la nota anterior?'))return
 beginExam(mistakes().map(q=>q.options?{...q,options:Learn.shuffle(q.options)}:q))
}
function saveExam(){
 if(!quiz.done||quiz.saved)return
 const names=[...new Set(quiz.qs.map(q=>q.name))]
 const wrong=mistakes()
 const linked=timer&&timer.id===quiz.timerId
 const recorded=db.sessions.find(s=>s.id===quiz.timerId)
 if(linked&&!switchMode('pause'))return
 const base=recorded||(linked?timer:null)||{date:day(new Date(quiz.start)),subject:db.subjects.includes(quiz.subject)?quiz.subject:db.subjects[0],topic:names.join(' + ').slice(0,100),total:quiz.seconds,pause:0,lost:0,interruptions:0}
 const note=(modes[mode][0]+(mode==='test'?'':' · Autoevaluación')+' · '+names.join(', ')+(wrong.length?'\nRepasar '+[...new Set(wrong.map(q=>q.name+' p. '+q.page))].join(', '):''))
 let questions=quiz.answers.length,right=questions-wrong.length
 if(recorded?.questions){
  if(!confirm('La sesión ya tiene respuestas. ¿Sumar este examen a los resultados existentes?'))return
  questions+=recorded.questions;right+=recorded.right
 }
 entry(recorded?.id||'',!!linked,{...base,examResult:true,questions,right,note:[base.note,note].filter(Boolean).join('\n').slice(0,600)})
}
function speakQuestion(){
 if(!window.speechSynthesis)return toast('La lectura en voz alta no está disponible.')
 if(recording)return toast('Detén la grabación primero.')
 const synth=window.speechSynthesis
 synth.cancel()
 const utterance=new SpeechSynthesisUtterance(quiz.qs[quiz.answers.length].prompt)
 utterance.lang='es-ES';utterance.rate=.95
 const voice=synth.getVoices().find(v=>v.localService&&v.lang.startsWith('es'))
 if(voice)utterance.voice=voice
 utterance.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('Voz no disponible. Lee la pregunta en pantalla.')}
 synth.speak(utterance)
}
const audioControl=()=>`<audio controls src="${audioURL}" aria-label="Tu grabación"></audio>`
function finishRecording(){
 if(recording?.state==='recording')recording.stop()
 recording=null
 stream?.getTracks().forEach(t=>t.stop());stream=null
 if($('mic'))$('mic').textContent='Grabar de nuevo'
}
function stopVoice(){
 voiceSession++;window.speechSynthesis?.cancel();finishRecording()
 if(audioURL)URL.revokeObjectURL(audioURL)
 audioURL=''
}
async function recordVoice(){
 if(recording)return finishRecording()
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return toast('Micrófono no disponible. Puedes responder en voz alta sin grabar.')
 stopVoice()
 const session=voiceSession
 $('audioPlayer').innerHTML='';$('mic').disabled=true
 try{
  const mic=await navigator.mediaDevices.getUserMedia({audio:true})
  if(session!==voiceSession||quiz?.shown||!$('mic')){mic.getTracks().forEach(t=>t.stop());return}
  stream=mic
  const rec=new MediaRecorder(mic),parts=[]
  rec.ondataavailable=e=>parts.push(e.data)
  rec.onstop=()=>{
   if(voiceSession!==session||!$('audioPlayer'))return
   audioURL=URL.createObjectURL(new Blob(parts,{type:rec.mimeType}))
   $('audioPlayer').innerHTML=audioControl()
  }
  rec.start();recording=rec;$('mic').textContent='Detener grabación · máx. 3 min'
  setTimeout(()=>{if(recording===rec)finishRecording()},180000)
 }catch{if(session===voiceSession){finishRecording();toast('No se pudo grabar. Sigue sin micrófono o revisa los permisos.')}}
 finally{if($('mic'))$('mic').disabled=false}
}
window.addEventListener('pagehide',stopVoice)
