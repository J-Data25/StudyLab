'use strict'
// Extractive study tools. Each item retains the original sentence and its page.
const Learn=(()=>{
 const trim=s=>s.replace(/\s+/g,' ').trim()
 const norm=s=>s.toLocaleLowerCase('es').normalize('NFD').replace(/\p{M}/gu,'')
 const stop=new Set(norm('a ante con como los las del para por que porque desde donde sin según sobre hasta entre son sus unos unas se este esta estos estas ese esa ello mediante todas todos otra otro otras otros también cada mismo misma puede pueden cuando será más pero antes tanto todo hay así como caso forma ejemplo solo tiene hacer esto bajo mientras también cual cuales fuera dicha dicho ser sido aquí tras debe deben depende donde través durante permite consiste encuentra sirve hace parte principal utiliza diversos distintas distintos diferentes importante llamado llama página tema unidad capítulo figura siguiente dentro entre ellos ellas gran tipo tipos algunas algunos the and for with from that this are which was will have into such').split(' '))
 const tokens=s=>(s.match(/[\p{L}][\p{L}\d-]*/gu)||[]).filter(t=>(t.length>=4||/^[A-Z]{2,}$/.test(t))&&!stop.has(norm(t)))
 function shuffle(arr){
  const copy=arr.slice()
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
  return copy
 }
 const predicate=/^(.{2,75}?)\s+(se define como|se caracteriza por|se utiliza para|se usa para|se encarga de|es un[ao]?|es el|es la|es|son|consiste en|permite[n]?|representa[n]?|mide[n]?|sirve[n]? para|se compone[n]? de|contiene[n]?|indica[n]?|describe[n]?|requiere[n]?|produce[n]?|almacena[n]?|transforma[n]?|determina[n]?|depende[n]? de|is|are)\s+(.{12,})$/iu
 function parse(name,pages){
  const lines=pages.map(t=>t.replace(/(\p{L})-\n(?=\p{Ll})/gu,'$1').split(/\n+/).map(trim).filter(Boolean))
  const repeats=new Map()
  lines.forEach(ls=>new Set([ls[0],ls.at(-1)]).forEach(l=>repeats.set(l,(repeats.get(l)||0)+1)))
  const rows=[],freq=new Map(),seen=new Set()
  const splitter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('es',{granularity:'sentence'}):null
  lines.forEach((ls,p)=>{
   let paragraph=''
   function flush(){
    const t=trim(paragraph);paragraph=''
    const phrases=splitter?Array.from(splitter.segment(t),x=>x.segment):t.split(/(?<=[.!?])\s+/)
    for(const sentence of phrases){
     const text=trim(sentence).replace(/^[\s•▪·–-]+/,'')
     if(text.length<20||text.length>650||/https?:|\.{4,}/i.test(text)||seen.has(norm(text)))continue
     const words=[...new Map(tokens(text).map(w=>[norm(w),w])).values()]
     if(words.length<2)continue
     seen.add(norm(text))
     const match=text.match(predicate)||text.match(/^([^:]{2,60})(:)\s+(.{12,})$/u)
     const def=match&&!/[,;!?]/.test(match[1])&&tokens(match[1]).length?match:null
     for(const w of words)freq.set(norm(w),(freq.get(norm(w))||0)+1)
     rows.push({text,page:p+1,name,words,def,index:rows.length})
    }
   }
   ls.forEach((l,i)=>{
    if(/^([Pp]ág(ina)?\.?\s*)?\d+(\s*\/\s*\d+)?$/.test(l)||((!i||i===ls.length-1)&&repeats.get(l)>=Math.max(3,pages.length*.6)))return
    if(/^(?:[•▪–]|\d+[.)]\s)/.test(l))flush()
    if(l.length<66&&(/^(tema |unidad |capítulo )/i.test(l)||/^[A-ZÁÉÍÓÚÑ ]{6,}$/.test(l))){flush();return}
    if(paragraph&&(/^[•▪–]/.test(l)||paragraph.length+l.length>600))flush()
    paragraph+=' '+l
    if(/[.!?;]$/.test(l)||(/^[^:]{2,50}:\s+.{12,}/.test(l)&&l.length<90))flush()
   })
   flush()
  })
  const weight=w=>Math.log1p(freq.get(norm(w))||0)
  for(const row of rows){
   row.score=row.words.reduce((a,w)=>a+weight(w),0)/Math.pow(row.words.length,.78)+(row.def?2:0)+(row.text.length<250?.5:0)
   row.words.sort((a,b)=>weight(b)-weight(a))
  }
  return {name,pages:pages.length,rows,empty:pages.filter(x=>!x.trim()).length,selected:true}
 }
 function summary(doc,n){
  const pool=doc.rows.slice().sort((a,b)=>b.score-a.score)
  const pages=new Set(),out=[]
  for(const r of pool)if(!pages.has(r.page)&&out.length<n){pages.add(r.page);out.push(r)}
  for(const r of pool)if(out.length<n&&!out.includes(r))out.push(r)
  return out.sort((a,b)=>a.index-b.index)
 }
 const strip=s=>s.replace(/^(el|la|los|las|un|una|unos|unas)\s+/i,'').replace(/[.?!;]+$/,'').trim()
 function prompt(r){
  if(!r.def){
    return '¿Qué relación establece el texto entre «'+r.words[0]+'» y «'+r.words[1]+'»?'
  }
  const [,sub,verb]=r.def
  const v=norm(verb)
  if(/^(es|son|:|is|are|se define)/.test(v))return '¿Cómo definirías «'+strip(sub)+'» según el tema?'
  if(/^(sirve|permite|se usa|se utiliza)/.test(v))return '¿Para qué se usa «'+strip(sub)+'» según el tema?'
  if(/^(se compone|consiste)/.test(v))return '¿En qué consiste «'+strip(sub)+'»?'
  return 'Explica qué indica el texto sobre «'+strip(sub)+'». Usa el concepto «'+r.words.find(w=>!norm(sub).includes(norm(w)))+'» en tu respuesta.'
 }
 function questions(docs,mode,count){
  const rows=docs.flatMap(d=>d.rows)
  const definitions=[...new Set(rows.filter(r=>r.def).map(r=>strip(r.def[1])))]
  const vocabulary=[...new Set(rows.flatMap(r=>r.words))].slice(0,2000)
  const localTerms=new Map(docs.map(d=>[d.name,{
   definitions:new Set(d.rows.filter(r=>r.def).map(r=>norm(strip(r.def[1])))),
   vocabulary:new Set(d.rows.flatMap(r=>r.words.map(norm)))
  }]))
  const queues=shuffle(docs).map(d=>[...shuffle(d.rows.filter(r=>!r.def)),...shuffle(d.rows.filter(r=>r.def))])
  const result=[],used=new Set()
  while(result.length<count&&queues.some(q=>q.length)){
   for(const q of queues){
    if(result.length>=count)break
    while(q.length){
     const r=q.pop()
     const item={name:r.name,page:r.page,text:r.text}
     if(mode==='test'){
      const whole=r.def&&definitions.length>=3&&strip(r.def[1]).length>=2
      const answer=whole?strip(r.def[1]):r.words.find(w=>!used.has('word'+norm(w)))||r.words[0]
      let alternatives=shuffle(whole?definitions:vocabulary).filter(v=>v.length>1&&!norm(r.text).includes(norm(v))&&!norm(v).includes(norm(answer)))
      const local=localTerms.get(r.name)[whole?'definitions':'vocabulary']
      const distinct=[...new Map(alternatives.map(x=>[norm(x),x])).values()]
      alternatives=[...distinct.filter(x=>local.has(norm(x))),...distinct.filter(x=>!local.has(norm(x)))].slice(0,3)
      if(alternatives.length<1)continue
      item.answer=answer
      item.options=shuffle([answer,...alternatives])
      item.prompt=whole?'____ '+r.def[2]+' '+r.def[3]:r.text.replace(new RegExp('(?<![\\p{L}0-9])'+answer+'(?![\\p{L}0-9])','giu'),'____')
      if(!item.prompt.includes('____')||norm(item.prompt).includes(norm(answer)))continue
      used.add('word'+norm(answer))
     }else item.prompt=prompt(r).replace('Usa el concepto «undefined» en tu respuesta.','')
     if(used.has(norm(item.prompt)))continue
     used.add(norm(item.prompt));result.push(item);break
    }
   }
  }
  return result
 }
 return {parse,summary,questions,shuffle}
})()
if(typeof module!=='undefined')module.exports=Learn
