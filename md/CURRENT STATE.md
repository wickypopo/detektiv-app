# Current State

Zuletzt aktualisiert am 28. November 2026.

- [STORY.md](STORY.md) enthält den Tagesablauf, die zusammenhängende Geschichte und offene Storyfragen.
- [WEITERENTWICKLUNG.md](WEITERENTWICKLUNG.md) beschreibt Zielarchitektur, Entwicklungsphasen und Abnahmekriterien.
- [RAETSEL-TEST.md](RAETSEL-TEST.md) dokumentiert den Durchlauf aus Spielersicht, Verbesserungen für jüngere Spieler und fehlende Ressourcen. Enthält Lösungen.

## Aktueller Stand

Die Leiste für den Familien-Spielstand ist auf dem Desktop vorerst ausgeblendet.

Die App startet direkt auf dem Desktop. Tag 1 ist sofort verfügbar, auch vor dem ursprünglichen Startdatum. Ab Tag 2 gelten die geplanten Freischaltdaten.

Alle 24 Tage sind spielbar. Sherlock 95 verwendet die zentralen Falltage. Ab Tag 2 werden Aufgaben und Beweismittel nach Kalenderdatum (Europe/Berlin) freigeschaltet. Gelöste Tage bleiben im selben Browser gespeichert.

Zum lokalen Testen `npm run dev` starten und an die angezeigte URL `?day=1` bis `?day=24` anhängen. Der Parameter schaltet den angegebenen Tag und alle früheren Tage frei. Die Testtage teilen sich den Spielstand dieses Browsers. Im Produktions-Build gilt das Kalenderdatum.

## Erledigt

