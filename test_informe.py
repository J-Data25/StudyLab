import unittest
from analizar import BASE, report


class PanelTest(unittest.TestCase):
    def test_exportacion_demo(self):
        rows = report(BASE / 'ejemplo.csv')
        self.assertEqual(len(rows), 4)
        self.assertEqual(sum(r['sesiones'] for r in rows), 12)
        self.assertEqual(sum(r['segundos_efectivos'] for r in rows), 707 * 60)
        self.assertEqual(sum(r['aciertos'] for r in rows), 91)
        self.assertEqual(sum(r['preguntas'] for r in rows), 120)
        self.assertEqual(rows[0]['asignatura'], 'Python')
        self.assertEqual(rows[0]['segundos_efectivos'], 274 * 60)
