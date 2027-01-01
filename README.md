# Most · Мост

Russisch für Menschen, die Slowakisch und Tschechisch sprechen. Die Erklärungen sind auf Deutsch. Die App läuft ohne Build, Konto oder externe JavaScript-Bibliotheken.

## Starten

Öffne index.html im Browser oder starte im Projektordner einen lokalen Webserver mit `python3 -m http.server 8000 --bind 127.0.0.1`. Öffne anschließend http://localhost:8000.

## GitHub Pages

Übertrage diesen Ordner als eigenes Repository auf GitHub. Wähle unter Settings → Pages die Option „Deploy from a branch“, den Branch main und den Ordner / (root). Speichere die Auswahl. Öffne die dort angezeigte URL auf dem Smartphone und füge sie bei Bedarf zum Home-Bildschirm hinzu.

## Lernen

- Die erste Runde beginnt mit vertrauten Lauten. Die Übersicht zeigt die russische Reihenfolge.
- Die Akzente über Vokalen sind Lernhilfen für die Betonung. Lautvergleiche sind Annäherungen.
- „Kann ich“ und richtige Quizantworten markieren Lernkarten. Fehler entfernen die Markierung. Pro Tag zählt jede erfolgreiche Karte oder Lektion einmal. Das Tagesziel liegt bei zehn.
- Der Fortschritt bleibt in localStorage im jeweiligen Browser und unter der jeweiligen Adresse. Es gibt keine Synchronisation.
- Die Lautsprecher verwenden die russische Sprachausgabe des Browsers. Je nach System ist eine zusätzliche Stimme oder eine Internetverbindung nötig. Der Anbieter der Stimme kann Text online verarbeiten. Die App nimmt keine Sprache auf.

## Beitragen

In data.js stehen die Lerninhalte. Bei neuen Themen mindestens vier eindeutige Antwortmöglichkeiten vorsehen. Nur vertrauenswürdige Inhalte übernehmen, da die App die Texte als HTML einsetzt.

Lizenz MIT

## Üben

Unter „Üben“ gibt es acht Trainingsarten. Übersetzen und Schreiben verwenden Deutsch, Slowakisch oder Tschechisch als Ausgangssprache. Für Schreibaufgaben stehen Einzelwörter und eine kyrillische Bildschirmtastatur bereit. Großschreibung und Betonungszeichen sind optional, е und ё bleiben verschieden.

Satzbau trainiert den genauen Wortlaut der Lesetexte. Andere Wortstellungen können ebenfalls grammatisch richtig sein. Lückentexte erklären die gesuchte Form nach der Antwort. Fehler lassen sich am Rundenende wiederholen. Die laufende Runde endet beim Neuladen.

Weitere Themen, Lesetexte und Dialoge stehen in extra.js. Die Übungen und Grammatikaufgaben stehen in practice.js und challenges.js.

Die weiteren Trainingsarten umfassen passende Gesprächsantworten, fehlende kyrillische Buchstaben mit slowakischen und tschechischen Hinweisen, Wortbetonung und die Zahlen 0 bis 99. Die Betonungsübung bewertet den geschriebenen Akzent. Die synthetische Stimme kann davon abweichen.

Pro Übungsart merkt sich Most im Browser, welche Aufgaben schon beantwortet wurden. Erst wenn alle Aufgaben der Auswahl bearbeitet wurden, beginnt ein neuer Durchgang. Mit `node practice.test.cjs` lassen sich Auswertung und Wiederholung der Auswahlaufgaben ohne zusätzliche Pakete prüfen.
