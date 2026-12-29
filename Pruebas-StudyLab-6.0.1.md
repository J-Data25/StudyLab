# StudyLab 6.0.1 · Informe de pruebas

29 de diciembre de 2026 · Beta para Android y web privada

## Resultado

Con las mismas 36 simulaciones, la versión 6.0 superó 27 y falló en 9. La 6.0.1 superó las 36 con los recursos extraídos del APK firmado. Son escenarios de prueba, no una estimación del porcentaje de usuarios afectados.

| Caso | Cambio comprobado |
| --- | --- |
| Salir tras terminar un examen | Cancelar la salida conserva la nota pendiente. |
| Empezar un examen con el reloj pausado | Al aceptar se reanuda el reloj. Dos minutos previos y tres de examen suman cinco efectivos. |
| Comenzar durante una distracción | Cancelar mantiene la distracción y no inicia el examen. |
| Renombrar una asignatura desde otra pestaña | Se bloquea el cambio si el reloj de la otra pestaña ha cambiado. |
| Historial local ilegible | Una copia válida permite recuperar el historial. Se conserva el registro dañado en el dispositivo si hay espacio. |
| Copia con datos del refugio incoherentes | La restauración se rechaza antes de sustituir el historial. |
| Abrir el ejemplo mientras se hace un examen | El tiempo en el ejemplo queda fuera de la duración del examen. |
| Examen y reloj de asignaturas distintas | La nota de Python se guarda aparte. Si el reloj de SQL está activo se pide pausarlo. |
| Desglose del reloj | 77 segundos menos 63 de pausa y 9 de distracción dan 5 efectivos. Se muestran los segundos restantes. |

## Prueba interactiva en Chrome

En el perfil de pruebas se inició un bloque de SQL, se marcó una distracción, se retomó el estudio y se recargó la página en pausa. Con tres PDF de ejemplo de dos páginas se generaron tres resúmenes y un test con una pregunta por tema. La nota de Python se guardó con 2/3 aciertos (67 %) y 15 segundos. El reloj de SQL conservó 5 segundos efectivos. El refugio mantuvo Menta y Océano y un único sello. La mejora posterior de precisión visual se verificó con el reloj simulado.

## Reproducción y límites

Desde la carpeta beta601/qa del ZIP, ejecutar `node simular601.mjs` con Node.js 24. Los cuatro PDF de muestra se incluyen. El archivo pruebas.log recoge los resultados. Para probar otra versión se puede pasar la ruta absoluta de sus recursos web como argumento. Desde app/src/main/assets se pueden ejecutar también los siete archivos pruebas-*.js con Node.

Las simulaciones usan reloj y almacenamiento controlados. Entre ellas hay una con 500 sesiones aleatorias y otra con 90 exámenes. PDF.js avisó de fuentes estándar ausentes sin impedir la extracción del texto de prueba. Se verificaron la firma, el identificador de aplicación y la coincidencia de los recursos web con el APK. Quedan fuera de esta prueba la actualización en un Android físico, el micrófono real y el cierre forzoso por el sistema.
