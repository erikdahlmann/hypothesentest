# Der Hypothesentest · Video und Übungen

Erklärvideo (`index.html`, `hypothesentest.mp4`) und Übungsseite (`uebungen/`) zum Signifikanztest für den Mathe-LK Q2.

`uebungen/`: 15 Aufgaben in vier Stufen (rechtsseitig, linksseitig, beidseitig, Test selbst wählen), fester Rechner,
Histogramm je Aufgabe (Annahmebereich grün, Ablehnungsbereich rot, Erwartungswert, Ergebnis-Pfeile), Ergebnisprüfung, Musterlösungen.

Die Aufgaben stehen in `uebungen/aufgaben.js`. Die Datei wird erzeugt, alle Zahlen werden dabei gerechnet:
`python3 _planung/bau_aufgaben.py` (Ordner `_planung/` ist nicht im Repo).

Die Seite läuft ohne Build, braucht aber einen Webserver (ES-Modul): `python3 -m http.server 8904`
