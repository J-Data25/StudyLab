-- Calculamos razones de sumas para ponderar por duración y número de preguntas.
SELECT asignatura,
       COUNT(*) AS sesiones,
       COUNT(DISTINCT fecha) AS dias,
       SUM(total_s) AS segundos_totales,
       SUM(efectivo_s) AS segundos_efectivos,
       ROUND(100.0 * SUM(efectivo_s) / NULLIF(SUM(total_s - pausas_s),0), 2) AS foco_pct,
       SUM(aciertos) AS aciertos,
       SUM(preguntas) AS preguntas,
       ROUND(100.0 * SUM(aciertos) / NULLIF(SUM(preguntas),0), 2) AS aciertos_pct
FROM sesiones
GROUP BY asignatura
ORDER BY segundos_efectivos DESC, asignatura;
