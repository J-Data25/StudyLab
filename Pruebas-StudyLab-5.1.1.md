# StudyLab · Informe de pruebas antes de la 6.0

29 de diciembre de 2026 · Datos sintéticos · Zona horaria de Madrid

| Versión | Casos superados | Casos fallidos |
|---|---:|---:|
| 5.1 distribuida | 15 | 8 |
| 5.1.1 candidata | 23 | 0 |

## Qué fallaba

| Simulación | Resultado en 5.1 | Resultado en 5.1.1 |
|---|---|---|
| 10 min estudiando y 5 de examen, guardar primero el reloj y luego la nota | 20 min efectivos | 15 min y nota vinculada a la sesión original |
| 30 s de examen, 20 min en Inicio y 30 s más de examen | 21 min | 1 min |
| 45 s de examen, 8 min con la página oculta y 15 s más | 9 min | 1 min |
| Terminar un examen, arrancar otro cronómetro y guardar la nota anterior | Pausaba el nuevo reloj | El nuevo reloj sigue activo |
| 30 min de estudio y 25 h en pausa | La validación impedía guardar | Se guardan los 30 min efectivos y las 25 h de pausa |
| Abrir con un reloj incompleto en el almacenamiento | Se aceptaba el registro inválido | Se aparta el reloj dañado y se conserva el historial |
| Restaurar una copia en otra pestaña mientras el reloj está abierto | Permitía reemplazar los datos | Se bloquea la restauración |
| Restaurar una copia con un examen pendiente de guardar | Permitía reemplazar el historial | Pide salir del examen o guardar antes |

Los dos casos de tiempo fuera del examen comparten la misma causa. El criterio elegido es contar el tiempo con el examen visible. El cronómetro de estudio independiente continúa al cambiar de pantalla. Se admiten pausas largas hasta 30 días de duración total, con un máximo de 24 horas sin pausas. Las copias con sesiones superiores a 24 horas requieren la nueva versión. Las correcciones no reescriben sesiones antiguas.

## Cobertura

- 45 minutos totales, 5 de pausa y 10 de distracción. Resultado de 30 minutos efectivos y 75 % de concentración.
- 500 combinaciones de estudio, pausa y distracción con semilla fija. Comprobación del tiempo efectivo al segundo.
- Tres PDF sintéticos de dos páginas y otro sin texto. Extracción con PDF.js, referencias de página y rechazo del documento sin texto. El lector avisó sobre fuentes estándar en Node, pero extrajo los nueve fragmentos previstos.
- 90 exámenes de tres preguntas, 30 por modalidad. Se comprueba la cobertura de temas y la fuente de las preguntas, se selecciona la opción correcta en los test y se simulan las autoevaluaciones de desarrollo y oral. No se valoró la calidad pedagógica ni se usó micrófono.
- Metas, tarjetas duplicadas, copia y restauración con compras, errores de entrada, renombrado, cambios de año y horario, aislamiento del modo de ejemplo y conflictos de guardado.
- Se ejecutaron además los seis grupos de pruebas existentes en la revisión corregida.

## Cómo se hizo

Se extrajeron los recursos de ambos APK y se ejecutó el JavaScript de la aplicación en Node 24 con reloj, formularios, navegación y almacenamiento simulados. Las pruebas utilizan archivos PDF reales creados para este ensayo. La firma de la 5.1.1 coincide con la 5.1. El código nativo de la actividad Android se mantiene. No se instaló en un teléfono ni se modificó el sitio publicado.

## Prueba pendiente en Android antes de distribuir

1. Finalizar la sesión y descargar una copia JSON en la 5.1. Actualizar sobre esa beta y comprobar sesiones, tarjetas, monedas y metas.
2. Iniciar una sesión y un examen. Bloquear la pantalla, volver, guardar el reloj y después la nota. Verificar que hay una sola sesión. Repetir con interrupción por llamada.
3. Probar un PDF propio con tablas y varias páginas, un escaneado, una respuesta oral, reproducción y permiso de micrófono denegado.
4. Descargar y restaurar una copia en una instalación de prueba sin datos importantes. Comparar los totales y el inventario.
5. Probar sin conexión, giro de pantalla, cierre forzado y reapertura durante la pausa.

Los resultados validan los escenarios descritos. El comportamiento de Android, el teclado, la grabación, las descargas y la persistencia tras el cierre del sistema requieren comprobación física.
