# Weiterentwicklung der Detektiv-App

Stand: 27. November 2026

## 1. Zielbild

Die App soll als 24-tägiger, zusammenhängender Weihnachts-Detektivfall funktionieren. Jeden Tag wird ein neuer Ermittlungsauftrag freigeschaltet. Die Spielerin oder der Spieler untersucht dazu E-Mails, Dateien, Webseiten und Spezialprogramme, beantwortet anschließend eine Frage in **Sherlock 95** und speichert damit den Fortschritt.

Das Windows-95-Design und die Desktop-Metapher bleiben erhalten. Der nächste Entwicklungsschritt ist nicht ein neues Design, sondern das Verbinden der bereits vorhandenen Fallinhalte zu einem vollständigen Spielablauf.

## 2. Aktueller Stand

### Bereits vorhanden

- React 19 mit Vite, Tailwind CSS und Oxlint
- Windows-95-Oberfläche mit Login, Desktop, Startmenü und Programmfenster
- Programme für Ordner, E-Mail, Internet, Sherlock 95, Banking und Audio
- Umfangreiche Falldaten für 24 Tage in `src/data/data.js`
- Dokumente, Websites, Bilder und Audiodateien als Beweismittel
- Datumsfelder und deklarative `unlocks` pro Tag
- Speicherung des Windows-Logins in `localStorage`
- Erfolgreicher Produktions-Build

### Größte Lücken

- `DetectiveProgram.jsx` verwendet noch einen separaten englischen Demo-Fall statt `path` aus `data.js`.
- Die in `path[*].unlocks` beschriebenen Freischaltungen werden noch nirgends angewendet.
- Ordner, Dateien, Websites und Desktop-Programme sind deshalb unabhängig vom Spielfortschritt sichtbar.
- Gelöste Aufgaben werden nicht dauerhaft gespeichert.
- E-Mails und Banking-Daten sind noch lokale Demo-/Platzhalterdaten und nicht mit den zentralen Falldaten verbunden.
- Mehrere angekündigte Programme sind noch nicht implementiert. `decryptor.exe`, Messenger und MediaPlayer öffnen aktuell nur die Kartenansicht; weitere Tagesprogramme fehlen ganz.
- Die Antworten der Tage 16, 19 und 23 sind noch `TODO`.
- Mehrere UI-Aktionen sind nur Attrappen (Fenstersteuerung, Startmenü, Abbrechen, Statuszeile).
- Es gibt noch keine automatisierten Tests. Oxlint meldet aktuell 14 Warnungen.

## 3. Zielarchitektur

Es soll genau eine Quelle für Fallinhalt und Spielfortschritt geben.

```text
src/data/data.js
  Falltage + Beweismittel + Freischaltungen
              |
              v
src/game/GameContext.jsx
  aktueller Tag, gelöste Aufgaben, sichtbare Inhalte
              |
       +------+-------+----------+
       v              v          v
  Sherlock 95      Desktop    Programme
  Antworten        Apps       Dateien/Mails/Web
```

Empfohlene neue Module:

- `src/game/GameProvider.jsx`: globaler Spielzustand und `localStorage`-Persistenz
- `src/game/unlocks.js`: reine Funktionen zur Berechnung sichtbarer Inhalte
- `src/game/answers.js`: Normalisierung und Prüfung von Antworten
- `src/game/storage.js`: versioniertes Laden, Speichern und Zurücksetzen
- `src/data/emails.js`, `websites.js`, `folders.js`: erst später auslagern, wenn `data.js` beim Bearbeiten unübersichtlich wird

Minimaler persistenter Zustand:

```js
{
  version: 1,
  solvedDays: [1, 2],
  readEmails: ["hannah-case-start"],
  settings: { sound: true }
}
```

Der sichtbare Inhalt wird daraus und aus dem aktuellen Datum abgeleitet. Freischaltungen sollten nicht zusätzlich als veränderlicher Zustand gespeichert werden, damit keine widersprüchlichen Daten entstehen.

## 4. Umsetzung in Arbeitspaketen

### Phase 1 – Daten und Spielregeln stabilisieren

Ziel: Der komplette Fall ist widerspruchsfrei beschrieben, bevor weitere UI gebaut wird.

- [ ] Die drei `TODO`-Antworten für Tag 16, 19 und 23 festlegen.
- [ ] Für alle 24 Tage prüfen, ob Frage, Antwort und Beweismittel logisch zusammenpassen.
- [ ] Alle IDs in `unlocks` gegen vorhandene Programme, Ordner, Dateien, Websites und E-Mails validieren.
- [ ] Ein einheitliches Datenmodell für E-Mails definieren und die Demo-Mails ersetzen.
- [ ] Banking-Konten und Zugangsdaten in die zentralen Falldaten verschieben.
- [ ] Einheitliche Sprache festlegen; die Falloberfläche sollte vollständig Deutsch sein.
- [ ] Umlaute und Sonderzeichen im Browser kontrollieren und alle Quelldateien als UTF-8 speichern.
- [ ] Entwicklungsmodus für Zeitreisen vorsehen, zum Beispiel `?day=12`; im Produktionsmodus zählt ausschließlich das reale Datum.
- [ ] Ein Validierungsskript `npm run validate:data` ergänzen, das doppelte und fehlende IDs sowie leere Antworten meldet.

