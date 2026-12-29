'use strict'
const Agenda=(()=>{
 const {shift,net}=typeof module==='undefined'?SL:require('./metrics.js')
 const days=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/86400000)
 const key=x=>JSON.stringify([x.subject,x.topic.trim().toLowerCase()])
 const stages=[1,3,7,14,30,60]
 function rate(card,success,today){
  const step=success?Math.min(stages.length,card.step+1):0
  return {...card,step,due:shift(today,step?stages[step-1]:1)}
 }
 function schedule(db,today){
  const groups=new Map()
  for(const s of db.sessions){
   if(s.date>today)continue
   const k=key(s)
   if(!groups.has(k))groups.set(k,[])
   groups.get(k).push(s)
  }
  return (db.plans||[]).map((p,index)=>{
   const list=(groups.get(key(p))||[]).filter(s=>s.date>=p.start&&s.date<=p.end)
   const sum=a=>a.reduce((n,s)=>n+net(s),0)
   const done=sum(list),now=sum(list.filter(s=>s.date===today))
   const left=days(today,p.end),remaining=Math.max(0,p.minutes*60-done)
   const quota=left<0?0:Math.ceil((remaining+now)/(left+1)/60)*60
   const block=Math.min(remaining,Math.max(0,quota-now))
   return {...p,index,done,now,left,remaining,quota,block}
  }).sort((a,b)=>Number(!a.block)-Number(!b.block)||a.end.localeCompare(b.end)||b.block-a.block)
 }
 function validate(db){
  const str=(s,n)=>typeof s==='string'&&s.trim()&&s.length<=n
  const date=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&shift(d,0)===d
  const {plans=[],deck=[]}=db
  return Array.isArray(plans)&&plans.every(p=>p&&db.subjects.includes(p.subject)&&str(p.topic,100)&&date(p.start)&&date(p.end)&&p.start<=p.end&&Number.isInteger(p.minutes)&&p.minutes>0&&p.minutes<=60000)
    &&new Set(plans.map(key)).size===plans.length&&Array.isArray(deck)&&deck.every(c=>c&&str(c.front,4000)&&str(c.back,4000)&&str(c.source,300)&&date(c.due)&&Number.isInteger(c.step)&&c.step>=0&&c.step<=stages.length)
 }
 function add(cards,items,today){
  const out=cards.slice(),known=new Set(cards.map(c=>JSON.stringify([c.front,c.back])))
  for(const q of items){
   const id=JSON.stringify([q.prompt,q.text])
   if(known.has(id))continue
   known.add(id)
   out.push({front:q.prompt,back:q.text,source:(q.name+' · pág. '+q.page).slice(0,300),step:0,due:today})
  }
  return out
 }
 return {key,schedule,rate,validate,add}
})()
if(typeof module!=='undefined')module.exports=Agenda