- [x] Windows-Login, Desktop, Startmenü und Programmfenster als Grundgerüst gebaut.
- [x] Ansichten für Ordner, E-Mail, Internet, Sherlock 95 und Banking angelegt. E-Mail-Anhänge können Bilder und Audio anzeigen.
- [x] 24 Falltage mit Fragen, Freischaltdaten und Verweisen auf Beweismittel zentral erfasst.
- [x] Story-Ablauf und Weiterentwicklungs-Roadmap dokumentiert.
- [x] Produktions-Build geprüft. Oxlint meldet keine Warnungen oder Fehler.
- [x] Sherlock 95 an die zentralen Falltage angebunden und Demo-Aufgaben abgelöst.
- [x] Kalendertage und Beweismittel zentral freigeschaltet. Frühere Tage bleiben nachholbar.
- [x] Lokales Testdatum für Tag 1 und 2 ergänzt.
- [x] Hannahs Auftragsmail und vier Versanddokumente angebunden. Die geplante Route lässt sich über Abholscan, Flugfenster und Weiterfahrt herleiten.
- [x] Antworten normalisiert, gelöste Tage gespeichert und beim Neuladen wiederhergestellt.
- [x] Im frischen Chrome-Spielstand den Login, die Mail, die Sperre an Tag 1, die vier Dokumente an Tag 2, falsche und richtige Antworten sowie beide gespeicherten Lösungen geprüft.
- [x] Tag 3: Sendungsnummer in den Ladungslisten und den Fehlvermerk beim Entladen in Miami eingebunden.
- [x] Tag 4: Hannahs Podcast-Mail und MediaPlayer mit Browser-Vorlesefunktion und Transkript eingebunden.
- [x] Tag 5: Flugbericht und vorläufige Passagierübersicht freigeschaltet. Der Bericht nennt den Piloten und den gemeldeten Treibstoffmangel.
- [x] Tag 6: Interview und Hannahs Hinweis eingebunden. Freddy sagt, der Treibstoff hätte bis Miami gereicht.
- [x] Tag 7: Personalakte, Dienstplan, Reportage und Artikel im Freddy-Backup lesbar gemacht.
- [x] Tag 8: Zwei datierte, schreibgeschützte Kontoauszüge in Money Flow und Hannahs Hinweis eingebunden.
- [x] Tag 9: Northpole-Website mit Ansprechpartnern und Kommentaren freigeschaltet. Hannah liefert die Adresse per Mail.
- [x] Tag 10: Zwei lesbare Versionen der Passagierliste zeigen die geänderten Sitzplätze.
- [x] Tag 11: Freddys Aussage nennt zwei andere Sendungsnummern aus dem Frachtmanifest und das Geräusch in der Paketkammer.
- [x] Tag 12: Walters fünf Unterlagen eingebunden. Der Chat erklärt die abgelehnte Übergabe, die Tickets zeigen zweimal null Stück Aufgabegepäck.
- [x] Tag 13: Kamera-Archiv mit zwei schematischen Standbildern, Hannahs Mail und Nikolaus' Stellungnahme eingebunden. Die Besucherkennung verbindet Aufnahme und Dokument.
- [x] Tag 14: Interne Nachrichten der Nikolaus Co. KG werden ausgewertet.
- [x] Tag 15: Parcels First unter `www.parcelsfirst.us` freigeschaltet. Hannah schickt die Adresse und Walter kommentiert den Blogbeitrag.
- [x] Tag 16: Walters PIN-Notiz eingebunden. Das Spionhandy ist sichtbar und kündigt das Chatarchiv für Tag 17 an.
- [x] Tag 17: PIN-Abfrage und Chatarchiv umgesetzt. Der Chat setzt Walters abgelehnten Vorschlag aus Tag 12 mit Peters Treffen in Halle B in Verbindung.
- [x] An Tag 18 kopiert die Familie Walters Drohbrief und fügt ihn in `Decryption.exe` ein. Eine Verschiebung um fünf Buchstaben nach rechts legt den Hinweis auf die vierte Klasse offen.
- [x] An Tag 19 führen Hannahs Mail und Walters Lebenslauf zur Schülerakte auf schulakte.de. Die Suche verlangt Schule und Person. Sherlock 95 bietet fünf Antworten zum Weihnachtstheater.
- [x] Tag 20: Befragung mit drei Multiple-Choice-Fragen umgesetzt. Der Fortschritt wird nach drei richtigen Antworten gespeichert.
- [x] Tag 21: Walters Geständnis verbindet die Schulakte mit Peters Erpressung und erklärt, wie das Paket in eine neutrale Kiste gelangte.
- [x] Tag 22 führt über Hannahs Mail zum Zahlenrätsel in Peters neuem Blogeintrag.
- [x] An Tag 23 bittet Frida Frost per E-Mail um Hilfe. Im Telefonbuch stehen fünf Kontakte. Nikos Zusage löst den Tag.
- [x] Tag 24 enthält Hannahs Weihnachtsmail und das wiederholbare Finale in Sherlock 95.
- [x] Alle 24 Aufgaben in einem frischen Chrome-Spielstand beantwortet und nach dem Neuladen als gelöst geprüft. Die Freischaltverweise aller Tage auf fehlende und doppelte IDs geprüft.
- [x] Fenstersteuerung umgesetzt. Minimieren und Wiederöffnen erhalten den Programminhalt. Maximieren, Wiederherstellen und Schließen per Escape funktionieren.
- [x] Login, Desktop, Taskleiste und Ordneransicht für schmale Bildschirme angepasst. Breite Dokumenttabellen scrollen innerhalb der Ansicht. Alle Programmfenster bei 320 Pixel Breite in Chrome geöffnet.
- [x] Die Ziele von Freddys zwei Sendungen im DHL-Protokoll an Frachtmanifest und Aussage angeglichen.
- [x] Acht ursprüngliche Ablenkungsordner ab Tag 1 wiederhergestellt, darunter Dad’s Documents mit Car Prices 1997.xls. Fehlende Medien bleiben als Dateieinträge sichtbar.

- [x] Redaktioneller Browserdurchlauf aller 24 Tage anhand der im Spiel sichtbaren Belege. Befunde und Ressourcenaudit in `RAETSEL-TEST.md` dokumentiert.

## Offen

- [ ] Fragen, Belege und Hinweise für jüngere Spieler nach den priorisierten Befunden aus `RAETSEL-TEST.md` überarbeiten.
- [ ] Mit einer Person testen, die den Fall noch nicht kennt.

## Entwicklungsprotokoll

- **17. Dezember 2026** – Tag 22 ersetzt den alten Bericht durch Peters Blogeintrag zum Einbruch. Im Browser die Freischaltung, den Schnellzugriff, beide Beiträge, den Code, falsche und richtige Antworten sowie das erneute Laden geprüft. Lint und Build erfolgreich.