**Abnahme:** Das Validierungsskript läuft ohne Fehler und jeder Tag besitzt eine lösbare, redaktionell geprüfte Aufgabe.

### Phase 2 – Zentralen Spielfortschritt implementieren

Ziel: Sherlock 95 steuert den tatsächlichen Spielverlauf.

- [ ] `GameProvider` mit `solvedDays`, Datumslogik und Speicherfunktionen anlegen.
- [ ] Speicherformat versionieren und beschädigte/alte Einträge sicher behandeln.
- [ ] `DetectiveProgram` auf `path` aus `data.js` umstellen und `tasksData` entfernen.
- [ ] Aufgaben ausschließlich nach Datum freigeben.
- [ ] Antworten trimmen sowie unabhängig von Groß-/Kleinschreibung und mehrfachen Leerzeichen prüfen.
- [ ] Optional zulässige Antwortvarianten als Array im Datenmodell erlauben.
- [ ] Gelöste Tage sofort in `localStorage` speichern.
- [ ] Einen klar gekennzeichneten Fortschritt-Reset in den Einstellungen oder im Entwicklungsmodus anbieten.
- [ ] Den animierten Sherlock-Login entweder mit einer echten Funktion versehen oder entfernen.

**Abnahme:** Nach Neuladen bleiben gelöste Aufgaben gelöst; ein zukünftiger Tag bleibt gesperrt; ein freigeschalteter Tag lässt sich mit der vorgesehenen Antwort abschließen.

### Phase 3 – Freischaltungen durchgängig anwenden

Ziel: Spieler sehen nur Beweismittel, die bis zum aktuellen bzw. gelösten Ermittlungsstand verfügbar sind.

- [ ] Einen Selektor `getUnlockedContent(path, solvedDays, currentDate)` erstellen.
- [ ] Desktop-Programme anhand von `unlocks.programs` filtern.
- [ ] In `FolderProgram` nur freigeschaltete Ordner und Dateien anzeigen.
- [ ] In `EmailProgram` nur freigeschaltete E-Mails anzeigen.
- [ ] In `InternetProgram` nur freigeschaltete Domains erreichbar machen.
- [ ] Festlegen, ob Tagesinhalte mit dem Datum oder erst nach Lösung des Vortags erscheinen. Diese Regel an einer Stelle implementieren.
- [ ] Leere Zustände sinnvoll anzeigen, etwa „Heute wurden noch keine neuen E-Mails freigeschaltet“.
- [ ] Freischaltungen beim Lösen einer Aufgabe ohne Seitenneuladen aktualisieren.

**Abnahme:** Für jeden Tag 1–24 kann im Zeitreise-Modus nachvollzogen werden, dass exakt die vorgesehenen Inhalte erscheinen.

### Phase 4 – Fehlende Fallprogramme bauen

Ziel: Jede in den Falldaten angekündigte Spur ist tatsächlich benutzbar.

Empfohlene Reihenfolge:

1. **MediaPlayer / Audio:** vorhandene `Audio`-Komponente als eigenes Programm verwenden und den Podcast anbinden.
2. **Banking:** Freddy- und Nikolaus-Konten mit echten Falldaten, Login-Feedback und formatierten Beträgen ergänzen.
3. **Messenger / Chat:** Walters Chatverläufe darstellen; zunächst reicht eine schreibgeschützte Unterhaltung.
4. **Decryptor:** verschlüsselte Nachricht als kleines, nachvollziehbares Rätsel umsetzen.
5. **Kamera:** Aufnahme oder Standbilder mit sinnvoller Bedienung anzeigen.
6. **Quiz:** Multiple-Choice-Befragung aus Tag 20 umsetzen.
7. **Adresssuche:** Eingabe und Prüfung der finalen Adresse aus Tag 23 umsetzen.

- [ ] Für jeden `programs`-Schlüssel aus `path` existiert eine echte React-Komponente.
- [ ] Platzhalter-Zuordnungen zu `MapsProgram` entfernen.
- [ ] Programme über stabile `key`-Werte statt über sichtbare Labels identifizieren.
- [ ] `ComputerProgram` entweder sinnvoll integrieren oder entfernen.

**Abnahme:** Kein Desktop-Symbol öffnet eine fachlich falsche oder leere Anwendung.

### Phase 5 – Bedienung und Windows-95-Politur

Ziel: Die Retro-Oberfläche fühlt sich konsistent an und funktioniert auch auf kleinen Bildschirmen.

