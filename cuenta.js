'use strict'
const accountId=window.studyProfile||''
const baseKey=accountId?'studylab.user.'+accountId:'studylab.v1'
const avatars=['🦉','🐉','🦊','🪐','🌙','🌱','🎓','🐈']
const avatarOf=data=>avatars.includes(data.avatar)?data.avatar:'🦉'
let sending=false,syncPaused=false,accountLoaded=false,syncText='Conectando…',quietSave=false
const versionKey=baseKey+'.rev',dirtyKey=baseKey+'.pending'
function syncLabel(msg){
 syncText=msg
 const el=$('cloudState')
 if(el)el.textContent=msg
}
function accountMenu(){
 if(demo)return warn('Sal del ejemplo para usar tu cuenta.')
 const app=!!window.StudyAndroid
 const home='https://studylab-jdata25.loftyperiwinkle32.chatgpt.site/'
 const external=window.studyAuthURL||''
 const blocked=timer||quiz&&!quiz.saved
 if(!accountId)return popup('Mi cuenta',`<div class="full"><h3>${avatarOf(db)} ${html(db.alias||'Invitado')}</h3><p>Tu progreso se guarda aquí. Puedes seguir sin identificarte.</p>
 <p>${app?'El APK guarda el progreso en este móvil. Para cambiar de dispositivo, descarga una copia desde Mis datos.':external?'Crea tu cuenta con Google o correo electrónico. Tu copia de invitado se conserva.':'Puedes estudiar sin registrarte. Las altas con Google y correo aún no están activas.'}</p>
 ${blocked?'<p>Termina el examen o la sesión antes de cambiar de perfil.</p>':app?'<a class="accountLink" target="_top" href="'+home+'">Abrir StudyLab web</a>':external?'<a class="accountLink" href="'+external+'">Entrar o crear cuenta</a>':'<a class="accountLink" href="/android">Descargar para Android</a>'}
 ${!app&&!blocked&&!external?'<details><summary>Recuperar un perfil anterior de la 7.0</summary><p>El acceso anterior usa ChatGPT. Entra y descarga tu copia desde Mi cuenta para conservar tus sesiones y compras.</p><a href="/cuenta" target="_top">Abrir perfil anterior</a></details>':''}</div>
 ${btn('Editar perfil','profileSetup()','home')}${btn('Mis datos','files()','files')}`)
 popup('Mi cuenta',`<div class="full"><h3>${avatarOf(db)} ${html(db.alias||'Mi perfil')}</h3><p id="cloudState" role="status">${html(syncText)}</p>
 <p>La cuenta conserva el historial, los planes, las tarjetas, notas y compras. El reloj en curso, tus documentos y el diario de la beta se quedan en este dispositivo.</p></div>
 ${btn('Editar perfil','profileSetup()','home')}${btn('Sincronizar','recheckCloud()','history')}
 ${btn('Descargar copia','backupJSON()','files')}${btn('Borrar de la nube','eraseCloud()','','danger text')}
 ${blocked?'<p class="full">Guarda el examen o la sesión antes de salir.</p>':btn('Cerrar sesión','signOutCloud()','','outline')}`)
}
async function requestCloud(change){
 const response=await fetch('/api/progreso',{method:change?'PUT':'GET',cache:'no-store',headers:{'X-StudyLab':accountId,'Content-Type':'application/json'},body:change?JSON.stringify(change):undefined,signal:AbortSignal.timeout(15000)})
 if(!response.ok)throw Error(String(response.status))
 const v=await response.json()
 if(typeof v.rev!=='string')throw Error('response')
 return v
}
function cloudFail(e){
 syncPaused=true
 syncLabel(e.message==='409'?'Hay cambios en otro dispositivo. Revisa ambas copias.':e.message==='413'?'Copia mayor de 2 MB. Descarga una copia local.':/401|403/.test(e.message)?'Vuelve a iniciar sesión para sincronizar.':'Sin sincronizar. Revisa la conexión e inténtalo de nuevo.')
 if(!modal.open)toast(syncText)
}
function queueCloud(){
 if(!accountId||quietSave)return
 if(syncPaused&&accountLoaded&&!timer&&!sending)syncLabel("Cambios pendientes. Pulsa Sincronizar.")
 try{localStorage.setItem(dirtyKey,'1')}catch{cloudFail(Error('storage'));return}
 if(accountLoaded&&!syncPaused)void pushCloud()
}
async function pushCloud(){
 if(!accountId||sending||syncPaused||!accountLoaded||storageIssue||!raw)return
 sending=true
 try{
  while(localStorage.getItem(dirtyKey)){
   if(localStorage.getItem(KEY)!==raw)throw Error('409')
   const sent=raw,rev=localStorage.getItem(versionKey)||''
   syncLabel('Guardando…')
   const result=await requestCloud({rev,data:JSON.parse(sent)})
   localStorage.setItem(versionKey,result.rev)
   if(localStorage.getItem(KEY)===sent)localStorage.removeItem(dirtyKey)
  }
  syncLabel('Sincronizado')
 }catch(e){cloudFail(e)}finally{sending=false}
}
function validCloud(d){try{return valid(d)&&Nest.validBackup(d,day())}catch{return false}}
function installCloud(d,rev){
 if(timer||quiz&&!quiz.saved||!timerFresh())return warn('Termina primero la sesión o el examen.')
 if(!validCloud(d))return warn('La copia no es compatible. Tus datos locales siguen intactos.')
 quietSave=true
 try{
  if(JSON.stringify(d)!==raw&&!save(d,true))return false
  localStorage.setItem(versionKey,rev);localStorage.removeItem(dirtyKey)
  accountLoaded=true;syncPaused=false;syncLabel('Sincronizado');modal.close();subject='';quiz=null;go(0)
  return true
 }finally{quietSave=false}
}
let pendingRemote=null
function pickCloud(useRemote){
 if(!pendingRemote||sending)return
 const {data,rev}=pendingRemote
 if(!confirm(useRemote?'¿Sustituir el perfil de este dispositivo por la copia de la nube?':'¿Sustituir la copia de la nube por la de este dispositivo?'))return
 if(useRemote){
  if(data)installCloud(data,rev)
  else clearProfile()
 }else{
  if(!raw||storageIssue||localStorage.getItem(KEY)!==raw)return warn('Recarga antes de continuar.')
  localStorage.setItem(versionKey,rev);accountLoaded=true;syncPaused=false;modal.close();queueCloud();accountMenu()
 }
}
function importGuest(copy){
 let d=initial()
 if(copy){
  if(localStorage.getItem('studylab.v1.timer'))return warn('Finaliza primero el reloj de invitado.')
  try{d=JSON.parse(localStorage.getItem('studylab.v1'))}catch{return warn('Revisa la copia de invitado.')}
  if(!validCloud(d))return warn('No hay una copia de invitado válida.')
 }
 if(!installCloud(d,pendingRemote.rev))return
 queueCloud()
 if(!copy)profileSetup()
}
async function recheckCloud(start=false){
 if(!accountId||sending||demo)return
 if(timer||quiz&&!quiz.saved){
  if(start){accountLoaded=true;syncPaused=true;syncLabel('Reloj local pendiente. Sincroniza al terminar.')}
  return warn('Termina la sesión o el examen antes de actualizar.')
 }
 sending=true;syncPaused=true;let upload=false
 try{
  syncLabel('Conectando…')
  const original=raw
  const remote=await requestCloud()
  if(raw!==original||localStorage.getItem(KEY)!==raw)throw Error('409')
  if(remote.data&&!validCloud(remote.data))throw Error('format')
  pendingRemote=remote
  const prev=localStorage.getItem(versionKey)||'',dirty=localStorage.getItem(dirtyKey)
  if(!raw&&!remote.data){
   const guest=localStorage.getItem('studylab.v1')
   popup('Activa tu perfil','<p class="full">Tu nube está vacía. Se guardarán tu perfil, sesiones, notas, tarjetas, metas y compras. No se suben PDF ni audio. El invitado conserva su copia local.</p>'+(guest?btn('Copiar mi progreso de invitado','importGuest(true)','','primary'):'')+btn('Empezar desde cero','importGuest(false)')+'<a class="full" href="/">Seguir como invitado</a>')
   return
  }
  if(raw&&(dirty&&prev!==remote.rev||!remote.data&&!dirty||storageIssue)){
   syncLabel('Conflicto pendiente')
   popup('Elige qué copia conservar','<p class="full">Este dispositivo · '+db.sessions.length+' sesiones. Nube · '+(remote.data?remote.data.sessions.length+' sesiones':'sin datos')+'. Descarga una copia antes de elegir.</p>'+btn('Descargar local','backupJSON()')+btn('Usar la nube','pickCloud(true)')+btn('Usar este dispositivo','pickCloud(false)'))
   return
  }
  if(dirty&&raw){accountLoaded=true;syncPaused=false;upload=true}
  else if(remote.data)installCloud(remote.data,remote.rev)
 }catch(e){cloudFail(e);if(start)accountMenu()}finally{sending=false;if(upload)void pushCloud()}
}
function clearProfile(){
 for(const k of [KEY,TKEY,versionKey,dirtyKey,PREV,DAILY,PILOT,TKEY+'.recovery'])localStorage.removeItem(k)
 for(const k of Object.keys(localStorage))if(k.startsWith(KEY+'.recovery.'))localStorage.removeItem(k)
 location.replace('/signout-with-chatgpt?return_to=%2F')
}
function signOutCloud(){
 if(timer||quiz&&!quiz.saved||sending||localStorage.getItem(dirtyKey))return warn('Hay cambios pendientes. Sincroniza antes de salir.')
 if(confirm('Se borrarán las copias de este perfil en este navegador. El historial sincronizado seguirá en tu cuenta.'))clearProfile()
}
async function eraseCloud(){
 if(!accountLoaded||sending||syncPaused||timer||quiz&&!quiz.saved)return warn('Sincroniza primero y termina el estudio.')
 if(!confirm('¿Borrar la copia de la nube y la de este perfil en este navegador? El invitado y las descargas se conservan.'))return
 sending=true
 try{await requestCloud({rev:localStorage.getItem(versionKey)||'',data:null});clearProfile()}catch(e){cloudFail(e)}finally{sending=false}
}
function loginStatus(){return accountId?syncText:"Modo invitado"}
function launchAccount(){
 if(!accountId)return
 void recheckCloud(true)
 window.addEventListener('online',()=>{if(!modal.open&&!timer&&!quiz)void recheckCloud()})
 window.addEventListener('focus',()=>{if(accountLoaded&&!modal.open&&!timer&&!quiz&&!demo&&tab===0)void recheckCloud()})
}