- **17. Dezember 2026** – Tag 24 mit Hannahs Mail, Abschlussbutton, Win95-Fenster und Schneefall umgesetzt. Alten Bericht und Depotverweise entfernt. Fridas angekündigter Anhang steht aus. Im Browser die Sperre, Mail, Speicherung, Wiederholung, mobile Ansicht und Schließen geprüft. Lint und Build erfolgreich.

- **17. Dezember 2026** – Tag 23 verwendet Fridas Mail und die fünf Telefonantworten aus der Vorlage. Adresssuche und Depotverzeichnis entfernt. Die Depotbezüge in Tag 22 und 24 sind noch offen. Im Browser die Freischaltung, Mail, alle Anrufe, vorzeitiges Auflegen und Speicherung nach Neuladen geprüft. Lint und Build erfolgreich.

- **17. Dezember 2026** – Das Internet-Programm zeigt besuchte, freigeschaltete Websites als Schnellzugriff unter der Adressleiste. Die Tabs nutzen lokal gespeicherte Besuche. Im Browser auf ungültige Adressen, doppelte Einträge, Seitenwechsel, Neuladen und Tagessperren geprüft. Lint und Build erfolgreich.

- **17. Dezember 2026** – Tag 19 auf das Schuljahr 1999/2000 umgestellt und den separaten Schulnachweis entfernt. Im Browser die Sperre an Tag 18, Mail, Lebenslauf, falsche und richtige Suche, acht Einträge, schmale Ansicht, Antwortprüfung und Speicherung nach Neuladen geprüft. Lint und Build erfolgreich.

- **17. Dezember 2026** – Peters Drohbrief an Tag 18 sprachlich korrigiert und neu verschlüsselt. Im Browser mit Tastatur und Maus geprüft, dass die Bestätigung nach fünf Schritten nach rechts erscheint und Sherlock 95 offen bleibt. Lint und Build erfolgreich.

- **17. Dezember 2026** – Tag 18 hat eine Win95-Oberfläche mit zwei Alphabetzeilen und Live-Vorschau. Kopieren und Einfügen per Schaltflächen und Tastatur sowie beide Verschieberichtungen im Browser geprüft. Die Bestätigung lässt die Aufgabe in Sherlock 95 offen.

- **17. Dezember 2026** – Tag 18 übernimmt den verschlüsselten Drohbrief einschließlich der Schreibweisen und Leerzeichen aus der Vorlage. Originaltext, Anzeige in `decryptor.exe`, Entschlüsselung und alle vier gültigen Antworten geprüft. Lint und Build erfolgreich.

- **2. Dezember 2026** – Lokale Spielstände behalten ihren bisherigen Speicherschlüssel und erhalten beim Speichern eine zweite Kopie. Beim Laden werden gültige gelöste Tage aus beiden Kopien zusammengeführt.

Für spätere Updates den bestehenden Speicherstand weiterhin lesen und gelöste Tage ihren bisherigen Fallnummern zuordnen. Bei einem Formatwechsel zuerst den alten Stand übernehmen und die Migration mit vorhandenen Spielständen prüfen. Lokale Spielstände sind an das Browserprofil und die Website-Adresse gebunden.

- **2. Dezember 2026** – Desktop-Login entfernt. Die App öffnet sich direkt auf dem Desktop.

- **1. Dezember 2026** – E-Mails zeigen das Datum ihres Falltags in der Übersicht und in der geöffneten Mail. Der Posteingang zeigt die neuesten Mails zuerst.

- **1. Dezember 2026** – Die Taskleiste zeigt wieder Start und den versenkten Bereich mit Lautsprecher und AM/PM-Uhr. Der Fensterbutton erscheint beim Minimieren.

- **1. Dezember 2026** – Tag 8 zeigt die vollständigen Kontoauszüge mit Kontoständen in Money Flow. Hannahs bestehende Mail und Sherlock 95 führen zum Vergleich am 29.11. Beide Ja/Nein-Fragen erwarten „Ja“.

- **1. Dezember 2026** – Tag 7 um den Zeitungsausschnitt zu Nikolaus’ Spendenaufruf im Ordner Freddy Backup ergänzt.

- **1. Dezember 2026** – Hannahs Recherche-Mail zusammen mit Freddys Unterlagen für Tag 7 freigeschaltet und die Spielübersicht ergänzt.

