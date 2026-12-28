const assert = require('node:assert/strict')
const {stats,valid,clock,monday,day} = require('./metrics.js')
const s={id:'a',subject:'SQL',topic:'JOIN',note:'',date:'2025-01-01',total:3600,pause:600,lost:300,questions:10,right:8,interruptions:1}
const db={version:1,subjects:['SQL'],sessions:[s],goal:3600}
assert.ok(valid(db))
for(const bad of [{pause:3300},{right:11},{total:-5},{subject:'X'},{date:'2025-02-29'},{lost:1.9}]){
  assert.equal(valid({...db,sessions:[{...s,...bad}]}),false)
}
assert.equal(stats([s]).focus,2700)
assert.equal(stats([s]).concentration,90)
assert.equal(stats([s]).accuracy,80)
assert.equal(stats([]).accuracy,null)
assert.equal(stats([s,{...s,right:0,questions:30}]).accuracy,20)
assert.equal(stats([s,{...s,pause:0,total:1000,lost:0}]).concentration,92.5)
assert.equal(monday('2026-01-04'),'2025-12-29')
for (const mode of ['pause','lost','focus']){
  assert.deepEqual(clock({...s,stamp:2000,mode},7200),{total:3605,pause:mode==='pause'?605:600,lost:mode==='lost'?305:300})
}
console.log('Pruebas de StudyLab superadas')
