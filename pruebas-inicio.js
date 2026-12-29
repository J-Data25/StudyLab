'use strict'
const assert=require('node:assert/strict')
const {suggestion}=require('./inicio.js')
global.Agenda=require('./agenda.js')
global.Pulse=require('./pulso.js')
global.duration=n=>n/60+' min'
const today='2026-12-29',x={subject:'SQL',topic:'JOIN'}
const db={sessions:[]}
const result=timer=>suggestion(db,timer,today)[2]
assert.equal(result(),'Empezar a estudiar')
db.sessions.push({...x,date:today,questions:10,right:4,total:900,pause:0,lost:0})
assert.equal(result(),'Practicar · 15 min')
db.deck=[{due:today}]
assert.equal(result(),'Repasar')
db.plans=[{...x,start:today,end:today,minutes:20}]
assert.equal(result(),'Estudiar · 5 min')
assert.equal(result(x),'Continuar')
assert.equal(suggestion(db,null,today,true)[2],'Ver mi plan')
console.log('Prioridades del inicio OK')
