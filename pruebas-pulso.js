'use strict'
const assert=require('node:assert/strict')
const P=require('./pulso.js')
const today='2026-12-29'
const s={date:today,subject:'SQL',topic:'JOIN',total:1800,pause:180,lost:120,questions:5,right:3,interruptions:1}
const db={sessions:[s,{...s,date:'2026-12-23',topic:'join',right:4},{...s,date:'2026-12-22',right:5},{...s,date:'2026-12-15'},{...s,date:'2026-12-30'}],plans:[{subject:'SQL',topic:'JOIN',start:today,end:'2027-01-02',minutes:100}],deck:[{due:'2026-12-22'}]}
const w=P.week(db,today)
assert.equal(w.now.focus,3000)
assert.equal(w.prev.focus,1500)
assert.equal(w.now.accuracy,70)
assert.equal(w.weak.questions,10)
assert.equal(w.bars[6].previous,1500)
assert.equal(P.week({sessions:[{...s,right:4}]},today).weak,undefined)
assert.equal(P.week({sessions:[{...s,questions:4}]},today).weak,undefined)
assert.equal(P.week(db,today,-1).now.focus,w.prev.focus)
assert.equal(P.month('2028-02-14').days.length,29)
assert.equal(P.month('2027-01-14').previous,'2026-12-01')
assert.equal(P.month(today).next,'2027-01-01')
assert.equal(P.month('2026-06-10').gap,0)
const idx=P.index(db,today)
assert.equal(idx.get(today).seconds,1500)
assert.equal(idx.get(today).reviews.length,1)
assert.equal(idx.get('2027-01-02').ends[0].remaining,4500)
console.log('Periodos, límites, calendario, repasos y precisión OK')