- **1. Dezember 2026** – Hannahs E-Mail zu den Transportlisten für Tag 2 freigeschaltet und die Spielübersicht ergänzt.

- **1. Dezember 2026** – Tag 6 um drei Audioaussagen im Ordner Flughafenbefragungen und Hannahs neue Mail ergänzt. Sherlock 95 akzeptiert Freddy oder die Hilfe-Option. Lint und Produktions-Build erfolgreich.

- **1. Dezember 2026** – Tag 5 um den offiziellen Flugbericht mit 50 Passagieren und Hannahs E-Mail ergänzt. Der Bericht ordnet NPG 2911 der in den Versandunterlagen verwendeten Flugnummer NG 241 zu. Lint und Produktions-Build erfolgreich.

- **1. Dezember 2026** – Tag 4 spielt die Podcastaufnahme im MediaPlayer ab und zeigt Hannahs neue E-Mail. Das Transkript bleibt verfügbar. Lint und Produktions-Build erfolgreich.

- **1. Dezember 2026** – Die Leiste für den Familien-Spielstand auf dem Desktop ausgeblendet. Lint und Produktions-Build erfolgreich.

- **28. November 2026** – Alle 24 Tage anhand der sichtbaren Hinweise in einem frischen Chrome-Profil gelöst und nach dem Neuladen geprüft. Fragen, Storylogik und Ressourcen dokumentiert. Die Rätsel selbst blieben bei diesem Review in ihrem bestehenden Stand.
- **28. November 2026** – Fensterbedienung, Fokus beim Öffnen, Login-Abbruch, schmales Layout und horizontales Scrollen von Dokumenttabellen überarbeitet. Beim Abgleich der Ladungslisten zwei widersprüchliche Zielorte für Freddys Sendungen auf Miami korrigiert. Chrome bei 320 Pixeln mit allen Programmfenstern, Fensteraktionen und der finalen Antwort geprüft. Build und Lint erfolgreich.
- **28. November 2026** – Tag 21 bis 24 umgesetzt, einschließlich Geständnis, Rollenklärung, Adresssuche und Rückgabe der Sendung. Peters Erpressung, Freddys unabhängiger Zwischenstopp und Nikos Hilfe als Storyentscheidungen dokumentiert. In Chrome frühe Sperren, Finale, falsche und richtige Adresse sowie alle 24 gespeicherten Lösungen geprüft. Alle Freischaltverweise vorhanden und Schlüssel eindeutig. Produktions-Build erfolgreich, drei Lint-Warnungen.
- **28. November 2026** – Tag 18 bis 20 umgesetzt und die Story um Schule, Klasse und Inhalt der Akte ergänzt. Die Akte zeigt Peter als früheren Klassenkameraden und als Besitzer einer Kopie der ursprünglichen Ausgabeliste. Sie legt nicht fest, wer die Drohung verschickt hat. In Chrome frühe Sperren, Entschlüsselung, fehlgeschlagene und erfolgreiche Aktenanfrage, Quizbewertung und gespeicherten Fortschritt geprüft. Build erfolgreich, drei Lint-Warnungen.
- **27. November 2026** – Tag 15 bis 17 umgesetzt und die Storytabelle aktualisiert. Die PIN ist ein gemeinsames Falldatum für Notiz, Antwortprüfung und Spionhandy. Der Chat zeigt eine geplante Übergabe bei Halle B. Welche Sendung Peter tatsächlich mitnahm, bleibt offen. In Chrome Blog-Freigabe, PIN-Fund, Sperre an Tag 16, falsche und richtige PIN, erneutes Sperren, Antworten und gespeicherten Fortschritt geprüft. Build erfolgreich, drei Lint-Warnungen.
- **27. November 2026** – Tag 12 bis 14 umgesetzt. Walters Unterlagen, Kamera-Archiv und interne Nachrichten ergänzt. Frühe Sperren, alle fünf Walter-Dateien, Standbildwechsel, Hinweise, Antworten und gespeicherten Fortschritt in Chrome geprüft. Build erfolgreich, drei Lint-Warnungen. Frühere technische Entscheidungen unten nachgetragen.
- **27. November 2026** – Tag 9 bis 11 umgesetzt. Der Internet-Browser öffnet anhand der Tagesfreigabe nur verfügbare Fall-Websites. Chrome-Durchlauf für Website-Sperren, Passagierlisten, Freddys Aussage, Antwortvarianten und gespeicherte Lösungen erfolgreich. Produktions-Build erfolgreich.
- **27. November 2026** – Tag 6 bis 8 umgesetzt. Money Flow öffnet die für den Fall bereitgestellten Auszüge per Kontowahl. Freischaltungen, Inhalte, Antworten und Speicherung in Chrome geprüft. Produktions-Build erfolgreich.
- **27. November 2026** – Acht ursprüngliche Desktop-Ordner mitsamt Dateieinträgen wiederhergestellt. Der Ordnerbrowser ist ab Tag 1 verfügbar. Fallordner erscheinen weiter zum vorgesehenen Tag. Vorhandene Textinhalte sind lesbar, Einträge mit fehlenden Mediendateien bleiben sichtbar und lassen sich nicht öffnen. In Chrome mit Tag 1 und 2 geprüft. Produktions-Build erfolgreich.
- **27. November 2026** – Tag 3 bis 5 umgesetzt und URL-Vorschau auf alle spielbaren Tage erweitert. Im Chrome-Durchlauf Freischaltungen, Beweismittel, Podcast-Transkript, Antworten und gespeicherten Fortschritt geprüft. Produktions-Build erfolgreich. Lint meldet sieben Warnungen.
- **27. November 2026** – Tag 1 als sofort verfügbaren Einstieg gesetzt. Tag 2 bleibt bis zum 2. Dezember gesperrt.
- **27. November 2026** – Tag 1 und 2 an den Spielzustand angebunden. Die Auftragsmail wird nach dem vorhandenen Desktop-Login gelesen. Die Zugangsdaten für diesen Login werden vorab mitgeteilt. Die Versandunterlagen liefern eine nachvollziehbare Route bis Miami und weiter nach Weston. Chrome-Durchlauf und Produktions-Build erfolgreich.
- **27. November 2026** – Repository analysiert und Weiterentwicklungs-Roadmap geschrieben. Anschließend den Ami-Kalender mit der App abgeglichen und den Storyablauf als Tagesliste und fortlaufende Geschichte dokumentiert. Der Ausgangsstand hält Tag 1 und 2 als ersten spielbaren Abschnitt fest.

