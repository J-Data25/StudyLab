"""Reproduce el panel de StudyLab desde un CSV local, sin dependencias externas."""
import csv
import sqlite3
import sys
from pathlib import Path
from datetime import date

BASE = Path(__file__).resolve().parent
HEADERS = "fecha asignatura tema total_s pausas_s distraccion_s efectivo_s interrupciones preguntas aciertos notas".split()


def read_rows(path):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.reader(stream, delimiter=";")
        if next(reader, None) != HEADERS:
            raise ValueError("Cabecera distinta del CSV de StudyLab")
        for i, row in enumerate(reader, 2):
            try:
                if len(row) != len(HEADERS) or not all(v.strip() for v in row[:3]):
                    raise ValueError()
                date.fromisoformat(row[0])
                numbers = list(map(int, row[3:10]))
                total, pause, lost, focus, _, questions, right = numbers
                if (min(numbers) < 0 or total > 86400 or focus <= 0
                        or focus != total - pause - lost or right > questions):
                    raise ValueError()
            except ValueError as exc:
                raise ValueError(f"Registro {i} incompatible. Revisa fecha, tiempos y aciertos.") from exc
            yield (*row[:3], *numbers, row[-1])


def report(path):
    db = sqlite3.connect(":memory:")
    db.row_factory = sqlite3.Row
    try:
        db.execute("""CREATE TABLE sesiones (
            fecha TEXT, asignatura TEXT, tema TEXT, total_s INTEGER, pausas_s INTEGER,
            distraccion_s INTEGER, efectivo_s INTEGER, interrupciones INTEGER,
            preguntas INTEGER, aciertos INTEGER, notas TEXT)""")
        db.executemany("INSERT INTO sesiones VALUES (?,?,?,?,?,?,?,?,?,?,?)", read_rows(path))
        return list(db.execute((BASE / "informe.sql").read_text(encoding="utf-8")))
    finally:
        db.close()


if __name__ == "__main__":
    try:
        results = report(Path(sys.argv[1]) if len(sys.argv) > 1 else BASE / "ejemplo.csv")
    except (OSError, ValueError, csv.Error, OverflowError) as error:
        raise SystemExit(str(error))
    print("Asignatura | Sesiones | Tiempo efectivo | Concentración | Aciertos")
    for r in results:
        h, rest = divmod(r["segundos_efectivos"], 3600)
        score = "—" if r["aciertos_pct"] is None else f'{r["aciertos_pct"]}%'
        print(r["asignatura"], r["sesiones"], f"{h}h {rest//60}m {rest%60}s",
              f'{r["foco_pct"]}%', score, sep=" | ")
