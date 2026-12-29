# StudyLab · Analítica del estudio

¿Cuánto tiempo de estudio se convierte en práctica efectiva? ¿En qué temas conviene repasar los errores? StudyLab registra sesiones, separa pausas y distracciones y compara los resultados de ejercicios por asignatura, tema y semana.

**Aplicación web en español · JavaScript · Python · SQLite · PDF.js incluido**

## StudyLab 6.0.1 · El refugio de Lúa y las sesiones de examen

Al completar 15 minutos efectivos puedes abrir el cofre diario y personalizar el refugio. El gráfico semanal permite consultar las sesiones de cada día.

La 6.0.1 separa los exámenes de otras asignaturas del cronómetro activo, protege las notas antes de salir y permite recuperar una copia válida cuando el historial local está dañado.

**36 simulaciones superadas** con los recursos del APK. Incluyen 500 sesiones aleatorias, 90 exámenes y un cambio de hora. La instalación en un teléfono físico sigue pendiente de prueba.

[Informe de pruebas](Pruebas-StudyLab-6.0.1.md) · [Proyecto Android y simulaciones reproducibles](StudyLab-Android-6.0.1.zip)

## StudyLab 5.1.1 · Correcciones de sesiones y exámenes

La nota de un examen se vincula a su sesión original para evitar duplicar minutos. El tiempo de examen excluye los periodos en los que se oculta la página o se sale del examen. También se protege la restauración de copias cuando hay una sesión o un examen pendiente.

**23 de 23 simulaciones superadas** en Node 24 con datos sintéticos, frente a 15 de 23 en la 5.1. Pendiente de validación en un teléfono Android.

[Informe de pruebas](Pruebas-StudyLab-5.1.1.md) · [Proyecto Android y simulaciones reproducibles](StudyLab-5.1.1-QA.zip)

## StudyLab 5.1 · Inicio simplificado

<img src="Inicio-5.1.jpg" alt="Inicio de StudyLab con una sesión de SQL de ejemplo" width="300">

Un botón para empezar o retomar el estudio. Toca **Esta semana** para abrir el resumen, **Progreso** para ver a Lúa y **Más** para acceder al historial, los análisis y las copias.

[Proyecto Android 5.1](StudyLab-Android-5.1.zip) · La beta se instala por separado. Termina la sesión y exporta una copia desde Mis datos en la 5.0 antes de restaurar en la 5.1 vacía. La restauración sustituye los datos del destino.

Prueba la prioridad de las sugerencias con `node pruebas-inicio.js`.


## StudyLab 5.0 · Qué estudiar hoy

La portada propone retomar la sesión abierta, avanzar en la meta más próxima, repasar las tarjetas pendientes o dedicar 15 minutos al tema con menor porcentaje de aciertos. El calendario de **Mi plan** combina sesiones guardadas, fechas límite y próximos repasos. Las tarjetas atrasadas aparecen hoy. El modo concentración simplifica los controles durante una sesión.

### Cómo interpretar el informe

La meta semanal va de lunes a domingo. El informe compara los últimos siete días, incluido hoy, con los siete anteriores. Los porcentajes se calculan sobre los totales y sus diferencias se expresan en puntos porcentuales. Si faltan datos se indica que no hay comparación. La recomendación usa los temas con cinco o más preguntas y menos del 80 % de aciertos. Es una regla de priorización, no una estimación del nivel académico.

Con los datos de ejemplo, abre **Informe de 7 días** para contrastar tiempo, concentración y aciertos. Después elige una fecha en **Próximos 7 días** y comprueba sus tareas.

[Proyecto Android 5.0](StudyLab-Android-5.0.zip) · Las betas distribuidas 3.1, 4.0 y 5.0 comparten paquete y certificado. La clave de prueba queda fuera del proyecto.

Ejecuta `node pruebas-pulso.js` para comprobar los límites de los periodos, los cálculos por tema y los cambios de mes y de año.

## StudyLab 4.0 · Mi plan

Crea una meta por asignatura y tema con un total de minutos y una fecha límite. La agenda prioriza el vencimiento más próximo y reparte el trabajo entre los días restantes, incluido hoy. El cronómetro propone bloques de hasta 25 minutos. Solo cuentan los segundos efectivos de las sesiones guardadas del mismo tema desde el día de creación de la meta.

Crea tarjetas a mano o guarda los fallos de un examen. Al hacerlo conservas la pregunta, el fragmento original y la referencia de página en el dispositivo y en las copias JSON. El repaso es una autoevaluación. Los intervalos son 1, 3, 7, 14, 30 y 60 días. Un fallo reinicia la serie al día siguiente. Las tarjetas no dan XP adicionales.