### Nachtrag zu früheren Implementierungen

- **Tag 1–2:** Ein gemeinsamer Spielzustand versorgt Desktop, E-Mail, Ordner und Sherlock 95. Gelöste Tage werden versioniert in `localStorage` gespeichert. Eingaben ignorieren Groß-/Kleinschreibung und überzählige Leerzeichen. Die Ordner- und Dateifreigaben werden getrennt geprüft. Die Desktop-Anmeldung bleibt separat vom Fallfortschritt.
- **Tag 3–5:** Der Flugplan zeigt die gebuchte Direktstrecke. Die tatsächliche Landung in Frankfurt und der Pilot stehen erst im später freigeschalteten Flugbericht. Die Passagierübersicht von Tag 5 zeigt Sitzgruppen. Die namentlichen Listen folgen an Tag 10. Der Podcast verwendet die Vorlesefunktion des Browsers und hat ein Transkript.
- **Tag 6–8:** Die Flugfrage von Tag 6 prüft den tatsächlichen Widerspruch zum Bericht. Für frei formulierte Antworten stehen ausdrücklich erlaubte Varianten in den Falldaten. Die Kontoauszüge liegen separat als Falldaten vor. In Money Flow stehen beide Auszüge direkt zur Auswahl.
- **Tag 9–11:** Die Adressleiste akzeptiert Eingaben mit und ohne Protokoll und `www`. Die Website-Freigabe wird über stabile Schlüssel gesteuert. Die geänderten Sitzplätze und Freddys zwei Sendungsnummern lassen sich mit den früheren Unterlagen abgleichen.

## Pflege

Bei jeder Projektänderung in diesem Dokument den Stand und die betroffenen Aufgaben aktualisieren. Erledigte Punkte nach der Prüfung abhaken und ins passende Erledigt-Kapitel übernehmen. Im Entwicklungsprotokoll das Datum, die konkrete Änderung und den Prüfnachweis ergänzen. Frühere Einträge erhalten und fehlende Details als Nachtrag kennzeichnen. Offene Entscheidungen und Blocker beim jeweiligen Punkt festhalten.
