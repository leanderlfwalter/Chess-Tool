# Chess Training

Schach-Partieanalyse, die komplett im Browser läuft. Du fügst eine Partie als PGN ein (Chess.com, Lichess) und spielst sie Zug für Zug nach.

## Funktionen

- **Engine-Bewertung:** Stockfish 19 (lite) läuft per WebAssembly direkt im Browser. Pro Stellung gibt es einen Bewertungsbalken, eine Kurve über die ganze Partie und die drei besten Züge mit Hauptvariante.
- **Zugurteile:** Jeder Zug wird als bester Zug, guter Zug, Ungenauigkeit, Fehler oder Patzer eingestuft. Zwei Knöpfe springen direkt zum vorherigen oder nächsten groben Fehler.
- **Spielbericht:** Genauigkeit pro Spieler (Lichess-Formel mit Volatilitätsgewichtung) im Vergleich zum Schnitt aller Spieler in den eigenen Partien, dazu die Liste aller groben Fehler. Eine Partie-Elo aus einer einzelnen Partie wird bewusst nicht angezeigt, weil sie in Tests mit echten Daten kaum mit der Wertung zusammenhing (r ≈ 0,03).
- **Lektionen:** Claude fasst die Fehler und verpassten Chancen der eingefügten Partie zu höchstens drei Lektionen zusammen, jeweils mit konkreter Übung, plus den Themen, die du gezielt lernen solltest.
- **Meine Partien:** Eingefügte Partien werden gespeichert (in claude.ai im eigenen Konto, sonst im Browser) und lassen sich jederzeit wieder öffnen oder löschen.
- **Fehler-Motive:** Jeder Fehler bekommt eine Ursache, etwa „Ungedeckte Figur“, „Drohung ignoriert“, „Gabel zugelassen“, „Freies Material nicht genommen“ oder „Grundreihenmatt“, mit Erklärung und Erkennungsregel.
- **Training-Tab:** Schwächenprofil über alle gespeicherten Partien, Theorie-Karten pro Motiv mit Links zu Lichess-Aufgaben und Wikipedia, Tagesplan.
- **Langzeitprofil:** Partien direkt von Chess.com holen (öffentliche Schnittstelle) oder als PGN-Datei mit vielen Partien importieren. Alle Partien werden im Hintergrund mit Stockfish (Tiefe 12) analysiert. Das Profil zeigt Wertungs- und Genauigkeitsverlauf, Stärken und Schwächen (Fehler bestrafen, Vorteil verwerten, Verteidigung, Partiephasen, Zeitnot, Eröffnungen, Fehlermotive mit Trend) und erstellt mit Claude ein Gesamtprofil mit 4-Wochen-Plan. Daten liegen auf Netlify in IndexedDB des Browsers (mit Export/Import), in claude.ai im eigenen Konto.
- **Wiederholung:** Eigene Fehler als Aufgaben mit Spaced Repetition (richtig gelöst kommt nach Tagen wieder, falsch gelöst sofort).
- **Offline-Aufgaben mit Wertung:** Über 8.000 Lichess-Aufgaben (Wertung 400 bis 2400) liegen in `docs/puzzles.json` und werden vom Service Worker gespeichert. Der Start richtet sich nach der letzten Chess.com-Wertung, danach passt eine eigene Aufgaben-Wertung (Elo) die Schwierigkeit an. Neu erzeugen: `zstd -dc lichess_db_puzzle.csv.zst | python3 src/make_puzzles.py`.
- **Denk-Routine:** Vor jeder Aufgabe erst bedrohte eigene und gewinnbare gegnerische Figuren antippen.
- **Datenquellen:** Lichess-Aufgaben nach Motiv (`/api/puzzle/next`), Eröffnungsnamen und Buchzüge aus [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings) (CC0), Endspiel-Ergebnisse aus der Lichess-Syzygy-Tablebase. Lichess-Aufgaben und Tablebase laufen nur außerhalb von claude.ai.
- **Übungsmodus:** Die eigenen Fehler werden zu Aufgaben: Finde in der Stellung einen besseren Zug, mit Tipp und Lösung.
- **Geschlagene Figuren:** Spielerleisten wie bei Chess.com zeigen die geschlagenen Figuren und den Materialvorsprung (Bauer 1, Springer und Läufer 3, Turm 5, Dame 9).
- **Was-wäre-wenn:** Eigene Züge spielst du per Klick auf Figur und Zielfeld. Stockfish bewertet das Szenario, und die Seite vergleicht es mit der echten Partie. Die Antwort der Engine lässt sich mit einem Klick spielen.
- **Erklärungen von Claude:** Zu jedem Zug gibt es auf Wunsch eine Erklärung (Idee, bester Zug, positionelle Gründe, Prinzip). Die drei Engine-Züge lassen sich aufklappen, und ein Fragefeld beantwortet Fragen auf Basis der Engine-Daten.

## Aufbau

```
docs/        fertige statische Website (index.html, Engine, chess.js), von GitHub Pages ausgeliefert
src/         Quelle: page.html (Vorlage), build.py, Kommentare zur Beispielpartie
analysis/    schriftliche Analyse der Beispielpartie
tests/       Logiktests mit jsdom und künstlichen Engine-Daten
netlify.toml alternative Netlify-Konfiguration (Ordner docs/)
```

Nach Änderungen an `src/page.html` die Seite neu bauen:

```
python3 src/build.py
```

## Deployment

- **GitHub Pages (aktuell):** https://leanderlfwalter.github.io/Chess-Tool/ – Quelle: Branch `main`, Ordner `docs/`. Jeder Push auf `main` ist nach etwa einer Minute online.
- **Netlify (alternativ):** `netlify.toml` stellt den Ordner `docs/` bereit.
- **Lokal:** `cd site && python3 -m http.server`, dann http://localhost:8000 öffnen. Für die Engine ist ein Webserver nötig, ein Doppelklick auf die Datei reicht nicht.

## Erklärungen außerhalb von claude.ai

In claude.ai laufen die Erklärungen über die eingebaute Claude-Anbindung. Auf jeder anderen Seite, zum Beispiel Netlify, braucht die Seite einen eigenen Anthropic-API-Schlüssel. Er wird unter „Partie einfügen“ eingetragen und bleibt nur im `localStorage` des jeweiligen Browsers. Die Kosten laufen über das Anthropic-Konto, zu dem der Schlüssel gehört. Die Engine-Analyse funktioniert auch ohne Schlüssel.

## Lizenzen der eingebundenen Komponenten

- `docs/stockfish-19-lite-single.*`: [Stockfish](https://stockfishchess.org/) in der Browser-Version von [stockfish.js](https://github.com/nmrugg/stockfish.js), GPLv3 (siehe `docs/STOCKFISH-LICENSE.txt`). Der Quellcode ist in den verlinkten Repos verfügbar.
- `docs/openings.json`: aus [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings), CC0 (siehe `docs/OPENINGS-LICENSE.txt`).
- `docs/puzzles.json`: Auswahl aus der [Lichess-Aufgabendatenbank](https://database.lichess.org/#puzzles), CC0.
- `docs/chess-0.10.3.js`: [chess.js](https://github.com/jhlywa/chess.js) 0.10.3, BSD-2-Clause.
