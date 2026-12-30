<p align="center"><img src="StudyLab-Lua.png" width="104" alt="Lúa con su libro abierto"></p>

# StudyLab · Analítica del estudio

¿Cuánto tiempo de una sesión se dedica a estudiar y en qué temas conviene practicar más? StudyLab registra pausas, distracciones y ejercicios. El panel compara el tiempo efectivo y los aciertos por asignatura, tema y semana.

**Android 7.0.3 beta** · [Descargar para Android](https://studylab-jdata25.loftyperiwinkle32.chatgpt.site/android) · [Lanzamientos y fuentes](https://github.com/J-Data25/StudyLab/releases) · [Historial de cambios](CHANGELOG.md)

## Caso de análisis reproducible

El [CSV de ejemplo](ejemplo.csv) contiene 12 sesiones simuladas. El análisis en [Python](analizar.py) carga las filas en SQLite y ejecuta la [consulta por asignatura](informe.sql).

| Asignatura | Sesiones | Tiempo efectivo | Concentración | Aciertos |
|---|---:|---:|---:|---:|
| Python | 4 | 4 h 34 min | 95,14 % | 26/40 |

La fila de Python muestra por qué interesa cruzar indicadores. Se registró una concentración del 95,14 %, pero solo se acertó el 65 % de las preguntas. Una siguiente prueba sería agrupar los 14 fallos por tema y repetir ejercicios de dificultad comparable. Los registros dependen de lo que anota el estudiante y no permiten atribuir el resultado al tiempo dedicado.

- **Tiempo efectivo** = duración total − pausas − distracciones.
- **Concentración** = tiempo efectivo acumulado / tiempo acumulado sin pausas.
- **Aciertos** = respuestas correctas / preguntas. Se pondera por volumen y se muestra un guion cuando falta el denominador.

Para reproducir el análisis con Python 3, ejecuta desde la raíz del proyecto lo siguiente.

```bash
python analizar.py
python -m unittest
```

Para trabajar con una exportación propia, usa `python analizar.py "ruta/al/archivo.csv"`. Conserva los archivos personales fuera del repositorio.

## Probar la aplicación

1. Descarga el código desde **Code → Download ZIP** y extrae la carpeta.
2. Ejecuta `python -m http.server 8000 --bind 127.0.0.1` en la raíz y abre [StudyLab en local](http://127.0.0.1:8000).
3. Elige **Mis datos → Ver ejemplo** para explorar el panel. En **Más → Mi perfil** puedes editar el nombre, consultar rachas y ver las insignias. En **Apuntes** puedes [practicar con PDF](APUNTES.md).

La beta Android funciona en local. Las versiones normal y Prueba tienen almacenes distintos. Para cambiar de dispositivo, exporta una copia JSON desde **Mis datos**. Restaurarla sustituye el historial de destino. El CSV sirve para analizar.

## Mapa del proyecto

| Área | Archivos y uso |
|---|---|
| Interfaz web | [Inicio](index.html), [sesiones](app.js), [perfil](cuenta.js) |
| Indicadores | [Cálculos](metrics.js), [informe semanal](pulso.js), [agenda](agenda.js) |
| Aprendizaje | [PDF](apuntes.js), [práctica](learning.js), [progreso](progreso.js) |
| Lúa | [Catálogo](lua.js), [personalización](vestidor.js), [refugio](hogar.js) |
| Android y cuentas | En el paquete de fuentes de la versión 7.0.3, abre Android en Android Studio. Cuentas contiene el prototipo web de Google, Supabase y correo, pendiente de configuración e integración móvil. |
| Versiones anteriores | Historial dentro del paquete de fuentes reúne 6.5 a 7.0.2. Consulta también la [documentación hasta 6.0.1](https://github.com/J-Data25/StudyLab/blob/f281a37/README.md). |

## Calidad y límites

Con Node.js 24, ejecuta `node simular7.mjs` en la raíz. La [suite reproducible](simular7.mjs) incluye documentos sintéticos, sesiones, exámenes, compras y conflictos de sincronización simulados. Resultado para 7.0.3 **54 de 54**. Las pruebas de lógica no cubren todos los móviles ni verifican el envío real de correos.

Proyecto de [José · J-Data25](https://github.com/J-Data25) para practicar análisis de datos con Python, SQL y JavaScript. Desarrollo y documentación con asistencia de IA. [Licencia de PDF.js](PDFJS-LICENSE.txt).