[Proyecto Android 4.0](StudyLab-Android-4.0.zip) · La beta distribuida usa el mismo paquete y certificado que la 3.1. El proyecto no incluye claves. Descarga una copia de tus datos antes de actualizar.

Las pruebas de agenda se ejecutan con `node pruebas-plan.js`. Cubren el cambio de año, la exclusión de pausas y distracciones, las fechas vencidas, los duplicados y la compatibilidad con los datos anteriores.

## StudyLab 3.1 · El vestidor de Lúa

Cada 150 XP se gana un nivel sin límite. Lúa recibe 11 piezas gratuitas hasta el nivel 100 y su halo evoluciona cada 25 niveles a partir del 100. El vestidor añade 25 artículos de seis categorías. Se pueden probar antes de gastar las monedas virtuales de las misiones.

| Misión | XP extra | Monedas |
|---|---:|---:|
| 25 minutos efectivos en un día | 15 | 10 |
| 5 preguntas en un día | 10 | 5 |
| 3 días de 5 minutos efectivos en la semana | 40 | 25 |
| 120 minutos efectivos en la semana | 30 | 20 |

Hay 102 insignias. Las 20 de concentración usan el mejor porcentaje de tiempo efectivo sobre tiempo sin pausas en una sesión de al menos cinco minutos sin contar pausas. Un récord del 83 % desbloquea todos los hitos hasta el 80 %. El historial determina los premios. Si borras sesiones, las piezas compradas se conservan y las monedas futuras cubren cualquier diferencia.

[Proyecto Android 3.1](StudyLab-Android-3.1.zip) · La beta se instala por separado. Termina la sesión y descarga una copia desde Mis datos en 3.0. Restáurala en la 3.1 vacía y verifica el historial antes de retirar la anterior.

Ejecuta `node pruebas-lua.js` para comprobar los hitos, el saldo, el equipamiento y la progresión por encima del nivel 1000.

## StudyLab 3.0 · Progreso y beta Android

El panel transforma las sesiones en un calendario de 12 semanas, rachas, cuatro misiones y nueve medallas. Lúa, el búho de StudyLab, gana accesorios en los niveles 2, 5 y 10. El modo oscuro se activa con la luna de la cabecera.

- Cada minuto efectivo suma 1 XP. Cada 150 XP se gana un nivel.
- La racha cuenta los días consecutivos con al menos cinco minutos efectivos. Si todavía no has estudiado hoy, la racha de ayer sigue disponible.
- Los premios diarios son 15 XP por 25 minutos y 10 XP por responder cinco preguntas. Los semanales son 40 XP por tres días de estudio y 30 XP por dos horas efectivas.
- El cálculo usa el historial completo y se actualiza al corregir o restaurar datos. Se puede verificar con `node pruebas-progreso.js`.

[Proyecto Android para desarrollo](StudyLab-Android-3.0.zip) · Incluye el código Java, configuración de Gradle, recursos locales y plan de pruebas. La beta se ha compilado y su firma se ha verificado. Pendiente de validación en dispositivos físicos. El historial web y el de Android son independientes. Para trasladar las sesiones, exporta y restaura el JSON desde **Mis datos**.

## Novedades de StudyLab 2.0

En **Apuntes** puedes combinar varios PDF, descargar un resumen con referencias de página y practicar con test, preguntas de desarrollo o examen oral. El test se corrige automáticamente. Las preguntas abiertas y orales se autoevalúan con la fuente original. Guarda los resultados en el historial o repite los fallos. Cada sesión guardada incluye una cita motivadora y un consejo de repaso.

[Guía de apuntes, exámenes y privacidad](APUNTES.md)

## Probar la aplicación

