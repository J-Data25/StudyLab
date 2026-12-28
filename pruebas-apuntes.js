const assert = require('node:assert/strict')
const learn = require('./learning.js')
const docs = [
 learn.parse('Tema 1', ['La media aritmética es el cociente de la suma entre el número de valores.','La mediana es el valor central de una distribución ordenada.']),
 learn.parse('Tema 2', ['La clave primaria identifica cada registro de una tabla. La clave externa es una referencia a otra tabla.']),
 learn.parse('Tema 3', ['Un histograma es una representación de la distribución de los datos por intervalos. Un gráfico de barras sirve para comparar cantidades entre categorías.'])
]
assert.equal(learn.parse('Escaneado', ['','']).rows.length,0)
assert.deepEqual(learn.summary(docs[0],2).map(r=>r.page),[1,2])
for(const mode of ['test','oral','written']){
 for(let run=0;run<25;run++){
  const mixed=learn.questions(docs,mode,3)
  assert.equal(new Set(mixed.map(q=>q.name)).size,3)
  for(const q of mixed){
    assert.ok(docs.find(d=>d.name===q.name).rows.some(r=>r.page===q.page&&r.text===q.text))
    assert.ok(!q.prompt.includes('undefined'))
    if(mode==='test'){
     assert.equal(q.options.filter(v=>v===q.answer).length,1)
     assert.ok(q.prompt.includes('____'))
     assert.ok(q.text.includes(q.answer))
    }
  }
  assert.ok(learn.questions(docs.slice(1),mode,30).every(q=>q.name!=='Tema 1'))
 }
}
console.log('Resúmenes, fuentes, opciones y cobertura por tema verificados')
