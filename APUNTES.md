# StudyLab 2.0 · Del temario al examen

Abre **Apuntes** en la aplicación servida por HTTP. Usa **Seleccionar PDF** para combinar, por ejemplo, los temas 1, 2 y 3. También puedes arrastrarlos o pegar texto. Cada casilla cambia los temas que entran en el resumen y en el examen.

## Qué hace la aplicación

- El resumen selecciona hasta 3, 5 o 10 frases por documento. Conserva su orden y número de página. Puedes descargar el resultado en texto.
- Elige asignatura, modalidad y hasta 30 preguntas. El número real depende del contenido legible. Se alternan los documentos para repartir las preguntas.
- **Tipo test** oculta un concepto y ofrece alternativas extraídas de los temas marcados. La corrección comprueba la respuesta literal del fragmento. Los distractores pueden ser plausibles en otros contextos.
- **Desarrollo** permite escribir, revelar la fuente y autoevaluarse.
- **Oral** muestra una pregunta y permite escucharla con la síntesis de voz del dispositivo. Puedes responder sin micrófono o grabar hasta tres minutos, escucharte y revisar la respuesta original. Requiere permisos para grabar y HTTPS o localhost. La disponibilidad de voces depende del navegador.
- La revisión indica resultados por tema y permite repetir los errores. Guarda el resultado para sumar una sesión al historial. Si el cronómetro ya estaba en marcha, puedes finalizarlo con las respuestas del examen.
- Al guardar una sesión nueva se muestra el tiempo efectivo, el progreso semanal, una cita con su fuente y una acción concreta para repasar.

## Método y límites

[learning.js](learning.js) segmenta el texto, pondera términos frecuentes y definiciones, prioriza variedad de páginas y genera preguntas mediante reglas en español. No utiliza un modelo generativo. Contrasta siempre las frases con el PDF, especialmente si tiene columnas, tablas o fórmulas. No incluye OCR ni evaluación semántica. Límite por archivo de 25 MB, 250 páginas y un millón de caracteres, con hasta diez temas.

Los documentos se procesan en memoria en el navegador mediante PDF.js 5.6.205 de Mozilla ([licencia Apache 2.0](PDFJS-LICENSE.txt)). El código de la aplicación no envía los archivos ni el audio a un servidor. La lectura en voz alta utiliza las voces del sistema, que pueden ser remotas. Las grabaciones se descartan al cambiar de pregunta o salir. Recargar borra los apuntes y el examen. Solo se conserva en el historial lo que confirmes al guardar, incluidos los nombres de los temas y las páginas de repaso en las notas.

Para ejecutar las pruebas de cobertura, abre una terminal en la raíz y ejecuta `node pruebas-apuntes.js`.