1. Descarga el repositorio desde **Code → Download ZIP** y extrae la carpeta.
2. Abre una terminal en la carpeta que contiene `index.html`. Con Python 3 instalado, ejecuta `python -m http.server 8000 --bind 127.0.0.1` (en Windows también sirve `py -m http.server 8000 --bind 127.0.0.1`).
3. Abre [StudyLab en local](http://127.0.0.1:8000). En **Mis datos → Ver ejemplo** puedes explorar sesiones simuladas sin modificar tu historial. Para detener el servidor, usa Ctrl+C.

### De una sesión a una decisión

- **Asignaturas.** Crea tus materias o renombra las iniciales. El cambio de nombre conserva las sesiones asociadas.
- **Estudiar.** Escribe un tema y elige una meta de 25, 45, 60 o 90 minutos, o estudia sin límite. El cronómetro continúa al cambiar de pestaña y al superar la meta. Usa Pausar para un descanso previsto y Me he distraído para una interrupción.
- **Finalizar.** Revisa los minutos y añade preguntas, aciertos y notas. Si no has hecho ejercicios, deja ambas cifras a cero. También puedes registrar una sesión anterior a mano.
- **Resumen.** La meta inicial es de diez horas efectivas de lunes a domingo. Puedes cambiarla. El gráfico muestra la semana natural y las últimas sesiones incluyen fechas anteriores.
- **Análisis.** Filtra por asignatura y periodo. Compara el tiempo efectivo y los aciertos. Con al menos cinco preguntas de un mismo tema, el panel destaca un tema con el menor porcentaje de acierto para orientar el repaso.
- **Historial.** Corrige o elimina sesiones. Para exportar todas, elige Todo el historial y Todas las asignaturas.

## Caso reproducible

[El CSV de ejemplo](ejemplo.csv) contiene 12 sesiones simuladas del 22 al 28 de diciembre de 2026. La demostración integrada mueve las fechas con el calendario. En la terminal, ejecuta:

```bash
python analizar.py
python -m unittest
node pruebas.js
```

El primer comando lee el CSV, comprueba los datos, los carga en SQLite en memoria y ejecuta [la consulta por asignatura](informe.sql). El segundo contrasta la exportación con el panel. El tercero verifica el reloj, las fechas, la validación y las métricas con Node.js 18 o posterior. Para repetir el análisis con tu archivo, ejecuta `python analizar.py "ruta/al/archivo.csv"`.

| Asignatura | Sesiones | Tiempo efectivo | Concentración | Aciertos |
| --- | ---: | ---: | ---: | ---: |
| Python | 4 | 4 h 34 min | 95,14 % | 26/40 |
| Business Intelligence | 4 | 3 h 58 min | 92,97 % | 30/40 |
| SQL | 3 | 2 h 38 min | 94,05 % | 26/30 |
| Inglés | 1 | 37 min | 90,24 % | 9/10 |

**Lectura del ejemplo.** Python acumula más tiempo efectivo y presenta la tasa de aciertos más baja (65 %). Para el siguiente repaso, se podrían clasificar los 14 errores y repetir ejercicios de dificultad comparable. El 90 % de inglés procede de una sola sesión. Las diferencias de dificultad y tamaño de muestra impiden atribuir las notas al tiempo dedicado.

## Modelo de datos y cálculos

Cada fila exportada representa una sesión. El CSV usa UTF-8 y punto y coma como separador. Las duraciones se guardan en segundos, incluso cuando la interfaz muestra minutos.

| Campos | Significado |
| --- | --- |
| fecha, asignatura, tema | Día local de inicio y categorías de análisis |
| total_s, pausas_s, distraccion_s | Tiempo transcurrido y dos categorías excluyentes |
| efectivo_s | Total menos pausas y distracciones |
| interrupciones | Número de distracciones registradas |
| preguntas, aciertos | Ejercicios evaluados y respuestas correctas |
| notas | Texto opcional de repaso |

- **Concentración** = suma de tiempo efectivo / suma de tiempo sin pausas. Una hora con diez minutos de descanso y cinco de distracción aporta 45 minutos efectivos y un 90 % de concentración.
- **Aciertos** = suma de aciertos / suma de preguntas. Con cero preguntas se muestra un guion. Los porcentajes se calculan sobre las sumas para ponderar las sesiones por su volumen.
- Las sesiones que cruzan medianoche se asignan al día de inicio. El registro admite hasta 24 horas por sesión. La concentración depende de que se marquen las interrupciones y el rendimiento depende de la evaluación introducida.

## Privacidad y mantenimiento

El historial y el reloj se guardan en el almacenamiento local del navegador, por dispositivo y dirección web. No hay sincronización automática ni envío de sesiones a GitHub. Evita el modo incógnito. Antes de borrar datos o cambiar de dispositivo, finaliza la sesión y usa **Mis datos → Descargar copia**. Restaurar el JSON sustituye el historial tras confirmación. El CSV sirve para analizar, no para restaurar.

La interfaz está en [index.html](index.html), [style.css](style.css) y [app.js](app.js). [metrics.js](metrics.js) contiene las reglas de cálculo. [analizar.py](analizar.py) reproduce los indicadores fuera del navegador.

Proyecto personal de aprendizaje de Python, SQL y análisis de datos de [J-Data25](https://github.com/J-Data25). Implementación y documentación desarrolladas con asistencia de IA. Los datos del repositorio son simulados.
