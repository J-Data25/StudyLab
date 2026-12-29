'use strict';
const SL = (() => {
  function day(date=new Date()){
    return [date.getFullYear(),date.getMonth()+1,date.getDate()].map(x=>String(x).padStart(2,'0')).join('-')
  }
  function shift(key,offset){
    const d = new Date(key+'T12:00:00')
    d.setDate(d.getDate()+offset)
    return day(d)
  }
  const monday = key=>shift(key,-((new Date(key+'T12:00:00').getDay()+6)%7))
  const net = s=>s.total-s.pause-s.lost
  function stats(list){
    const sum=k=>list.reduce((a,b)=>a+b[k],0)
    const total=sum('total'),pause=sum('pause'),lost=sum('lost'),focus=total-pause-lost
    return {total,pause,lost,focus,count:list.length,days:new Set(list.map(s=>s.date)).size,
      concentration:total>pause?100*focus/(total-pause):null,
      accuracy:sum('questions')?100*sum('right')/sum('questions'):null,
      questions:sum('questions'),right:sum('right'),interruptions:sum('interruptions')}
  }
  function valid(db){
    const int=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max
    const name=(s,n)=>typeof s==='string'&&s.trim().length>0&&s.length<=n
    const distinct=a=>new Set(a).size===a.length
    return db?.version===1&&int(db.goal,604800)&&db.goal>0&&Array.isArray(db.subjects)&&db.subjects.length>0&&
      distinct(db.subjects.map(x=>x.toLowerCase()))&&db.subjects.every(x=>name(x,40))&&
      Array.isArray(db.sessions)&&distinct(db.sessions.map(s=>s.id))&&db.sessions.every(s=>
        /^[a-z0-9-]{1,60}$/i.test(s.id)&&typeof s.id==='string'&&db.subjects.includes(s.subject)&&
        name(s.topic,100)&&typeof s.note==='string'&&s.note.length<=600&&/^\d{4}-\d{2}-\d{2}$/.test(s.date)&&
        shift(s.date,0)===s.date&&s.date<=day()&&int(s.total,2592000)&&net(s)>0&&int(s.pause,2592000)&&s.total-s.pause<=86400&&
        int(s.lost,86400)&&int(s.interruptions,99999)&&int(s.questions,99999)&&int(s.right,s.questions))
  }
  function clock(t,now){
    const span=Math.max(0,Math.floor((now-t.stamp)/1000))
    return {total:t.total+span,pause:t.pause+(t.mode==='pause'?span:0),lost:t.lost+(t.mode==='lost'?span:0)}
  }
  return {day,shift,monday,net,stats,valid,clock}
})()
if(typeof module!=='undefined') module.exports=SL