function editIdentity(){
 popup('Editar perfil',field('Nombre o apodo','alias',db.alias||'','maxlength="24" placeholder="¿Cómo te llamo?" autocomplete="nickname"','full')+
 '<label class="full">Avatar<select name="avatar">'+avatars.map((v,i)=>'<option value="'+v+'" '+(avatarOf(db)===v?'selected':'')+'>'+v+' '+['Lúa','Dragón','Zorro','Saturno','Luna','Brote','Graduación','Gato'][i]+'</option>').join('')+'</select></label><small class="full">Deja el nombre vacío si prefieres aparecer como invitado.</small>',f=>{
  if(!timerFresh())return
  if(save({...db,alias:f.alias.trim().slice(0,24),avatar:avatars.includes(f.avatar)?f.avatar:avatarOf(db)})){
   modal.close();render();toast('Perfil guardado')
  }
 },'Guardar cambios')
}
function playerProfile(){
 const g=Growth.profile(db.sessions),s=stats(db.sessions.filter(x=>x.date<=day()))
 const earned=g.medals.filter(m=>m[2]>=m[3]), top=[...new Map(earned.map(m=>[m[5]||m[0],m])).values()].slice(-3)
 const metrics=[[duration(g.focus),'Estudio efectivo'],[s.count,'Sesiones'],[pct(s.concentration),'Concentración'],[g.streak+' d','Racha actual'],[g.best+' d','Mejor racha'],[pct(s.accuracy),'Aciertos']]
 return `<div class="passport"><h1>Mi perfil</h1>
 <section class="box identity"><div class="row"><div class="idname"><span aria-hidden="true">${avatarOf(db)}</span><div><h2>${html(db.alias||'Invitado')}</h2><small>${g.xp} XP · ${Lua.wallet(db,g).balance} monedas</small></div></div>
 ${btn(db.alias?'Editar perfil':'Añadir nombre','editIdentity()','','outline')}</div>
 <div class="companion">${owl(g.level)}<div><h2>Lúa · Nv. ${g.level}</h2>${progress(g.xp%150/1.5)}<small>${150-g.xp%150} XP para subir</small>${btn('Personalizar','openLua(1)','','primary')}</div></div></section>
 <section class="box"><div class="row"><h2>Tu progreso</h2>${btn('Análisis','go(2)','chart','text')}</div>
 <div class="profileStats">${metrics.map(([v,k])=>'<div><b>'+v+'</b><small>'+k+'</small></div>').join('')}</div></section>
 <section class="box"><div class="row"><h2>Insignias</h2><span class="pill">${earned.length} / ${g.medals.length}</span></div>
 ${top.length?'<div class="showcase">'+top.map((m,i)=>'<div>'+emblem(m,i)+'<small>'+m[0]+'</small></div>').join('')+'</div>':'<p>Guarda tu primera sesión de 5 minutos efectivos para estrenar tu colección.</p>'}
 ${btn('Ver colección','openLua(2)','','outline')}</section>
 <section class="box"><h2>Cuenta y sincronización</h2>
 <p><b>${accountId?html(loginStatus()):'Guardado en este dispositivo'}</b></p>
 <p>Google (Gmail) · Sin conexión a Google. La vinculación aún no está disponible en esta versión.</p>
 <div class="tools">${btn('Datos y copias','files()','files')}${btn('Mi cuenta','accountMenu()','','text')}</div></section>
 <section class="box"><h2>Preferencias</h2><div class="tools">${btn('Asignaturas','go(4)','book')}${btn('Meta semanal · '+duration(db.goal),'profileSetup()','calendar')}${btn('Recordatorio','reminderDialog()','clock')}</div></section></div>`
}