- [ ] Fensteraktionen korrekt benennen und implementieren: Schließen schließt, Minimieren minimiert, Maximieren ändert die Größe.
- [ ] Bilder in der Titelleiste durch semantische Buttons mit `aria-label` ersetzen.
- [ ] Tastaturbedienung, Fokuszustände und Enter-Submit für alle Formulare prüfen.
- [ ] Passwörter mit `type="password"` anzeigen und verständliche Fehlermeldungen liefern.
- [ ] Startmenü-Einträge entweder funktional machen oder deaktiviert darstellen.
- [ ] Statuszeile je Programm mit echten Informationen befüllen oder entfernen.
- [ ] Ordner-Breadcrumbs vereinfachen; der aktuell ungenutzte `breadcrumbs`-State kann entfallen.
- [ ] Mobile Layouts testen: Desktop-Icon-Raster, Fensterhöhe, Tabellen, lange Dokumente und Startmenü.
- [ ] Audio-Lautstärke, Pause/Fortsetzen und fehlende Audiodateien robust behandeln.
- [ ] Optional Bootscreen und Sound nur einmal bzw. abhängig von einer Einstellung abspielen.

### Phase 6 – Qualitätssicherung und Veröffentlichung

Ziel: Änderungen am Fall können ohne Angst vor unbemerkten Regressionen vorgenommen werden.

- [ ] Alle 14 aktuellen Oxlint-Warnungen beheben.
- [ ] Vitest und React Testing Library hinzufügen.
- [ ] Unit-Tests für Datumsfreigabe, Unlock-Berechnung, Antwortnormalisierung und Storage-Migration schreiben.
- [ ] Integrationstest für den Ablauf „Tag öffnen → Spur lesen → Antwort lösen → neuer Inhalt sichtbar“ schreiben.
- [ ] Mindestens einen End-to-End-Smoke-Test für Login und Tag 1 ergänzen.
- [ ] Fehlergrenze für defekte Programme und Fallbacks für fehlende Assets ergänzen.
- [ ] `README.md` durch echte Projektbeschreibung, Setup, Skripte, Spielregeln und Deployment-Hinweise ersetzen.
- [ ] CI für `npm run validate:data`, `npm run lint`, Tests und `npm run build` einrichten.
- [ ] Produktionsziel festlegen und prüfen, dass Vite-Basis-Pfad und Assets dort funktionieren.

**Abnahme:** Validierung, Lint, Tests und Build laufen in CI ohne Warnungen oder Fehler.

## 5. Konkreter nächster Sprint

Der erste Sprint sollte bewusst klein bleiben und den vertikalen Ablauf für die ersten zwei Tage vollständig herstellen.

1. `GameProvider`, Storage und Datums-Override implementieren.
2. Sherlock 95 auf die zentralen Tage 1 und 2 umstellen.
3. E-Mail- und Ordnerdaten für Tag 1 und 2 zentral anbinden.
4. Freischaltungen in Desktop, E-Mail und Ordner anwenden.
5. Antwortprüfung und Fortschrittspersistenz testen.
6. Danach dasselbe System ohne Sonderlogik auf Tag 3–24 ausweiten.

Diese Reihenfolge validiert früh die Architektur. Erst wenn ein kompletter Tageswechsel funktioniert, sollten die Spezialprogramme gebaut werden.

## 6. Technische Regeln für weitere Änderungen

- Neue Fallinhalte erhalten immer einen eindeutigen, stabilen String-`key`.
- Komponenten vergleichen keine sichtbaren deutschen Labels, sondern Keys.
- Fallinhalte bleiben Daten; Komponenten enthalten keine fallbezogenen Demo-Arrays.
- Abgeleitete Werte wie „freigeschaltet“ werden berechnet und nicht mehrfach gespeichert.
- Jede neue Programm-ID wird im Datenvalidator und in der Programm-Registry erfasst.
- Antworten werden nie nur durch exakten Rohstring-Vergleich geprüft.
- Geheimnisse in diesem Spiel sind Inhalte, keine echte Authentifizierung. Zugangsdaten dürfen daher nicht als Sicherheitsmechanismus verstanden werden.
- Nach jedem Arbeitspaket mindestens `npm run lint` und `npm run build` ausführen.
- Ein Arbeitspaket ist erst fertig, wenn Fehlerzustand, leerer Zustand und mobile Darstellung berücksichtigt wurden.

## 7. Definition of Done für den Gesamtfall

- Alle 24 Tage sind in der richtigen Reihenfolge spielbar und lösbar.
- Datum, gelöste Aufgaben und freigeschaltete Inhalte bleiben konsistent.
- Alle referenzierten E-Mails, Dateien, Websites und Programme existieren.
- Es gibt keine Demo-Texte, `TODO`-Antworten oder fachlich falschen Platzhalterprogramme mehr.
- Ein neuer Browser startet sauber; ein bestehender Spielstand wird zuverlässig fortgesetzt oder migriert.
- Die App ist per Maus und Tastatur auf Desktop und Smartphone bedienbar.
- Datenvalidierung, Lint, Tests und Produktions-Build laufen automatisiert erfolgreich.
- README und diese Roadmap entsprechen dem tatsächlichen Stand.
