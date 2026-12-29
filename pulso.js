'use strict'
const Pulse=(()=>{
 const {shift,stats,net}=typeof module==='undefined'?SL:require('./metrics.js')
 const agenda=typeof module==='undefined'?Agenda:require('./agenda.js')
 function week(db,today,offset=0){
  const end=shift(today,offset*7),start=shift(end,-6),before=shift(start,-7)
  const data=db.sessions.filter(s=>s.date>=before&&s.date<=end)
  const now=data.filter(s=>s.date>=start),prev=data.filter(s=>s.date<start)
  const topics=new Map()
  for(const s of now){
   const k=agenda.key(s)
   if(!topics.has(k))topics.set(k,[])
   topics.get(k).push(s)
  }
  const weak=[...topics.values()].map(a=>({...stats(a),subject:a[0].subject,topic:a[0].topic})).filter(x=>x.questions>=5&&x.accuracy<80).sort((a,b)=>a.accuracy-b.accuracy||b.questions-a.questions)[0]
  const bars=Array.from({length:7},(_,i)=>{
   const date=shift(start,i)
   return {date,current:stats(now.filter(s=>s.date===date)).focus,previous:stats(prev.filter(s=>s.date===shift(date,-7))).focus}
  })
  return {start,end,before,now:stats(now),prev:stats(prev),weak,bars}
 }
 function month(date){
  const first=date.slice(0,7)+'-01',next=shift(first,32).slice(0,7)+'-01'
  const gap=(new Date(first+'T12:00:00').getDay()+6)%7
  const days=Array.from({length:Number(shift(next,-1).slice(-2))},(_,i)=>shift(first,i))
  return {first,next,previous:shift(first,-1).slice(0,7)+'-01',gap,days}
 }
 function index(db,today){
  const events=new Map()
  function get(date){
   if(!events.has(date))events.set(date,{sessions:[],seconds:0,ends:[],reviews:[]})
   return events.get(date)
  }
  db.sessions.forEach(s=>{const e=get(s.date);e.seconds+=net(s);e.sessions.push(s)})
  agenda.schedule(db,today).forEach(p=>get(p.end).ends.push(p))
  ;(db.deck||[]).forEach(c=>get(c.due<today?today:c.due).reviews.push(c))
  return events
 }
 return {week,month,index}
})()
if(typeof module!=='undefined')module.exports=Pulse
