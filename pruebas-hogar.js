const assert=require('node:assert/strict')
const Nest=require('./hogar.js')
let db={}
for(let i=1;i<=9;i++){
 const date='2026-12-0'+i
 assert.equal(Nest.state(db,date,899).ready,false)
 const s=Nest.state(db,date,900)
 assert.equal(s.ready,true)
 const gift=Nest.gifts[i-1]
 if(gift)assert.equal(Nest.update(s,...gift,date),undefined)
 db.room=Nest.update(s,-1,null,date)
 const after=Nest.state(JSON.parse(JSON.stringify(db)),date,1800)
 assert.equal(after.days.length,i)
 assert.equal(Nest.update(after,-1,null,date),undefined)
 if(gift){
  db.room=Nest.update(after,...gift,date)
  assert.equal(Nest.state(db,date,0).choices[gift[0]],gift[1])
 }
}
assert.deepEqual(db.room.choices,[3,3,3])
assert.deepEqual(Nest.state({room:{days:[null,'bad'],choices:[9,-1,{}]}},'2026-12-20',1).choices,[0,0,0])
console.log('OK · 9 días, 7 premios, umbral, persistencia, duplicados y datos incompletos')
