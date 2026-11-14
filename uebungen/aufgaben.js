// erzeugt von _planung/bau_aufgaben.py, nicht von Hand ändern. Alle Zahlen sind dort gerechnet.
// stufe: 1 rechtsseitig, 2 linksseitig, 3 beidseitig, 4 Test selbst wählen.
// histo: "h0" = Histogramm erscheint nach der Nullhypothese, "loesung" = erst mit Grenze oder Musterlösung.
export const AUFGABEN = [
 {
  "nr": 1,
  "stufe": 1,
  "titel": "Neue Torwarthandschuhe",
  "bild": "01-elfmeter",
  "text": "Ein Torwart hält im Training bisher 20 % aller Elfmeter. Mit neuen Handschuhen will er besser sein. Er lässt 50 Elfmeter auf sich schießen. Getestet wird rechtsseitig mit dem Signifikanzniveau 5 %.",
  "n": 50,
  "p": 0.2,
  "ptex": "0{,}2",
  "seite": "r",
  "kl": null,
  "kr": 16,
  "histo": "h0",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.2,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Die Handschuhe ändern nichts. Die Haltequote bleibt bei 20 %.",
     "H_0\\colon\\ p = 0{,}2"
    ]
   },
   {
    "frage": "Welche Gegenhypothese passt?",
    "wahl": [
     "\\(p > 0{,}2\\)",
     "\\(p < 0{,}2\\)",
     "\\(p \\neq 0{,}2\\)"
    ],
    "richtig": 0,
    "loesung": [
     "p:Der Verdacht: Mit den Handschuhen hält er mehr Elfmeter.",
     "H_1\\colon\\ p > 0{,}2",
     "p:Der Test ist rechtsseitig. Wir schneiden am rechten Rand ab."
    ]
   },
   {
    "frage": "\\(X\\) ist die Anzahl der gehaltenen Elfmeter. Welchen Wert erwartest du für \\(X\\), wenn \\(H_0\\) stimmt?",
    "erg": 10.0,
    "tol": 0.01,
    "platz": "z. B. 12",
    "loesung": [
     "\\mu = n\\cdot p = 50\\cdot 0{,}2 = 10",
     "p:Im Histogramm liegt hier die Mitte der Verteilung."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Bestimme den Ablehnungsbereich \\(\\{k;\\,\\dots;\\,50\\}\\) zum Signifikanzniveau 5 %. Gib \\(k\\) an.",
    "erg": 16,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Suche mit dem Rechner die kleinste Zahl \\(k\\), für die \\(P(X\\ge k)\\) höchstens 0,05 ist.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 50\\) und \\(p = 0{,}2\\).",
     "P(X\\ge 15) \\approx 0{,}0607 > 0{,}05",
     "P(X\\ge 16) \\approx 0{,}0308 \\le 0{,}05",
     "p:Ablehnungsbereich: \\(\\{16;\\,\\dots;\\,50\\}\\). Annahmebereich: \\(\\{0;\\,\\dots;\\,15\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.0308,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\ge 16) \\approx 0{,}0308",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 14,
    "frage": "Der Torwart hält 14 der 50 Elfmeter. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:14 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. So ein Ergebnis kann Zufall sein. Eine Verbesserung ist nicht nachgewiesen."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 17,
    "frage": "Der Torwart hält 17 der 50 Elfmeter. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:17 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Die Handschuhe helfen vermutlich wirklich."
    ]
   }
  ]
 },
 {
  "nr": 2,
  "stufe": 1,
  "titel": "Das neue Medikament",
  "bild": "02-medikament",
  "text": "Die bisherige Therapie hilft 60 % der Patienten. Ein neues Medikament soll besser sein. Es wird an 40 Patienten getestet. Getestet wird rechtsseitig mit dem Signifikanzniveau 5 %.",
  "n": 40,
  "p": 0.6,
  "ptex": "0{,}6",
  "seite": "r",
  "kl": null,
  "kr": 30,
  "histo": "h0",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.6,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Das neue Medikament ist nicht besser. Es hilft auch nur 60 % der Patienten.",
     "H_0\\colon\\ p = 0{,}6"
    ]
   },
   {
    "frage": "Welche Gegenhypothese passt?",
    "wahl": [
     "\\(p > 0{,}6\\)",
     "\\(p < 0{,}6\\)",
     "\\(p \\neq 0{,}6\\)"
    ],
    "richtig": 0,
    "loesung": [
     "p:Der Verdacht: Das neue Medikament hilft mehr Patienten.",
     "H_1\\colon\\ p > 0{,}6",
     "p:Der Test ist rechtsseitig. Wir schneiden am rechten Rand ab."
    ]
   },
   {
    "frage": "\\(X\\) ist die Anzahl der Patienten, denen das Medikament hilft. Welchen Wert erwartest du für \\(X\\), wenn \\(H_0\\) stimmt?",
    "erg": 24.0,
    "tol": 0.01,
    "platz": "z. B. 12",
    "loesung": [
     "\\mu = n\\cdot p = 40\\cdot 0{,}6 = 24",
     "p:Im Histogramm liegt hier die Mitte der Verteilung."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Bestimme den Ablehnungsbereich \\(\\{k;\\,\\dots;\\,40\\}\\) zum Signifikanzniveau 5 %. Gib \\(k\\) an.",
    "erg": 30,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Suche mit dem Rechner die kleinste Zahl \\(k\\), für die \\(P(X\\ge k)\\) höchstens 0,05 ist.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 40\\) und \\(p = 0{,}6\\).",
     "P(X\\ge 29) \\approx 0{,}0709 > 0{,}05",
     "P(X\\ge 30) \\approx 0{,}0352 \\le 0{,}05",
     "p:Ablehnungsbereich: \\(\\{30;\\,\\dots;\\,40\\}\\). Annahmebereich: \\(\\{0;\\,\\dots;\\,29\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.0352,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\ge 30) \\approx 0{,}0352",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 31,
    "frage": "Das Medikament hilft 31 der 40 Patienten. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:31 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Das neue Medikament ist vermutlich besser als die alte Therapie."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 28,
    "frage": "Das Medikament hilft 28 der 40 Patienten. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:28 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. Die Daten reichen nicht, um eine bessere Wirkung zu belegen."
    ]
   }
  ]
 },
 {
  "nr": 3,
  "stufe": 1,
  "titel": "Tassen mit Fehlern",
  "bild": "03-ausschuss",
  "text": "Eine Maschine produziert im Normalbetrieb 4 % fehlerhafte Tassen. Nach einer Wartung befürchtet die Leiterin, dass es mehr geworden sind. Sie prüft 200 Tassen. Getestet wird rechtsseitig mit dem Signifikanzniveau 5 %.",
  "n": 200,
  "p": 0.04,
  "ptex": "0{,}04",
  "seite": "r",
  "kl": null,
  "kr": 14,
  "histo": "loesung",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.04,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Die Maschine arbeitet wie vorher. Der Anteil fehlerhafter Tassen ist 4 %.",
     "H_0\\colon\\ p = 0{,}04"
    ]
   },
   {
    "frage": "Welche Gegenhypothese passt?",
    "wahl": [
     "\\(p > 0{,}04\\)",
     "\\(p < 0{,}04\\)",
     "\\(p \\neq 0{,}04\\)"
    ],
    "richtig": 0,
    "loesung": [
     "p:Der Verdacht: Es gibt mehr fehlerhafte Tassen als vorher.",
     "H_1\\colon\\ p > 0{,}04",
     "p:Der Test ist rechtsseitig. Wir schneiden am rechten Rand ab."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Bestimme den Ablehnungsbereich \\(\\{k;\\,\\dots;\\,200\\}\\) zum Signifikanzniveau 5 %. Gib \\(k\\) an.",
    "erg": 14,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Suche mit dem Rechner die kleinste Zahl \\(k\\), für die \\(P(X\\ge k)\\) höchstens 0,05 ist.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 200\\) und \\(p = 0{,}04\\).",
     "P(X\\ge 13) \\approx 0{,}0599 > 0{,}05",
     "P(X\\ge 14) \\approx 0{,}0312 \\le 0{,}05",
     "p:Ablehnungsbereich: \\(\\{14;\\,\\dots;\\,200\\}\\). Annahmebereich: \\(\\{0;\\,\\dots;\\,13\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.0312,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\ge 14) \\approx 0{,}0312",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 12,
    "frage": "Unter den 200 Tassen sind 12 fehlerhafte. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:12 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. Die Abweichung kann Zufall sein. Ein höherer Ausschuss ist nicht nachgewiesen."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 15,
    "frage": "Unter den 200 Tassen sind 15 fehlerhafte. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:15 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Die Maschine ist vermutlich schlechter eingestellt und sollte nachjustiert werden."
    ]
   }
  ]
 },
 {
  "nr": 4,
  "stufe": 1,
  "titel": "Der Kartenfühler",
  "bild": "04-hellseher",
  "text": "Ein Mann behauptet, er könne die Farbe verdeckter Spielkarten erspüren (Kreuz, Pik, Herz, Karo). Wer nur rät, liegt in 25 % der Fälle richtig. Er bekommt 48 Karten. Getestet wird rechtsseitig mit dem Signifikanzniveau 5 %.",
  "n": 48,
  "p": 0.25,
  "ptex": "0{,}25",
  "seite": "r",
  "kl": null,
  "kr": 18,
  "histo": "loesung",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.25,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Der Mann rät nur. Seine Trefferwahrscheinlichkeit ist 25 %.",
     "H_0\\colon\\ p = 0{,}25"
    ]
   },
   {
    "frage": "Welche Gegenhypothese passt?",
    "wahl": [
     "\\(p > 0{,}25\\)",
     "\\(p < 0{,}25\\)",
     "\\(p \\neq 0{,}25\\)"
    ],
    "richtig": 0,
    "loesung": [
     "p:Seine Behauptung: Er trifft öfter, als man durch Raten trifft.",
     "H_1\\colon\\ p > 0{,}25",
     "p:Der Test ist rechtsseitig. Wir schneiden am rechten Rand ab."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Bestimme den Ablehnungsbereich \\(\\{k;\\,\\dots;\\,48\\}\\) zum Signifikanzniveau 5 %. Gib \\(k\\) an.",
    "erg": 18,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Suche mit dem Rechner die kleinste Zahl \\(k\\), für die \\(P(X\\ge k)\\) höchstens 0,05 ist.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 48\\) und \\(p = 0{,}25\\).",
     "P(X\\ge 17) \\approx 0{,}0704 > 0{,}05",
     "P(X\\ge 18) \\approx 0{,}0374 \\le 0{,}05",
     "p:Ablehnungsbereich: \\(\\{18;\\,\\dots;\\,48\\}\\). Annahmebereich: \\(\\{0;\\,\\dots;\\,17\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.0374,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\ge 18) \\approx 0{,}0374",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 19,
    "frage": "Der Mann nennt bei 19 der 48 Karten die richtige Farbe. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:19 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Bloßes Raten ist als Erklärung unwahrscheinlich. Man sollte den Versuch genau wiederholen."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 16,
    "frage": "Der Mann nennt bei 16 der 48 Karten die richtige Farbe. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:16 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. Das Ergebnis passt zu bloßem Raten. Eine besondere Fähigkeit ist nicht nachgewiesen."
    ]
   },
   {
    "frage": "Beschreibe den Fehler 1. Art im Sachzusammenhang.",
    "loesung": [
     "p:Der Mann rät nur, landet aber durch Zufall im Ablehnungsbereich. Dann glauben wir ihm zu Unrecht.",
     "p:Das passiert mit der Wahrscheinlichkeit 3,7 %, also in höchstens 5 % der Fälle."
    ]
   }
  ]
 },
 {
  "nr": 5,
  "stufe": 2,
  "titel": "Wie lange hält der Akku?",
  "bild": "05-akku",
  "text": "Ein Hersteller wirbt: 80 % seiner Akkus halten länger als drei Jahre. Ein Verbrauchermagazin vermutet, dass es weniger sind, und testet 100 Akkus. Getestet wird linksseitig mit dem Signifikanzniveau 5 %.",
  "n": 100,
  "p": 0.8,
  "ptex": "0{,}8",
  "seite": "l",
  "kl": 72,
  "kr": null,
  "histo": "h0",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.8,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Die Werbung stimmt. 80 % der Akkus halten länger als drei Jahre.",
     "H_0\\colon\\ p = 0{,}8"
    ]
   },
   {
    "frage": "Welche Gegenhypothese passt?",
    "wahl": [
     "\\(p > 0{,}8\\)",
     "\\(p < 0{,}8\\)",
     "\\(p \\neq 0{,}8\\)"
    ],
    "richtig": 1,
    "loesung": [
     "p:Der Verdacht: Es halten weniger Akkus so lange.",
     "H_1\\colon\\ p < 0{,}8",
     "p:Der Test ist linksseitig. Wir schneiden am linken Rand ab."
    ]
   },
   {
    "frage": "\\(X\\) ist die Anzahl der Akkus, die länger als drei Jahre halten. Welchen Wert erwartest du für \\(X\\), wenn \\(H_0\\) stimmt?",
    "erg": 80.0,
    "tol": 0.01,
    "platz": "z. B. 12",
    "loesung": [
     "\\mu = n\\cdot p = 100\\cdot 0{,}8 = 80",
     "p:Im Histogramm liegt hier die Mitte der Verteilung."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Bestimme den Ablehnungsbereich \\(\\{0;\\,\\dots;\\,k\\}\\) zum Signifikanzniveau 5 %. Gib \\(k\\) an.",
    "erg": 72,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Suche mit dem Rechner die größte Zahl \\(k\\), für die \\(P(X\\le k)\\) höchstens 0,05 ist.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 100\\) und \\(p = 0{,}8\\).",
     "P(X\\le 73) \\approx 0{,}0558 > 0{,}05",
     "P(X\\le 72) \\approx 0{,}0342 \\le 0{,}05",
     "p:Ablehnungsbereich: \\(\\{0;\\,\\dots;\\,72\\}\\). Annahmebereich: \\(\\{73;\\,\\dots;\\,100\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.0342,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\le 72) \\approx 0{,}0342",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 74,
    "frage": "Von den 100 Akkus halten 74 länger als drei Jahre. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:74 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. Die Daten reichen nicht, um die Werbung zu widerlegen."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 71,
    "frage": "Von den 100 Akkus halten 71 länger als drei Jahre. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:71 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Die Werbeaussage ist bei einem Signifikanzniveau von 5 % widerlegt."
    ]
   }
  ]
 },
 {
  "nr": 6,
  "stufe": 2,
  "titel": "Pünktliche Busse?",
  "bild": "06-bus",
  "text": "Der Verkehrsbetrieb sagt: 85 % der Busse sind pünktlich. Ein Fahrgastverband bezweifelt das und protokolliert 80 Fahrten. Getestet wird linksseitig mit dem Signifikanzniveau 5 %.",
  "n": 80,
  "p": 0.85,
  "ptex": "0{,}85",
  "seite": "l",
  "kl": 62,
  "kr": null,
  "histo": "h0",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.85,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Die Angabe des Verkehrsbetriebs stimmt. 85 % der Busse sind pünktlich.",
     "H_0\\colon\\ p = 0{,}85"
    ]
   },
   {
    "frage": "Welche Gegenhypothese passt?",
    "wahl": [
     "\\(p > 0{,}85\\)",
     "\\(p < 0{,}85\\)",
     "\\(p \\neq 0{,}85\\)"
    ],
    "richtig": 1,
    "loesung": [
     "p:Der Verdacht: Es sind weniger Busse pünktlich.",
     "H_1\\colon\\ p < 0{,}85",
     "p:Der Test ist linksseitig. Wir schneiden am linken Rand ab."
    ]
   },
   {
    "frage": "\\(X\\) ist die Anzahl der pünktlichen Fahrten. Welchen Wert erwartest du für \\(X\\), wenn \\(H_0\\) stimmt?",
    "erg": 68.0,
    "tol": 0.01,
    "platz": "z. B. 12",
    "loesung": [
     "\\mu = n\\cdot p = 80\\cdot 0{,}85 = 68",
     "p:Im Histogramm liegt hier die Mitte der Verteilung."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Bestimme den Ablehnungsbereich \\(\\{0;\\,\\dots;\\,k\\}\\) zum Signifikanzniveau 5 %. Gib \\(k\\) an.",
    "erg": 62,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Suche mit dem Rechner die größte Zahl \\(k\\), für die \\(P(X\\le k)\\) höchstens 0,05 ist.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 80\\) und \\(p = 0{,}85\\).",
     "P(X\\le 63) \\approx 0{,}0837 > 0{,}05",
     "P(X\\le 62) \\approx 0{,}0480 \\le 0{,}05",
     "p:Ablehnungsbereich: \\(\\{0;\\,\\dots;\\,62\\}\\). Annahmebereich: \\(\\{63;\\,\\dots;\\,80\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.048,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\le 62) \\approx 0{,}0480",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 61,
    "frage": "Von den 80 Fahrten sind 61 pünktlich. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:61 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Die Angabe des Verkehrsbetriebs ist bei einem Signifikanzniveau von 5 % widerlegt."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 64,
    "frage": "Von den 80 Fahrten sind 64 pünktlich. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:64 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. Die Daten reichen nicht, um die Angabe zu widerlegen."
    ]
   }
  ]
 },
 {
  "nr": 7,
  "stufe": 2,
  "titel": "Jedes vierte Los gewinnt",
  "bild": "07-losbude",
  "text": "An der Losbude steht: „Jedes vierte Los gewinnt.“ Die Klasse 10b glaubt, dass es weniger Gewinne gibt, und kauft 60 Lose. Getestet wird linksseitig mit dem Signifikanzniveau 5 %.",
  "n": 60,
  "p": 0.25,
  "ptex": "0{,}25",
  "seite": "l",
  "kl": 9,
  "kr": null,
  "histo": "loesung",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.25,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Das Schild stimmt. Ein Los gewinnt mit der Wahrscheinlichkeit 25 %.",
     "H_0\\colon\\ p = 0{,}25"
    ]
   },
   {
    "frage": "Welche Gegenhypothese passt?",
    "wahl": [
     "\\(p > 0{,}25\\)",
     "\\(p < 0{,}25\\)",
     "\\(p \\neq 0{,}25\\)"
    ],
    "richtig": 1,
    "loesung": [
     "p:Der Verdacht: Es gewinnen weniger Lose.",
     "H_1\\colon\\ p < 0{,}25",
     "p:Der Test ist linksseitig. Wir schneiden am linken Rand ab."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Bestimme den Ablehnungsbereich \\(\\{0;\\,\\dots;\\,k\\}\\) zum Signifikanzniveau 5 %. Gib \\(k\\) an.",
    "erg": 9,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Suche mit dem Rechner die größte Zahl \\(k\\), für die \\(P(X\\le k)\\) höchstens 0,05 ist.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 60\\) und \\(p = 0{,}25\\).",
     "P(X\\le 10) \\approx 0{,}0859 > 0{,}05",
     "P(X\\le 9) \\approx 0{,}0452 \\le 0{,}05",
     "p:Ablehnungsbereich: \\(\\{0;\\,\\dots;\\,9\\}\\). Annahmebereich: \\(\\{10;\\,\\dots;\\,60\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.0452,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\le 9) \\approx 0{,}0452",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 11,
    "frage": "Unter den 60 Losen sind 11 Gewinne. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:11 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. So wenige Gewinne können auch Pech sein. Das Schild ist nicht widerlegt."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 8,
    "frage": "Unter den 60 Losen sind 8 Gewinne. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:8 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Das Schild verspricht vermutlich zu viel."
    ]
   }
  ]
 },
 {
  "nr": 8,
  "stufe": 2,
  "titel": "Freiwürfe nach der Verletzung",
  "bild": "08-freiwurf",
  "text": "Eine Basketballerin traf vor ihrer Knieverletzung 70 % ihrer Freiwürfe. Der Trainer befürchtet, dass sie jetzt schlechter trifft. Sie wirft 40 Freiwürfe. Getestet wird linksseitig mit dem Signifikanzniveau 5 %.",
  "n": 40,
  "p": 0.7,
  "ptex": "0{,}7",
  "seite": "l",
  "kl": 22,
  "kr": null,
  "histo": "loesung",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.7,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Die Spielerin trifft so gut wie früher. Ihre Trefferquote ist 70 %.",
     "H_0\\colon\\ p = 0{,}7"
    ]
   },
   {
    "frage": "Welche Gegenhypothese passt?",
    "wahl": [
     "\\(p > 0{,}7\\)",
     "\\(p < 0{,}7\\)",
     "\\(p \\neq 0{,}7\\)"
    ],
    "richtig": 1,
    "loesung": [
     "p:Der Verdacht: Sie trifft seltener als früher.",
     "H_1\\colon\\ p < 0{,}7",
     "p:Der Test ist linksseitig. Wir schneiden am linken Rand ab."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Bestimme den Ablehnungsbereich \\(\\{0;\\,\\dots;\\,k\\}\\) zum Signifikanzniveau 5 %. Gib \\(k\\) an.",
    "erg": 22,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Suche mit dem Rechner die größte Zahl \\(k\\), für die \\(P(X\\le k)\\) höchstens 0,05 ist.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 40\\) und \\(p = 0{,}7\\).",
     "P(X\\le 23) \\approx 0{,}0633 > 0{,}05",
     "P(X\\le 22) \\approx 0{,}0320 \\le 0{,}05",
     "p:Ablehnungsbereich: \\(\\{0;\\,\\dots;\\,22\\}\\). Annahmebereich: \\(\\{23;\\,\\dots;\\,40\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.032,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\le 22) \\approx 0{,}0320",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 21,
    "frage": "Die Spielerin trifft 21 der 40 Freiwürfe. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:21 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Die Spielerin trifft vermutlich schlechter als vor der Verletzung."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 24,
    "frage": "Die Spielerin trifft 24 der 40 Freiwürfe. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:24 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. Eine schlechtere Trefferquote ist nicht nachgewiesen."
    ]
   },
   {
    "frage": "Nach 24 Treffern sagt der Trainer: „Damit ist bewiesen, dass du so gut triffst wie früher.“ Nimm Stellung.",
    "loesung": [
     "p:Das stimmt nicht. 24 liegt im Annahmebereich. Das heißt nur: Die Daten reichen nicht, um \\(H_0\\) zu verwerfen.",
     "p:Auch mit einer etwas schlechteren Trefferquote, zum Beispiel 65 %, wären 24 Treffer gut möglich.",
     "p:Es ist wie vor Gericht: Ein Freispruch aus Mangel an Beweisen ist kein Beweis der Unschuld."
    ]
   }
  ]
 },
 {
  "nr": 9,
  "stufe": 3,
  "titel": "Die Münze des Schiedsrichters",
  "bild": "09-muenze",
  "text": "Vor dem Anstoß wirft der Schiedsrichter immer dieselbe Münze. Ist sie fair? Du wirfst sie 50-mal und zählst „Kopf“. Einen Verdacht in eine bestimmte Richtung gibt es nicht. Getestet wird beidseitig mit dem Signifikanzniveau 5 %.",
  "n": 50,
  "p": 0.5,
  "ptex": "0{,}5",
  "seite": "b",
  "kl": 17,
  "kr": 33,
  "histo": "h0",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.5,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Die Münze ist fair. „Kopf“ fällt mit der Wahrscheinlichkeit 0,5.",
     "H_0\\colon\\ p = 0{,}5"
    ]
   },
   {
    "frage": "Welche Gegenhypothese passt?",
    "wahl": [
     "\\(p > 0{,}5\\)",
     "\\(p < 0{,}5\\)",
     "\\(p \\neq 0{,}5\\)"
    ],
    "richtig": 2,
    "loesung": [
     "p:Verdächtig sind Abweichungen in beide Richtungen: zu oft „Kopf“ oder zu selten.",
     "H_1\\colon\\ p \\neq 0{,}5",
     "p:Der Test ist beidseitig. Wir schneiden an beiden Rändern ab, je höchstens 2,5 %."
    ]
   },
   {
    "frage": "\\(X\\) ist die Anzahl der Würfe mit „Kopf“. Welchen Wert erwartest du für \\(X\\), wenn \\(H_0\\) stimmt?",
    "erg": 25.0,
    "tol": 0.01,
    "platz": "z. B. 12",
    "loesung": [
     "\\mu = n\\cdot p = 50\\cdot 0{,}5 = 25",
     "p:Im Histogramm liegt hier die Mitte der Verteilung."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Linker Rand: Bestimme die größte Zahl \\(k_1\\) mit \\(P(X\\le k_1)\\le 2{,}5\\,\\%\\).",
    "erg": 17,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Das Signifikanzniveau 5 % wird aufgeteilt: höchstens 2,5 % links und höchstens 2,5 % rechts.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 50\\) und \\(p = 0{,}5\\).",
     "P(X\\le 18) \\approx 0{,}0325 > 0{,}025",
     "P(X\\le 17) \\approx 0{,}0164 \\le 0{,}025"
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Rechter Rand: Bestimme die kleinste Zahl \\(k_2\\) mit \\(P(X\\ge k_2)\\le 2{,}5\\,\\%\\).",
    "erg": 33,
    "ganzzahl": true,
    "platz": "z. B. 33",
    "loesung": [
     "P(X\\ge 32) \\approx 0{,}0325 > 0{,}025",
     "P(X\\ge 33) \\approx 0{,}0164 \\le 0{,}025",
     "p:Ablehnungsbereich: \\(\\{0;\\,\\dots;\\,17\\}\\cup\\{33;\\,\\dots;\\,50\\}\\). Annahmebereich: \\(\\{18;\\,\\dots;\\,32\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.0328,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\le 17) + P(X\\ge 33) \\approx 0{,}0164 + 0{,}0164 = 0{,}0328",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 31,
    "frage": "Bei 50 Würfen fällt 31-mal „Kopf“. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:31 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. Das Ergebnis passt zu einer fairen Münze. Bewiesen ist die Fairness damit nicht."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 16,
    "frage": "Bei 50 Würfen fällt 16-mal „Kopf“. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:16 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Die Münze ist vermutlich nicht fair."
    ]
   }
  ]
 },
 {
  "nr": 10,
  "stufe": 3,
  "titel": "Der Würfel aus dem 3D-Drucker",
  "bild": "10-wuerfel",
  "text": "Ein Würfel aus dem 3D-Drucker wird geprüft: Fällt die Sechs mit der Wahrscheinlichkeit \\(\\tfrac16\\)? Er wird 120-mal geworfen. Abweichungen nach oben und nach unten sind verdächtig. Getestet wird beidseitig mit dem Signifikanzniveau 5 %.",
  "n": 120,
  "p": 0.166667,
  "ptex": "\\tfrac{1}{6}",
  "seite": "b",
  "kl": 11,
  "kr": 29,
  "histo": "h0",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.1667,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Der Würfel ist in Ordnung. Die Sechs fällt mit der Wahrscheinlichkeit \\(\\tfrac16\\).",
     "H_0\\colon\\ p = \\tfrac{1}{6}"
    ]
   },
   {
    "frage": "Welche Gegenhypothese passt?",
    "wahl": [
     "\\(p > \\tfrac{1}{6}\\)",
     "\\(p < \\tfrac{1}{6}\\)",
     "\\(p \\neq \\tfrac{1}{6}\\)"
    ],
    "richtig": 2,
    "loesung": [
     "p:Verdächtig sind Abweichungen in beide Richtungen: zu viele Sechsen oder zu wenige.",
     "H_1\\colon\\ p \\neq \\tfrac{1}{6}",
     "p:Der Test ist beidseitig. Wir schneiden an beiden Rändern ab, je höchstens 2,5 %."
    ]
   },
   {
    "frage": "\\(X\\) ist die Anzahl der Sechsen. Welchen Wert erwartest du für \\(X\\), wenn \\(H_0\\) stimmt?",
    "erg": 20.0,
    "tol": 0.01,
    "platz": "z. B. 12",
    "loesung": [
     "\\mu = n\\cdot p = 120\\cdot \\tfrac{1}{6} = 20",
     "p:Im Histogramm liegt hier die Mitte der Verteilung."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Linker Rand: Bestimme die größte Zahl \\(k_1\\) mit \\(P(X\\le k_1)\\le 2{,}5\\,\\%\\).",
    "erg": 11,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Das Signifikanzniveau 5 % wird aufgeteilt: höchstens 2,5 % links und höchstens 2,5 % rechts.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 120\\) und \\(p = \\tfrac{1}{6}\\).",
     "P(X\\le 12) \\approx 0{,}0275 > 0{,}025",
     "P(X\\le 11) \\approx 0{,}0139 \\le 0{,}025"
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Rechter Rand: Bestimme die kleinste Zahl \\(k_2\\) mit \\(P(X\\ge k_2)\\le 2{,}5\\,\\%\\).",
    "erg": 29,
    "ganzzahl": true,
    "platz": "z. B. 33",
    "loesung": [
     "P(X\\ge 28) \\approx 0{,}0373 > 0{,}025",
     "P(X\\ge 29) \\approx 0{,}0223 \\le 0{,}025",
     "p:Ablehnungsbereich: \\(\\{0;\\,\\dots;\\,11\\}\\cup\\{29;\\,\\dots;\\,120\\}\\). Annahmebereich: \\(\\{12;\\,\\dots;\\,28\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.0363,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\le 11) + P(X\\ge 29) \\approx 0{,}0139 + 0{,}0223 = 0{,}0363",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 30,
    "frage": "Bei 120 Würfen fällt 30-mal die Sechs. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:30 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Der Würfel ist vermutlich nicht in Ordnung."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 13,
    "frage": "Bei 120 Würfen fällt 13-mal die Sechs. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:13 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. Das Ergebnis passt zu einem fairen Würfel. Bewiesen ist das damit nicht."
    ]
   }
  ]
 },
 {
  "nr": 11,
  "stufe": 3,
  "titel": "Linkshänder an der Schule",
  "bild": "11-linkshaender",
  "text": "In Deutschland sind etwa 10 % der Menschen Linkshänder. Ein Statistikkurs prüft, ob dieser Anteil auch an der eigenen Schule gilt, und befragt 200 zufällig ausgewählte Schülerinnen und Schüler. Getestet wird beidseitig mit dem Signifikanzniveau 5 %.",
  "n": 200,
  "p": 0.1,
  "ptex": "0{,}1",
  "seite": "b",
  "kl": 11,
  "kr": 30,
  "histo": "loesung",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.1,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Der Anteil an der Schule ist derselbe wie in Deutschland: 10 %.",
     "H_0\\colon\\ p = 0{,}1"
    ]
   },
   {
    "frage": "Welche Gegenhypothese passt?",
    "wahl": [
     "\\(p > 0{,}1\\)",
     "\\(p < 0{,}1\\)",
     "\\(p \\neq 0{,}1\\)"
    ],
    "richtig": 2,
    "loesung": [
     "p:Der Anteil könnte größer oder kleiner sein. Eine Richtung ist nicht vorgegeben.",
     "H_1\\colon\\ p \\neq 0{,}1",
     "p:Der Test ist beidseitig. Wir schneiden an beiden Rändern ab, je höchstens 2,5 %."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Linker Rand: Bestimme die größte Zahl \\(k_1\\) mit \\(P(X\\le k_1)\\le 2{,}5\\,\\%\\).",
    "erg": 11,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Das Signifikanzniveau 5 % wird aufgeteilt: höchstens 2,5 % links und höchstens 2,5 % rechts.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 200\\) und \\(p = 0{,}1\\).",
     "P(X\\le 12) \\approx 0{,}0320 > 0{,}025",
     "P(X\\le 11) \\approx 0{,}0168 \\le 0{,}025"
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Rechter Rand: Bestimme die kleinste Zahl \\(k_2\\) mit \\(P(X\\ge k_2)\\le 2{,}5\\,\\%\\).",
    "erg": 30,
    "ganzzahl": true,
    "platz": "z. B. 33",
    "loesung": [
     "P(X\\ge 29) \\approx 0{,}0271 > 0{,}025",
     "P(X\\ge 30) \\approx 0{,}0163 \\le 0{,}025",
     "p:Ablehnungsbereich: \\(\\{0;\\,\\dots;\\,11\\}\\cup\\{30;\\,\\dots;\\,200\\}\\). Annahmebereich: \\(\\{12;\\,\\dots;\\,29\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.0331,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\le 11) + P(X\\ge 30) \\approx 0{,}0168 + 0{,}0163 = 0{,}0331",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 28,
    "frage": "Unter den 200 Befragten sind 28 Linkshänder. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:28 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. Das Ergebnis passt zum Anteil von 10 %."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 10,
    "frage": "Unter den 200 Befragten sind 10 Linkshänder. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:10 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Der Anteil an der Schule weicht vermutlich von 10 % ab."
    ]
   }
  ]
 },
 {
  "nr": 12,
  "stufe": 3,
  "titel": "Das Glücksrad mit drei Feldern",
  "bild": "12-gluecksrad",
  "text": "Ein Glücksrad hat drei gleich große Sektoren. Fällt Orange wirklich mit der Wahrscheinlichkeit \\(\\tfrac13\\)? Das Rad wird 90-mal gedreht. Getestet wird beidseitig mit dem Signifikanzniveau 5 %.",
  "n": 90,
  "p": 0.333333,
  "ptex": "\\tfrac{1}{3}",
  "seite": "b",
  "kl": 20,
  "kr": 40,
  "histo": "loesung",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.3333,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Das Rad ist in Ordnung. Orange fällt mit der Wahrscheinlichkeit \\(\\tfrac13\\).",
     "H_0\\colon\\ p = \\tfrac{1}{3}"
    ]
   },
   {
    "frage": "Welche Gegenhypothese passt?",
    "wahl": [
     "\\(p > \\tfrac{1}{3}\\)",
     "\\(p < \\tfrac{1}{3}\\)",
     "\\(p \\neq \\tfrac{1}{3}\\)"
    ],
    "richtig": 2,
    "loesung": [
     "p:Verdächtig sind Abweichungen in beide Richtungen.",
     "H_1\\colon\\ p \\neq \\tfrac{1}{3}",
     "p:Der Test ist beidseitig. Wir schneiden an beiden Rändern ab, je höchstens 2,5 %."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Linker Rand: Bestimme die größte Zahl \\(k_1\\) mit \\(P(X\\le k_1)\\le 2{,}5\\,\\%\\).",
    "erg": 20,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Das Signifikanzniveau 5 % wird aufgeteilt: höchstens 2,5 % links und höchstens 2,5 % rechts.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 90\\) und \\(p = \\tfrac{1}{3}\\).",
     "P(X\\le 21) \\approx 0{,}0261 > 0{,}025",
     "P(X\\le 20) \\approx 0{,}0146 \\le 0{,}025"
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Rechter Rand: Bestimme die kleinste Zahl \\(k_2\\) mit \\(P(X\\ge k_2)\\le 2{,}5\\,\\%\\).",
    "erg": 40,
    "ganzzahl": true,
    "platz": "z. B. 33",
    "loesung": [
     "P(X\\ge 39) \\approx 0{,}0304 > 0{,}025",
     "P(X\\ge 40) \\approx 0{,}0183 \\le 0{,}025",
     "p:Ablehnungsbereich: \\(\\{0;\\,\\dots;\\,20\\}\\cup\\{40;\\,\\dots;\\,90\\}\\). Annahmebereich: \\(\\{21;\\,\\dots;\\,39\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.033,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\le 20) + P(X\\ge 40) \\approx 0{,}0146 + 0{,}0183 = 0{,}0330",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 41,
    "frage": "Bei 90 Drehungen fällt 41-mal Orange. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:41 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Das Rad läuft vermutlich nicht gleichmäßig."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 22,
    "frage": "Bei 90 Drehungen fällt 22-mal Orange. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:22 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. Das Ergebnis passt zu einem gleichmäßigen Rad."
    ]
   },
   {
    "frage": "Warum wird das Signifikanzniveau beim beidseitigen Test auf zwei Seiten aufgeteilt?",
    "loesung": [
     "p:Zum Ablehnungsbereich gehören beide Ränder. Das Gewicht beider Ränder zusammen darf höchstens 5 % sein.",
     "p:Deshalb bekommt jeder Rand höchstens 2,5 %. Hier sind es zusammen 3,3 %."
    ]
   }
  ]
 },
 {
  "nr": 13,
  "stufe": 4,
  "titel": "Schmeckt das Mensaessen?",
  "bild": "13-mensa",
  "text": "Der Caterer behauptet: 60 % der Schülerinnen und Schüler schmeckt das neue Mensaessen. Die SV glaubt, dass es weniger sind, und befragt 75 zufällig ausgewählte Personen. Das Signifikanzniveau ist 5 %.",
  "n": 75,
  "p": 0.6,
  "ptex": "0{,}6",
  "seite": "l",
  "kl": 37,
  "kr": null,
  "histo": "loesung",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.6,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Die Angabe des Caterers stimmt. 60 % schmeckt das Essen.",
     "H_0\\colon\\ p = 0{,}6"
    ]
   },
   {
    "frage": "Welcher Test passt hier?",
    "wahl": [
     "rechtsseitig",
     "linksseitig",
     "beidseitig"
    ],
    "richtig": 1,
    "tipp": "Frage dich: Welche Ergebnisse sprechen gegen die Nullhypothese? Nur große, nur kleine oder beide?",
    "loesung": [
     "p:Die SV vermutet einen kleineren Anteil. Kleine Trefferzahlen sprechen gegen \\(H_0\\).",
     "H_1\\colon\\ p < 0{,}6",
     "p:Der Test ist linksseitig. Wir schneiden am linken Rand ab."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Bestimme den Ablehnungsbereich \\(\\{0;\\,\\dots;\\,k\\}\\) zum Signifikanzniveau 5 %. Gib \\(k\\) an.",
    "erg": 37,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Suche mit dem Rechner die größte Zahl \\(k\\), für die \\(P(X\\le k)\\) höchstens 0,05 ist.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 75\\) und \\(p = 0{,}6\\).",
     "P(X\\le 38) \\approx 0{,}0637 > 0{,}05",
     "P(X\\le 37) \\approx 0{,}0396 \\le 0{,}05",
     "p:Ablehnungsbereich: \\(\\{0;\\,\\dots;\\,37\\}\\). Annahmebereich: \\(\\{38;\\,\\dots;\\,75\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.0396,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\le 37) \\approx 0{,}0396",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 39,
    "frage": "39 der 75 Befragten schmeckt das Essen. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:39 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. Die Daten reichen nicht, um den Caterer zu widerlegen."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 36,
    "frage": "36 der 75 Befragten schmeckt das Essen. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:36 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Die Behauptung des Caterers ist bei einem Signifikanzniveau von 5 % widerlegt."
    ]
   }
  ]
 },
 {
  "nr": 14,
  "stufe": 4,
  "titel": "Spielt der Zufallsmodus fair?",
  "bild": "14-shuffle",
  "text": "In Miras Playlist stammen 20 % der Lieder von ihrer Lieblingsband. Im Zufallsmodus hat sie das Gefühl, dass diese Band zu oft kommt. Sie notiert die nächsten 100 Lieder. Das Signifikanzniveau ist 5 %.",
  "n": 100,
  "p": 0.2,
  "ptex": "0{,}2",
  "seite": "r",
  "kl": null,
  "kr": 28,
  "histo": "loesung",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.2,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Der Zufallsmodus wählt jedes Lied gleich wahrscheinlich. Die Band kommt mit der Wahrscheinlichkeit 20 %.",
     "H_0\\colon\\ p = 0{,}2"
    ]
   },
   {
    "frage": "Welcher Test passt hier?",
    "wahl": [
     "rechtsseitig",
     "linksseitig",
     "beidseitig"
    ],
    "richtig": 0,
    "tipp": "Frage dich: Welche Ergebnisse sprechen gegen die Nullhypothese? Nur große, nur kleine oder beide?",
    "loesung": [
     "p:Mira vermutet einen größeren Anteil. Große Trefferzahlen sprechen gegen \\(H_0\\).",
     "H_1\\colon\\ p > 0{,}2",
     "p:Der Test ist rechtsseitig. Wir schneiden am rechten Rand ab."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Bestimme den Ablehnungsbereich \\(\\{k;\\,\\dots;\\,100\\}\\) zum Signifikanzniveau 5 %. Gib \\(k\\) an.",
    "erg": 28,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Suche mit dem Rechner die kleinste Zahl \\(k\\), für die \\(P(X\\ge k)\\) höchstens 0,05 ist.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 100\\) und \\(p = 0{,}2\\).",
     "P(X\\ge 27) \\approx 0{,}0558 > 0{,}05",
     "P(X\\ge 28) \\approx 0{,}0342 \\le 0{,}05",
     "p:Ablehnungsbereich: \\(\\{28;\\,\\dots;\\,100\\}\\). Annahmebereich: \\(\\{0;\\,\\dots;\\,27\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.0342,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\ge 28) \\approx 0{,}0342",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 29,
    "frage": "29 der 100 Lieder sind von der Lieblingsband. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:29 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Der Zufallsmodus bevorzugt die Band vermutlich."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 26,
    "frage": "26 der 100 Lieder sind von der Lieblingsband. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:26 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. Miras Gefühl lässt sich mit diesen Daten nicht belegen."
    ]
   }
  ]
 },
 {
  "nr": 15,
  "stufe": 4,
  "titel": "Mendels Erbsen",
  "bild": "15-erbsen",
  "text": "Nach Mendel sind bei dieser Kreuzung 25 % der Erbsen grün. Ein Biologiekurs will prüfen, ob die Regel für seine Pflanzen stimmt, und zählt 120 Erbsen aus. Das Signifikanzniveau ist 5 %.",
  "n": 120,
  "p": 0.25,
  "ptex": "0{,}25",
  "seite": "b",
  "kl": 20,
  "kr": 41,
  "histo": "loesung",
  "teile": [
   {
    "rolle": "h0",
    "frage": "Stelle die Nullhypothese auf: \\(H_0\\colon\\ p = \\,?\\)",
    "erg": 0.25,
    "tol": 0.002,
    "platz": "z. B. 0,3",
    "loesung": [
     "p:Die Nullhypothese ist der Normalfall, an dem gezweifelt wird. Mendels Regel stimmt. Eine Erbse ist mit der Wahrscheinlichkeit 25 % grün.",
     "H_0\\colon\\ p = 0{,}25"
    ]
   },
   {
    "frage": "Welcher Test passt hier?",
    "wahl": [
     "rechtsseitig",
     "linksseitig",
     "beidseitig"
    ],
    "richtig": 2,
    "tipp": "Frage dich: Welche Ergebnisse sprechen gegen die Nullhypothese? Nur große, nur kleine oder beide?",
    "loesung": [
     "p:Der Kurs hat keinen Verdacht in eine Richtung. Zu viele und zu wenige grüne Erbsen sprechen gegen \\(H_0\\).",
     "H_1\\colon\\ p \\neq 0{,}25",
     "p:Der Test ist beidseitig. Wir schneiden an beiden Rändern ab, je höchstens 2,5 %."
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Linker Rand: Bestimme die größte Zahl \\(k_1\\) mit \\(P(X\\le k_1)\\le 2{,}5\\,\\%\\).",
    "erg": 20,
    "ganzzahl": true,
    "platz": "z. B. 17",
    "tipp": "Das Signifikanzniveau 5 % wird aufgeteilt: höchstens 2,5 % links und höchstens 2,5 % rechts.",
    "loesung": [
     "p:Wenn \\(H_0\\) stimmt, ist \\(X\\) binomialverteilt mit \\(n = 120\\) und \\(p = 0{,}25\\).",
     "P(X\\le 21) \\approx 0{,}0330 > 0{,}025",
     "P(X\\le 20) \\approx 0{,}0193 \\le 0{,}025"
    ]
   },
   {
    "rolle": "grenze",
    "frage": "Rechter Rand: Bestimme die kleinste Zahl \\(k_2\\) mit \\(P(X\\ge k_2)\\le 2{,}5\\,\\%\\).",
    "erg": 41,
    "ganzzahl": true,
    "platz": "z. B. 33",
    "loesung": [
     "P(X\\ge 40) \\approx 0{,}0251 > 0{,}025",
     "P(X\\ge 41) \\approx 0{,}0155 \\le 0{,}025",
     "p:Ablehnungsbereich: \\(\\{0;\\,\\dots;\\,20\\}\\cup\\{41;\\,\\dots;\\,120\\}\\). Annahmebereich: \\(\\{21;\\,\\dots;\\,40\\}\\)."
    ]
   },
   {
    "frage": "Wie viel Gewicht liegt im Ablehnungsbereich? Das ist die Irrtumswahrscheinlichkeit des Tests.",
    "erg": 0.0349,
    "platz": "z. B. 0,0412",
    "loesung": [
     "P(X\\le 20) + P(X\\ge 41) \\approx 0{,}0193 + 0{,}0155 = 0{,}0349",
     "p:So groß ist die Wahrscheinlichkeit für den Fehler 1. Art: \\(H_0\\) stimmt, wird aber verworfen. Der Wert liegt unter 5 %, weil nur ganze Balken abgeschnitten werden."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 39,
    "frage": "Unter den 120 Erbsen sind 39 grüne. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 1,
    "loesung": [
     "p:39 liegt im Annahmebereich. \\(H_0\\) wird nicht verworfen. Das Ergebnis passt zu Mendels Regel."
    ]
   },
   {
    "rolle": "ergebnis",
    "x": 19,
    "frage": "Unter den 120 Erbsen sind 19 grüne. Wie entscheidest du?",
    "wahl": [
     "\\(H_0\\) verwerfen",
     "\\(H_0\\) nicht verwerfen"
    ],
    "richtig": 0,
    "loesung": [
     "p:19 liegt im Ablehnungsbereich. \\(H_0\\) wird verworfen. Die Pflanzen des Kurses folgen der Regel vermutlich nicht."
    ]
   },
   {
    "frage": "Der Kurs findet 39 grüne Erbsen. Ist Mendels Regel damit bewiesen?",
    "loesung": [
     "p:Nein. 39 liegt im Annahmebereich. Das heißt nur: Die Daten sprechen nicht deutlich gegen die Regel.",
     "p:Auch ein Anteil von 23 % oder 27 % würde zu diesem Ergebnis passen. Ein Signifikanztest kann \\(H_0\\) nur verwerfen, nie beweisen."
    ]
   }
  ]
 }
];
