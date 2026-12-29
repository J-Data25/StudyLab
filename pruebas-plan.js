'use strict'
const A=require('./agenda.js'),assert=require('node:assert/strict')
const start='2026-12-29',end='2027-01-01',subject='SQL',topic='JOIN'
const old={subjects:[subject],sessions:[]}
assert.ok(A.validate(old))
const db={...old,plans:[{subject,topic,start,end,minutes:100}]}
assert.equal(A.schedule(db,start)[0].block,1500)
const s={subject,topic:'join',date:start,total:900,pause:200,lost:100}
db.sessions=[s,{...s,topic:'Otro'},{...s,date:'2026-12-28'}]
assert.equal(A.schedule(db,start)[0].block,900)
assert.equal(A.schedule(db,'2026-12-30')[0].block,1800)
assert.equal(A.schedule(db,end)[0].block,5400)
assert.equal(A.schedule(db,'2027-01-02')[0].block,0)
db.sessions.push({...s,total:5700,date:end})
assert.equal(A.schedule(db,end)[0].remaining,0)
assert.ok(!A.validate({...db,plans:db.plans.concat(db.plans)}))
const q={prompt:'¿Qué es SQL?',text:'Lenguaje de consulta',name:'Tema',page:1}
db.deck=A.add([],[q,q],start)
assert.equal(A.add(db.deck,[q],end).length,1)
assert.ok(A.validate(JSON.parse(JSON.stringify(db))))
let c=A.rate(db.deck[0],true,start)
assert.equal(c.due,'2026-12-30')
c=A.rate(c,true,c.due)
assert.equal(c.due,'2027-01-02')
assert.equal(A.rate(c,false,c.due).step,0)
assert.ok(!A.validate({...db,deck:[{...c,due:'incorrecta'}]}))
console.log('Agenda, minutos netos, repaso, duplicados y copias OK')
