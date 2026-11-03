import { useState } from "react";
import DesktopIcon from "../components/DesktopIcon";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const folders = [
  {
    id: 1,
    name: "Totally Not Secret",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 101,
        name: "Nothing To See Here.txt",
        type: "txt",
        icon: "/icons/Notepad document.png",
        content: "Seriously. There is nothing here.",
        clickable: true,
        visible: true,
      },
      {
        id: 102,
        name: "Passwords Final.txt",
        type: "txt",
        icon: "/icons/Notepad document.png",
        content: "admin123\n\npassword\n\nhunter2",
        clickable: true,
        visible: true,
      },
      {
        id: 103,
        name: "Definitely Not Evidence.bmp",
        type: "img",
        icon: "/icons/Painting.png",
        src: "/files/evidence.bmp",
        clickable: true,
        visible: true,
      },
    ],
  },

  {
    id: 2,
    name: "Homework",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 201,
        name: "Math Homework.doc",
        type: "doc",
        icon: "/icons/WordPad document.png",
        clickable: false,
        visible: true,
      },
      {
        id: 202,
        name: "Tax Fraud.xls",
        type: "xls",
        icon: "/icons/Sheet with cubes.png",
        clickable: false,
        visible: true,
      },
      {
        id: 203,
        name: "Do Not Open.exe",
        type: "exe",
        icon: "/icons/Program.png",
        clickable: false,
        visible: true,
      },
    ],
  },

  {
    id: 3,
    name: "Important Stuff",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 301,
        name: "Shopping List.txt",
        type: "txt",
        icon: "/icons/Notepad document.png",
        content: "Milk\nBread\nCoffee\nSomething important",
        clickable: true,
        visible: true,
      },
      {
        id: 302,
        name: "Meeting Notes.doc",
        type: "doc",
        icon: "/icons/WordPad document.png",
        clickable: false,
        visible: true,
      },
      {
        id: 303,
        name: "Very Important.bmp",
        type: "img",
        icon: "/icons/Painting.png",
        clickable: false,
        visible: true,
      },
    ],
  },

  {
    id: 9,
    name: "Shipment Tracking",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 905,
        name: "DHL Transport Report.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        visible: true,
        content: `*Dokument-Nr.:* DHL-KI-HAM-2811  
*Zeitraum:* 28.11.–29.11.  
*Ziel:* Flughafen Hamburg  

| Nr. | Fahrzeug-ID | Kennzeichen | Abfahrt Kiel | Ankunft Hamburg |
|---:|---|---|---|---|
| 01 | DHL-KI-047 | KI-DH 2841 | 28.11., 05:30 | 28.11., 06:45 |
| 02 | DHL-KI-112 | KI-DH 3917 | 28.11., 08:00 | 28.11., 09:15 |
| 03 | DHL-KI-083 | KI-DH 5273 | 28.11., 11:00 | 28.11., 12:15 |
| 04 | DHL-KI-156 | KI-DH 6148 | 28.11., 14:30 | 28.11., 15:45 |
| 05 | DHL-KI-029 | KI-DH 7382 | 28.11., 19:45 | 28.11., 21:00 |
| 06 | DHL-KI-091 | KI-DH 8456 | 29.11., 05:30 | 29.11., 06:45 |
| 07 | DHL-KI-174 | KI-DH 1935 | 29.11., 08:15 | 29.11., 09:30 |
| 08 | DHL-KI-065 | KI-DH 4629 | 29.11., 12:00 | 29.11., 13:15 |
| 09 | DHL-KI-138 | KI-DH 5714 | 29.11., 16:00 | 29.11., 17:15 |
| 10 | DHL-KI-203 | KI-DH 6893 | 29.11., 19:45 | 29.11., 21:00 |`,
      },

      {
        id: 906,
        name: "UPS Transport Overview.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        visible: true,
        content: `# UPS – TRANSPORTÜBERSICHT
## Miami International Airport → Weston, Florida

*Dokument:* UPS-MIA-WES-2911  
*Zeitraum:* 29.11., 10:00 Uhr bis 30.11., 15:00 Uhr  
*Startpunkt:* Miami International Airport (MIA)  
*Transportziel:* UPS-Logistikzentrum Weston, Florida  
*Status:* Abgeschlossen

| Nr. | Fahrzeugnummer | Kennzeichen | Abfahrt Miami | Ankunft Weston | Status |
|---:|---|---|---|---|---|
| 01 | UPS-MIA-084 | FL-UPS 2841 | 29.11. – 10:15 | 29.11. – 11:05 | Zugestellt |
| 02 | UPS-MIA-126 | FL-UPS 3917 | 29.11. – 11:00 | 29.11. – 11:50 | Zugestellt |
| 03 | UPS-MIA-053 | FL-UPS 5273 | 29.11. – 12:20 | 29.11. – 13:10 | Zugestellt |
| 04 | UPS-MIA-192 | FL-UPS 6148 | 29.11. – 13:45 | 29.11. – 14:35 | Zugestellt |
| 05 | UPS-MIA-071 | FL-UPS 7382 | 29.11. – 15:10 | 29.11. – 16:00 | Zugestellt |
| 06 | UPS-MIA-143 | FL-UPS 8456 | 29.11. – 17:30 | 29.11. – 18:20 | Zugestellt |
| 07 | UPS-MIA-218 | FL-UPS 1935 | 29.11. – 19:15 | 29.11. – 20:05 | Zugestellt |
| 08 | UPS-MIA-095 | FL-UPS 4629 | 29.11. – 21:40 | 29.11. – 22:30 | Zugestellt |
| 09 | UPS-MIA-167 | FL-UPS 5714 | 30.11. – 00:15 | 30.11. – 01:05 | Zugestellt |
| 10 | UPS-MIA-032 | FL-UPS 6893 | 30.11. – 03:20 | 30.11. – 04:10 | Zugestellt |
| 11 | UPS-MIA-154 | FL-UPS 7138 | 30.11. – 06:00 | 30.11. – 06:50 | Zugestellt |
| 12 | UPS-MIA-109 | FL-UPS 8264 | 30.11. – 08:25 | 30.11. – 09:15 | Zugestellt |
| 13 | UPS-MIA-231 | FL-UPS 9472 | 30.11. – 10:40 | 30.11. – 11:30 | Zugestellt |
| 14 | UPS-MIA-062 | FL-UPS 3581 | 30.11. – 12:15 | 30.11. – 13:05 | Zugestellt |
| 15 | UPS-MIA-185 | FL-UPS 4926 | 30.11. – 14:10 | 30.11. – 15:00 | Zugestellt |

### Bemerkungen

- Alle 15 Transporte wurden laut System erfolgreich abgeschlossen.
- Es wurden keine besonderen Vorkommnisse gemeldet.
- Alle Fahrzeuge wurden am Logistikstandort Weston registriert.
- Die Transportdaten beziehen sich auf die reguläre regionale Paketzustellung.

*Erstellt durch:* UPS – Florida Regional Transport Coordination  
*Dokumentstatus:* INTERNAL – TRANSPORT ARCHIVE`,
      },

      {
        id: 907,
        name: "International Christmas Flights.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        visible: true,
        content: `# FLUGÜBERSICHT – INTERNATIONALE WEIHNACHTSTRANSPORTE

*Fluggesellschaft:* Northpole Global  
*Zeitraum:* 27.11.–30.11.  

| Nr. | Flugnummer | Strecke | Abflug | Ankunft |
|---:|---|---|---|---|
| 01 | NG 105 | Hamburg → London → Miami | 27.11., 05:45 | 27.11., 15:10 |
| 02 | NG 176 | Hamburg → Toronto | 27.11., 13:20 | 27.11., 21:05 |
| 03 | NG 209 | Hamburg → Reykjavík → Miami | 28.11., 06:30 | 28.11., 16:45 |
| 04 | NG 241 | Hamburg → Frankfurt → Miami | 29.11., 08:15 | 29.11., 16:20 |
| 05 | NG 318 | Hamburg → London → New York | 29.11., 10:30 | 29.11., 17:45 |
| 06 | NG 427 | Hamburg → Paris → Miami | 29.11., 14:20 | 29.11., 23:10 |
| 07 | NG 562 | Hamburg → Paris → Chicago | 29.11., 18:40 | 30.11., 03:15 |
| 08 | NG 693 | Hamburg → Reykjavík → Miami | 30.11., 06:50 | 30.11., 16:30 |
| 09 | NG 714 | Hamburg → Madrid → Miami | 30.11., 11:25 | 30.11., 21:50 |`,
      },

      {
        id: 908,
        name: "DHL Order Confirmation.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        visible: true,
        content: `# DHL – AUFTRAGSBESTÄTIGUNG
## Internationaler Paketversand

---

*Sendungsnummer:* JD0146 8392 7510 42

*Auftragsdatum:* 28.11.  
*Auftrag erfasst:* 21:29 Uhr

### Absender
Kiel, Deutschland

### Empfänger
Weston, Florida, USA

### Versanddetails

| Angabe | Information |
|---|---|
| Versandart | DHL International |
| Versandart-Zusatz | Internationales Paket |
| Abgabeort | DHL-Paketannahmestelle Kiel |
| Abgabedatum | 28.11. |
| Abgabezeit | 21:29 Uhr |
| Zielland | Vereinigte Staaten |
| Zielort | Weston, Florida |
| Weiterleitung | Internationales Logistikzentrum |

### Sendungsstatus

*28.11., 21:29 Uhr – Sendung eingeliefert*

Die Sendung wurde erfolgreich entgegengenommen und zur weiteren Bearbeitung im internationalen Versandnetz erfasst.

*Voraussichtlicher nächster Schritt:* Transport zum Exportzentrum und Vorbereitung für den internationalen Lufttransport.

---

Vielen Dank für Ihren Versandauftrag.

*DHL – Internationaler Paketservice*`,
      },
    ],
  },

  {
    id: 4,
    name: "Evidence",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 401,
        name: "Suspect 01.bmp",
        type: "img",
        icon: "/icons/Painting.png",
        src: "/files/suspect01.bmp",
        clickable: true,
        visible: true,
      },
      {
        id: 402,
        name: "Mysterious Noise.wav",
        type: "audio",
        icon: "/icons/Volume Wave.png",
        src: "/files/mysterious-noise.wav",
        clickable: true,
        visible: true,
      },
      {
        id: 403,
        name: "Clue.txt",
        type: "txt",
        icon: "/icons/Notepad document.png",
        content: "The password is NOT 'password'. Probably.",
        clickable: true,
        visible: true,
      },
    ],
  },

  {
    id: 10,
    name: "Ladungslisten",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 904,
        name: "Flight Report NPG 2911.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        visible: true,
        content: `# NORTHPOLE GLOBAL
## OFFIZIELLER FLUGBERICHT

*Dokumentennummer:* NPG-FR-2911-087  
*Flugnummer:* NPG 2911  
*Datum:* 29. November  
*Abflughafen:* Hamburg (HAM)  
*Zwischenlandung:* Frankfurt am Main (FRA)  
*Zielflughafen:* Miami International Airport (MIA)

### 1. Flugbesatzung

| Funktion | Name |
|---|---|
| Pilot | Freddy Fliegerich |

### 2. Passagierliste (alphabetisch)

| Nr. | Name |
|---:|---|
| 01 | Amelie Apfelduft |
| 02 | Anna Ausstecherle |
| 03 | Anton Advent |
| 04 | Bastian Bimmel |
| 05 | Benno Zimtstern |
| 06 | Bruno Bratapfel |
| 07 | Clara Christkind |
| 08 | Ella Eiskristall |
| 09 | Emil Engel |
| 10 | Emilia Engel |
| 11 | Erik Eiszapfen |
| 12 | Finn Flocke |
| 13 | Frieda Flockenwirbel |
| 14 | Fritz Flocke |
| 15 | Greta Glitzer |
| 16 | Greta Glöckchen |
| 17 | Holly Jolly |
| 18 | Hugo Holzspielzeug |
| 19 | Hugo Schneekristall |
| 20 | Ida Ilex |
| 21 | Ida Immergrün |
| 22 | Jakob Jingle |
| 23 | Karl Krippenbauer |
| 24 | Klara Kerzenschein |
| 25 | Klaus Kugelmann |
| 26 | Leni Lametta |
| 27 | Lotte Lebkuchen |
| 28 | Lotta Lichterglanz |
| 29 | Maja Mistelzweig |
| 30 | Marie Mandel |
| 31 | Max Mützenberger |
| 32 | Moritz Mandelkern |
| 33 | Moritz Mütze |
| 34 | Nele Nussknacker |
| 35 | Niko Klaus |
| 36 | Ole Ofenplätzchen |
| 37 | Oskar Ochs |
| 38 | Oskar Tannengrün |
| 39 | Paul Punsch |
| 40 | Paula Päckchen |
| 41 | Paula Puderzucker |
| 42 | Rosa Rentier |
| 43 | Selma Schneemann |
| 44 | Susi Schneeflocke |
| 45 | Theo Tannenduft |
| 46 | Theo Zuckerstange |
| 47 | Tilda Tannenzweig |
| 48 | Tim Tannenbaum |
| 49 | Walter Winter |
| 50 | Willi Weihnachtsstern |

### 3. Flugverlauf

| Ereignis | Uhrzeit |
|---|---|
| Abflug Hamburg | 08:15 Uhr |
| Zwischenlandung Frankfurt | 10:40 Uhr |
| Abschluss Betankung | 11:35 Uhr |
| Weiterflug nach Miami | 11:45 Uhr |
| Ankunft Miami | 16:20 Uhr |

Aufgrund einer fehlerhaften Treibstoffkalkulation wurde bei der Zwischenlandung in Frankfurt festgestellt, dass die verbleibende Treibstoffmenge für den Weiterflug nicht ausreichend war.

Aus Sicherheitsgründen wurde eine außerplanmäßige Zwischenlandung zur Betankung durchgeführt.

Nach Abschluss des Tankvorgangs konnte der Flug problemlos fortgesetzt werden.

### 4. Frachtstatus

Laut abschließender Meldung wurde die gesamte Ladung vollständig und unbeschädigt am Zielflughafen angeliefert.

- *Besondere Vorkommnisse:* Keine weiteren gemeldet.
- *Frachtstatus:* Vollständig zugestellt.

### 5. Abschlussbemerkung

Abgesehen von der ungeplanten Zwischenlandung in Frankfurt verlief der Flug ohne weitere Zwischenfälle. Die gesamte Ladung wurde am Zielflughafen Miami entladen und an die zuständige Weihnachtslogistik übergeben.

*Bericht erstellt durch:* Flug- und Transportkoordination  
*Northpole Global*

*Dokumentstatus:* FREIGEGEBEN – INTERN`,
      },
      {
        id: 909,
        name: "DHL Loading List.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        visible: true,
        content: `# DHL – VERLADELISTE / SENDUNGSÜBERSICHT
## Transport Kiel → Flughafen Hamburg

*Dokument-Nr.:* DHL-KI-047-2811  
*Fahrzeug-ID:* DHL-KI-047  
*Kennzeichen:* KI-DH 2841  
*Abfahrt:* 28.11., 05:30 Uhr  
*Geplante Ankunft:* 28.11., 06:45 Uhr  
*Ziel:* Flughafen Hamburg  
*Gesamtzahl Sendungen:* 101

| Nr. | Interne Paket-ID | Sendungsnummer | Zielort |
|---:|---|---|---|
| 001 | KI-2811-0001 | JD0146 8392 7510 43 | Berlin |
| 002 | KI-2811-0002 | JD0146 8392 7510 44 | München |
| 003 | KI-2811-0003 | JD0146 8392 7510 45 | Hamburg |
| 004 | KI-2811-0004 | JD0146 8392 7510 46 | Miami, USA |
| 005 | KI-2811-0005 | JD0146 8392 7510 47 | Köln |
| 006 | KI-2811-0006 | JD0146 8392 7510 48 | Frankfurt |
| 007 | KI-2811-0007 | JD0146 8392 7510 49 | London |
| 008 | KI-2811-0008 | JD0146 8392 7510 50 | Paris |
| 009 | KI-2811-0009 | JD0146 8392 7510 51 | Amsterdam |
| 010 | KI-2811-0010 | JD0146 8392 7510 52 | Miami, USA |
| 011 | KI-2811-0011 | JD0146 8392 7510 53 | Wien |
| 012 | KI-2811-0012 | JD0146 8392 7510 54 | Zürich |
| 013 | KI-2811-0013 | JD0146 8392 7510 55 | Madrid |
| 014 | KI-2811-0014 | JD0146 8392 7510 56 | Rom |
| 015 | KI-2811-0015 | JD0146 8392 7510 57 | Stockholm |
| 016 | KI-2811-0016 | JD0146 8392 7510 58 | Miami, USA |
| 017 | KI-2811-0017 | JD0146 8392 7510 59 | Oslo |
| 018 | KI-2811-0018 | JD0146 8392 7510 60 | Kopenhagen |
| 019 | KI-2811-0019 | JD0146 8392 7510 61 | Prag |
| 020 | KI-2811-0020 | JD0146 8392 7510 62 | Warschau |
| 021 | KI-2811-0021 | JD0146 8392 7510 63 | Miami, USA |
| 022 | KI-2811-0022 | JD0146 8392 7510 64 | Brüssel |
| 023 | KI-2811-0023 | JD0146 8392 7510 65 | Dublin |
| 024 | KI-2811-0024 | JD0146 8392 7510 66 | Leipzig |
| 025 | KI-2811-0025 | JD0146 8392 7510 67 | Stuttgart |
| 026 | KI-2811-0026 | JD0146 8392 7510 68 | Miami, USA |
| 027 | KI-2811-0027 | JD0146 8392 7510 69 | Bremen |
| 028 | KI-2811-0028 | JD0146 8392 7510 70 | Hannover |
| 029 | KI-2811-0029 | JD0146 8392 7510 71 | Rostock |
| 030 | KI-2811-0030 | JD0146 8392 7510 72 | Lübeck |
| 031 | KI-2811-0031 | JD0146 8392 7510 73 | Miami, USA |
| 032 | KI-2811-0032 | JD0146 8392 7510 74 | Flensburg |
| 033 | KI-2811-0033 | JD0146 8392 7510 75 | Düsseldorf |
| 034 | KI-2811-0034 | JD0146 8392 7510 76 | Dortmund |
| 035 | KI-2811-0035 | JD0146 8392 7510 77 | New York, USA |
| 036 | KI-2811-0036 | JD0146 8392 7510 78 | Toronto, Kanada |
| 037 | KI-2811-0037 | JD0146 8392 7510 79 | Chicago, USA |
| 038 | KI-2811-0038 | JD0146 8392 7510 80 | Miami, USA |
| 039 | KI-2811-0039 | JD0146 8392 7510 81 | Los Angeles, USA |
| 040 | KI-2811-0040 | JD0146 8392 7510 82 | Boston, USA |
| 041 | KI-2811-0041 | JD0146 8392 7510 83 | Seattle, USA |
| 042 | KI-2811-0042 | JD0146 8392 7510 84 | Vancouver, Kanada |
| 043 | KI-2811-0043 | JD0146 8392 7510 85 | Montréal, Kanada |
| 044 | KI-2811-0044 | JD0146 8392 7510 86 | Miami, USA |
| 045 | KI-2811-0045 | JD0146 8392 7510 87 | Atlanta, USA |
| 046 | KI-2811-0046 | JD0146 8392 7510 88 | Tokio, Japan |
| 047 | KI-2811-0047 | JD0146 8392 7510 89 | Osaka, Japan |
| 048 | KI-2811-0048 | JD0146 8392 7510 90 | Seoul, Südkorea |
| 049 | KI-2811-0049 | JD0146 8392 7510 91 | Sydney, Australien |
| 050 | KI-2811-0050 | JD0146 8392 7510 92 | Melbourne, Australien |
| 051 | KI-2811-0051 | JD0146 8392 7510 42 | Weston, USA |
| 052 | KI-2811-0052 | JD0146 8392 7510 94 | Miami, USA |
| 053 | KI-2811-0053 | JD0146 8392 7510 95 | Auckland, Neuseeland |
| 054 | KI-2811-0054 | JD0146 8392 7510 96 | Kapstadt, Südafrika |
| 055 | KI-2811-0055 | JD0146 8392 7510 97 | Kairo, Ägypten |
| 056 | KI-2811-0056 | JD0146 8392 7510 98 | Miami, USA |
| 057 | KI-2811-0057 | JD0146 8392 7510 99 | Dubai, VAE |
| 058 | KI-2811-0058 | JD0146 8392 7511 00 | Singapur |
| 059 | KI-2811-0059 | JD0146 8392 7511 01 | Zürich |
| 060 | KI-2811-0060 | JD0146 8392 7511 02 | Göteborg |
| 061 | KI-2811-0061 | JD0146 8392 7511 03 | Miami, USA |
| 062 | KI-2811-0062 | JD0146 8392 7511 04 | Helsinki |
| 063 | KI-2811-0063 | JD0146 8392 7511 05 | Lissabon |
| 064 | KI-2811-0064 | JD0146 8392 7511 06 | Athen |
| 065 | KI-2811-0065 | JD0146 8392 7511 07 | Budapest |
| 066 | KI-2811-0066 | JD0146 8392 7511 08 | Miami, USA |
| 067 | KI-2811-0067 | JD0146 8392 7511 09 | Ljubljana |
| 068 | KI-2811-0068 | JD0146 8392 7511 10 | Zagreb |
| 069 | KI-2811-0069 | JD0146 8392 7511 11 | Luxemburg |
| 070 | KI-2811-0070 | JD0146 8392 7511 12 | Straßburg |
| 071 | KI-2811-0071 | JD0146 8392 7511 13 | Miami, USA |
| 072 | KI-2811-0072 | JD0146 8392 7511 14 | Freiburg |
| 073 | KI-2811-0073 | JD0146 8392 7511 15 | Nürnberg |
| 074 | KI-2811-0074 | JD0146 8392 7511 16 | Erfurt |
| 075 | KI-2811-0075 | JD0146 8392 7511 17 | Magdeburg |
| 076 | KI-2811-0076 | JD0146 8392 7511 18 | Miami, USA |
| 077 | KI-2811-0077 | JD0146 8392 7511 19 | Potsdam |
| 078 | KI-2811-0078 | JD0146 8392 7511 20 | Schwerin |
| 079 | KI-2811-0079 | JD0146 8392 7511 21 | Oldenburg |
| 080 | KI-2811-0080 | JD0146 8392 7511 22 | Bremerhaven |
| 081 | KI-2811-0081 | JD0146 8392 7511 23 | Miami, USA |
| 082 | KI-2811-0082 | JD0146 8392 7511 24 | Aarhus |
| 083 | KI-2811-0083 | JD0146 8392 7511 25 | Bergen |
| 084 | KI-2811-0084 | JD0146 8392 7511 26 | Edinburgh |
| 085 | KI-2811-0085 | JD0146 8392 7511 27 | Manchester |
| 086 | KI-2811-0086 | JD0146 8392 7511 28 | Miami, USA |
| 087 | KI-2811-0087 | JD0146 8392 7511 29 | Liverpool |
| 088 | KI-2811-0088 | JD0146 8392 7511 30 | Lyon |
| 089 | KI-2811-0089 | JD0146 8392 7511 31 | Bordeaux |
| 090 | KI-2811-0090 | JD0146 8392 7511 32 | Marseille |
| 091 | KI-2811-0091 | JD0146 8392 7511 33 | Miami, USA |
| 092 | KI-2811-0092 | JD0146 8392 7511 34 | Barcelona |
| 093 | KI-2811-0093 | JD0146 8392 7511 35 | Valencia |
| 094 | KI-2811-0094 | JD0146 8392 7511 36 | Florenz |
| 095 | KI-2811-0095 | JD0146 8392 7511 37 | Venedig |
| 096 | KI-2811-0096 | JD0146 8392 7511 38 | Miami, USA |
| 097 | KI-2811-0097 | JD0146 8392 7511 39 | Neapel |
| 098 | KI-2811-0098 | JD0146 8392 7511 40 | Krakau |
| 099 | KI-2811-0099 | JD0146 8392 7511 41 | Danzig |
| 100 | KI-2811-0100 | JD0146 8392 7511 43 | Tallinn |
| 101 | KI-2811-0101 | JD0146 8392 7511 44 | Riga |

---

*Verladevermerk:*  
Alle 101 Sendungen wurden für den Transport zum Flughafen Hamburg erfasst.

*Transportstatus:* Zur Abfahrt freigegeben  
*Abfahrt bestätigt:* 28.11., 05:30 Uhr  
*Fahrzeug:* DHL-KI-047`,
      },

      {
        id: 910,
        name: "NG 241 Air Cargo Manifest.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        visible: true,
        content: `# NORTHPOLE GLOBAL – AIR CARGO LOADING MANIFEST
## Flug NG 241 | Hamburg → Frankfurt → Miami

*Flugdatum:* 29.11.  
*Abflug:* Hamburg, 08:15 Uhr  
*Zwischenlandung:* Frankfurt, 10:40 Uhr  
*Weiterflug:* Frankfurt, 11:45 Uhr  
*Ankunft:* Miami, 16:20 Uhr  

---

## 1. DHL – INTERNATIONALE PAKETSENDUNGEN

| Nr. | Sendungsnummer | Herkunft | Zielort | Status |
|---:|---|---|---|---|
| 001 | JD0146 8392 7510 42 | Kiel | Weston, USA | Verladen |
| 002 | JD0146 8392 7510 44 | Kiel | Miami, USA | Verladen |
| 003 | JD0146 8392 7510 50 | Kiel | Miami, USA | Verladen |
| 004 | JD0146 8392 7510 56 | Kiel | Miami, USA | Verladen |
| 005 | JD0146 8392 7510 62 | Kiel | Miami, USA | Verladen |
| 006 | JD0146 8392 7510 68 | Kiel | Miami, USA | Verladen |
| 007 | JD0146 8392 7510 74 | Kiel | Miami, USA | Verladen |
| 008 | JD0146 8392 7510 80 | Kiel | Miami, USA | Verladen |
| 009 | JD0146 8392 7510 86 | Kiel | Miami, USA | Verladen |
| 010 | JD0146 8392 7510 92 | Kiel | Miami, USA | Verladen |
| 011 | JD0146 8392 7511 03 | Kiel | Miami, USA | Verladen |
| 012 | JD0146 8392 7511 09 | Kiel | Miami, USA | Verladen |

## 2. UPS – INTERNATIONALE PAKETSENDUNGEN

| Nr. | Sendungsnummer | Herkunft | Zielort | Status |
|---:|---|---|---|---|
| 013 | 1Z84X7W90318462101 | Hamburg | Miami, USA | Verladen |
| 014 | 1Z84X7W90318462102 | Bremen | Weston, USA | Verladen |
| 015 | 1Z84X7W90318462103 | Berlin | Orlando, USA | Verladen |
| 016 | 1Z84X7W90318462104 | Hannover | Miami, USA | Verladen |
| 017 | 1Z84X7W90318462105 | Kiel | Fort Lauderdale, USA | Verladen |

## 3. FEDEX – INTERNATIONALE PAKETSENDUNGEN

| Nr. | Sendungsnummer | Herkunft | Zielort | Status |
|---:|---|---|---|---|
| 018 | FX-2911-583104 | Frankfurt | Miami, USA | Verladen |
| 019 | FX-2911-583105 | Hamburg | Tampa, USA | Verladen |
| 020 | FX-2911-583106 | München | Miami, USA | Verladen |
| 021 | FX-2911-583107 | Köln | Weston, USA | Verladen |
| 022 | FX-2911-583108 | Lübeck | Miami, USA | Verladen |

## 4. PASSAGIERGEPÄCK

| Nr. | Gepäck-ID | Passagier | Gepäckstücke | Status |
|---:|---|---|---:|---|
| 023 | BAG-001 | Amelie Apfelduft | 1 | Verladen |
| 024 | BAG-002 | Anna Ausstecherle | 1 | Verladen |
| 025 | BAG-003 | Anton Advent | 2 | Verladen |
| 026 | BAG-004 | Bastian Bimmel | 1 | Verladen |
| 027 | BAG-005 | Benno Zimtstern | 1 | Verladen |
| 028 | BAG-006 | Bruno Bratapfel | 2 | Verladen |
| 029 | BAG-007 | Clara Christkind | 1 | Verladen |
| 030 | BAG-008 | Ella Eiskristall | 1 | Verladen |
| 031 | BAG-009 | Emil Engel | 1 | Verladen |
| 032 | BAG-010 | Emilia Engel | 2 | Verladen |
| 033 | BAG-011 | Erik Eiszapfen | 1 | Verladen |
| 034 | BAG-012 | Finn Flocke | 1 | Verladen |
| 035 | BAG-013 | Frieda Flockenwirbel | 1 | Verladen |
| 036 | BAG-014 | Fritz Flocke | 2 | Verladen |
| 037 | BAG-015 | Greta Glitzer | 1 | Verladen |
| 038 | BAG-016 | Greta Glöckchen | 1 | Verladen |
| 039 | BAG-017 | Holly Jolly | 2 | Verladen |
| 040 | BAG-018 | Hugo Holzspielzeug | 1 | Verladen |
| 041 | BAG-019 | Ida Ilex | 1 | Verladen |
| 042 | BAG-020 | Jakob Jingle | 1 | Verladen |
| 043 | BAG-021 | Karl Krippenbauer | 2 | Verladen |
| 044 | BAG-022 | Klara Kerzenschein | 1 | Verladen |
| 045 | BAG-023 | Klaus Kugelmann | 1 | Verladen |
| 046 | BAG-024 | Leni Lametta | 1 | Verladen |
| 047 | BAG-025 | Lotte Lebkuchen | 1 | Verladen |
| 048 | BAG-026 | Maja Mistelzweig | 2 | Verladen |
| 049 | BAG-027 | Niko Klaus | 1 | Verladen |
| 050 | BAG-028 | Ole Ofenplätzchen | 1 | Verladen |
| 051 | BAG-029 | Walter Winter | 1 | Verladen |
| 052 | BAG-030 | Willi Weihnachtsstern | 1 | Verladen |

## 5. SONSTIGE LUFTFRACHT

| Nr. | Fracht-ID | Versanddienstleister | Inhalt / Beschreibung | Zielort | Status |
|---:|---|---|---|---|---|
| 053 | NG-C-001 | Northpole Cargo | Weihnachtsdekoration | Miami | Verladen |
| 054 | NG-C-002 | Northpole Cargo | Spielwarenkarton | Miami | Verladen |
| 055 | NG-C-003 | Northpole Cargo | Textilien | Miami | Verladen |
| 056 | NG-C-004 | Northpole Cargo | Elektronikzubehör | Miami | Verladen |
| 057 | NG-C-005 | Northpole Cargo | Geschenkartikel | Weston | Verladen |
| 058 | NG-C-006 | Northpole Cargo | Süßwaren | Miami | Verladen |
| 059 | NG-C-007 | Northpole Cargo | Bücher | New York | Verladen |
| 060 | NG-C-008 | Northpole Cargo | Haushaltswaren | Miami | Verladen |
| 061 | NG-C-009 | Northpole Cargo | Spielzeug | Miami | Verladen |
| 062 | NG-C-010 | Northpole Cargo | Geschenkpapier | Fort Lauderdale | Verladen |

---

## 6. GESAMTÜBERSICHT

| Frachtart | Anzahl |
|---|---:|
| DHL-Sendungen | 12 |
| UPS-Sendungen | 5 |
| FedEx-Sendungen | 5 |
| Passagiergepäckstücke | 39 |
| Sonstige Luftfracht | 10 |
| *Gesamt* | *71* |

*Verladebestätigung:*  
Alle aufgeführten Sendungen und Gepäckstücke wurden vor dem Abflug in Hamburg als verladen registriert.

*Verantwortlicher Pilot:* Freddy Fliegerich  
*Flug:* NG 241  
*Datum:* 29.11.`,
      },

      {
        id: 911,
        name: "UPS Package Loading List.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        visible: true,
        content: `# UPS – Paketladeliste des Transportfahrzeugs

*Fahrzeug:* UPS-MIA-143  
*Kennzeichen:* FL-UPS 8456  
*Abfahrt:* 29.11. – 17:30 Uhr  
*Ankunft:* 29.11. – 18:20 Uhr  
*Zielgebiet:* Weston und Umgebung, Florida  
*Gesamtzahl der Pakete:* 94  
*Transportstatus:* Zugestellt

| Nr. | Interne Paketnummer | Zielort | Status |
|---:|---|---|---|
| 001 | UPS-MIA-001 | Miami, FL | Zugestellt |
| 002 | UPS-MIA-002 | Weston, FL | Zugestellt |
| 003 | UPS-MIA-003 | Fort Lauderdale, FL | Zugestellt |
| 004 | UPS-MIA-004 | Weston, FL | Zugestellt |
| 005 | UPS-MIA-005 | Pembroke Pines, FL | Zugestellt |
| 006 | UPS-MIA-006 | Miami, FL | Zugestellt |
| 007 | UPS-MIA-007 | Davie, FL | Zugestellt |
| 008 | UPS-MIA-008 | Weston, FL | Zugestellt |
| 009 | UPS-MIA-009 | Hollywood, FL | Zugestellt |
| 010 | UPS-MIA-010 | Miami, FL | Zugestellt |
| 011 | UPS-MIA-011 | Weston, FL | Zugestellt |
| 012 | UPS-MIA-012 | Coral Springs, FL | Zugestellt |
| 013 | UPS-MIA-013 | Fort Lauderdale, FL | Zugestellt |
| 014 | UPS-MIA-014 | Weston, FL | Zugestellt |
| 015 | UPS-MIA-015 | Miami, FL | Zugestellt |
| 016 | UPS-MIA-016 | Sunrise, FL | Zugestellt |
| 017 | UPS-MIA-017 | Weston, FL | Zugestellt |
| 018 | UPS-MIA-018 | Pembroke Pines, FL | Zugestellt |
| 019 | UPS-MIA-019 | Miami, FL | Zugestellt |
| 020 | UPS-MIA-020 | Weston, FL | Zugestellt |
| 021 | UPS-MIA-021 | Davie, FL | Zugestellt |
| 022 | UPS-MIA-022 | Fort Lauderdale, FL | Zugestellt |
| 023 | UPS-MIA-023 | Weston, FL | Zugestellt |
| 024 | UPS-MIA-024 | Miami, FL | Zugestellt |
| 025 | UPS-MIA-025 | Hollywood, FL | Zugestellt |
| 026 | UPS-MIA-026 | Weston, FL | Zugestellt |
| 027 | UPS-MIA-027 | Coral Springs, FL | Zugestellt |
| 028 | UPS-MIA-028 | Miami, FL | Zugestellt |
| 029 | UPS-MIA-029 | Weston, FL | Zugestellt |
| 030 | UPS-MIA-030 | Sunrise, FL | Zugestellt |
| 031 | UPS-MIA-031 | Pembroke Pines, FL | Zugestellt |
| 032 | UPS-MIA-032 | Weston, FL | Zugestellt |
| 033 | UPS-MIA-033 | Miami, FL | Zugestellt |
| 034 | UPS-MIA-034 | Fort Lauderdale, FL | Zugestellt |
| 035 | UPS-MIA-035 | Weston, FL | Zugestellt |
| 036 | UPS-MIA-036 | Davie, FL | Zugestellt |
| 037 | UPS-MIA-037 | Miami, FL | Zugestellt |
| 038 | UPS-MIA-038 | Weston, FL | Zugestellt |
| 039 | UPS-MIA-039 | Hollywood, FL | Zugestellt |
| 040 | UPS-MIA-040 | Coral Springs, FL | Zugestellt |
| 041 | UPS-MIA-041 | Weston, FL | Zugestellt |
| 042 | UPS-MIA-042 | Miami, FL | Zugestellt |
| 043 | UPS-MIA-043 | Pembroke Pines, FL | Zugestellt |
| 044 | UPS-MIA-044 | Weston, FL | Zugestellt |
| 045 | UPS-MIA-045 | Fort Lauderdale, FL | Zugestellt |
| 046 | UPS-MIA-046 | Miami, FL | Zugestellt |
| 047 | UPS-MIA-047 | Weston, FL | Zugestellt |
| 048 | UPS-MIA-048 | Sunrise, FL | Zugestellt |
| 049 | UPS-MIA-049 | Davie, FL | Zugestellt |
| 050 | UPS-MIA-050 | Weston, FL | Zugestellt |
| 051 | UPS-MIA-051 | Miami, FL | Zugestellt |
| 052 | UPS-MIA-052 | Hollywood, FL | Zugestellt |
| 053 | UPS-MIA-053 | Weston, FL | Zugestellt |
| 054 | UPS-MIA-054 | Coral Springs, FL | Zugestellt |
| 055 | UPS-MIA-055 | Miami, FL | Zugestellt |
| 056 | UPS-MIA-056 | Weston, FL | Zugestellt |
| 057 | UPS-MIA-057 | Fort Lauderdale, FL | Zugestellt |
| 058 | UPS-MIA-058 | Pembroke Pines, FL | Zugestellt |
| 059 | UPS-MIA-059 | Weston, FL | Zugestellt |
| 060 | UPS-MIA-060 | Miami, FL | Zugestellt |
| 061 | UPS-MIA-061 | Davie, FL | Zugestellt |
| 062 | UPS-MIA-062 | Weston, FL | Zugestellt |
| 063 | UPS-MIA-063 | Sunrise, FL | Zugestellt |
| 064 | UPS-MIA-064 | Miami, FL | Zugestellt |
| 065 | UPS-MIA-065 | Weston, FL | Zugestellt |
| 066 | UPS-MIA-066 | Hollywood, FL | Zugestellt |
| 067 | UPS-MIA-067 | Fort Lauderdale, FL | Zugestellt |
| 068 | UPS-MIA-068 | Weston, FL | Zugestellt |
| 069 | UPS-MIA-069 | Miami, FL | Zugestellt |
| 070 | UPS-MIA-070 | Coral Springs, FL | Zugestellt |
| 071 | UPS-MIA-071 | Weston, FL | Zugestellt |
| 072 | UPS-MIA-072 | Pembroke Pines, FL | Zugestellt |
| 073 | UPS-MIA-073 | Miami, FL | Zugestellt |
| 074 | UPS-MIA-074 | Davie, FL | Zugestellt |
| 075 | UPS-MIA-075 | Weston, FL | Zugestellt |
| 076 | UPS-MIA-076 | Fort Lauderdale, FL | Zugestellt |
| 077 | UPS-MIA-077 | Miami, FL | Zugestellt |
| 078 | UPS-MIA-078 | Weston, FL | Zugestellt |
| 079 | UPS-MIA-079 | Sunrise, FL | Zugestellt |
| 080 | UPS-MIA-080 | Hollywood, FL | Zugestellt |
| 081 | UPS-MIA-081 | Weston, FL | Zugestellt |
| 082 | UPS-MIA-082 | Miami, FL | Zugestellt |
| 083 | UPS-MIA-083 | Coral Springs, FL | Zugestellt |
| 084 | UPS-MIA-084 | Weston, FL | Zugestellt |
| 085 | UPS-MIA-085 | Pembroke Pines, FL | Zugestellt |
| 086 | UPS-MIA-086 | Miami, FL | Zugestellt |
| 087 | UPS-MIA-087 | Davie, FL | Zugestellt |
| 088 | UPS-MIA-088 | Weston, FL | Zugestellt |
| 089 | UPS-MIA-089 | Fort Lauderdale, FL | Zugestellt |
| 090 | UPS-MIA-090 | Miami, FL | Zugestellt |
| 091 | UPS-MIA-091 | Weston, FL | Zugestellt |
| 092 | UPS-MIA-092 | Hollywood, FL | Zugestellt |
| 093 | UPS-MIA-093 | Coral Springs, FL | Zugestellt |
| 094 | UPS-MIA-094 | Weston, FL | Zugestellt |

## Transportübersicht

- Pakete übernommen: 94
- Pakete zugestellt: 94
- Nicht zugestellte Pakete: 0
- Beschädigte Pakete: 0
- Abweichungen im Transportbericht: Keine

*Vermerk:* Die Liste enthält ausschließlich die von UPS für Transport Nr. 06 übernommenen Sendungen.`,
      },
    ],
  },

  {
    id: 5,
    name: "Games",
    icon: "/icons/Program Folder (16x16px & 32x32px).png",
    files: [
      {
        id: 501,
        name: "DOOM.exe",
        type: "exe",
        icon: "/icons/MS-DOS logo.png",
        clickable: false,
        visible: true,
      },
      {
        id: 502,
        name: "Minesweeper Cheats.txt",
        type: "txt",
        icon: "/icons/Notepad document.png",
        content: "Step 1: Don't click the mines.",
        clickable: true,
        visible: true,
      },
      {
        id: 503,
        name: "Cool Game.exe",
        type: "exe",
        icon: "/icons/Program.png",
        clickable: false,
        visible: true,
      },
    ],
  },

  {
    id: 6,
    name: "System Files",
    icon: "/icons/Controls Folder.png",
    files: [
      {
        id: 601,
        name: "Computer Brain.dll",
        type: "dll",
        icon: "/icons/Generic.png",
        clickable: false,
        visible: true,
      },
      {
        id: 602,
        name: "Internet.exe",
        type: "exe",
        icon: "/icons/Earth (16 colors).png",
        clickable: false,
        visible: true,
      },
      {
        id: 603,
        name: "Do Not Delete.txt",
        type: "txt",
        icon: "/icons/Notepad document.png",
        content: "Please don't delete me.",
        clickable: true,
        visible: true,
      },
    ],
  },

  {
    id: 7,
    name: "Dad's Documents",
    icon: "/icons/Documents Folder.png",
    files: [
      {
        id: 701,
        name: "Car Prices 1997.xls",
        type: "xls",
        icon: "/icons/Sheet with cubes.png",
        clickable: false,
        visible: true,
      },
      {
        id: 702,
        name: "How To Use Internet.txt",
        type: "txt",
        icon: "/icons/Notepad document.png",
        content: "1. Connect modem\n2. Open Internet\n3. Wait",
        clickable: true,
        visible: true,
      },
      {
        id: 703,
        name: "Cool Guitar Song.wav",
        type: "audio",
        icon: "/icons/Music sheet (purple).png",
        src: "/files/cool-guitar-song.wav",
        clickable: true,
        visible: true,
      },
    ],
  },

  {
    id: 8,
    name: "New Folder (12)",
    icon: "/icons/New folder.png",
    files: [
      {
        id: 801,
        name: "New Text Document.txt",
        type: "txt",
        icon: "/icons/Notepad document.png",
        content: "asdfasdfasdf",
        clickable: true,
        visible: true,
      },
      {
        id: 802,
        name: "Untitled.bmp",
        type: "img",
        icon: "/icons/Painting.png",
        clickable: false,
        visible: true,
      },
      {
        id: 803,
        name: "Final Version.doc",
        type: "doc",
        icon: "/icons/WordPad document.png",
        clickable: false,
        visible: true,
      },
    ],
  },
];

export default function FolderProgram() {
  const [breadcrumbs, setBreadcrumbs] = useState([]);
  const [folder, setFolder] = useState(null);
  const [file, setFile] = useState(null);
  console.log(breadcrumbs);
  return (
    <>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex gap-2 items-center mb-6 text-base">
          <button
            onClick={() => {
              setFile(null);
              setFolder(null);
            }}
            className="flex gap-2"
          >
            Folders
            <p className="text-sm">{">"}</p>
          </button>

          {folder ? (
            <button
              onClick={() => {
                setFile(null);
              }}
              className="flex gap-2"
            >
              {folder?.name}
              <p className="text-sm">{">"}</p>
            </button>
          ) : null}
          {file?.name ? (
            <button className="flex gap-2">
              {file?.name}
              <p className="text-sm">{">"}</p>
            </button>
          ) : null}
        </div>
        {/* Folder view */}
        {folder ? null : (
          <div className="grid grid-cols-3 gap-6 place-items-center">
            {folders.map((folder) => (
              <DesktopIcon
                key={folder.id}
                icon={folder.icon}
                label={folder.name}
                light={false}
                onClick={() => {
                  setFolder(folder);
                  setBreadcrumbs((prev) => [...prev, folder.name]);
                }}
              />
            ))}
          </div>
        )}
        {/* File view */}
        {folder && !file && (
          <div className="grid grid-cols-3 gap-6 place-items-center">
            {folder.files.map((file) =>
              file.visible ? (
                <DesktopIcon
                  key={file.id}
                  label={file.name}
                  icon={file.icon}
                  light={false}
                  onClick={() => {
                    if (!file.clickable) return;
                    setFile(file);
                    setBreadcrumbs((prev) => [...prev, file.name]);
                  }}
                />
              ) : null,
            )}
          </div>
        )}
        {/* in File view */}
        {file ? (
          <div className="flex flex-col">
            <span className="text-3xl font-semibold leading-none -mt-5 mb-2">
              {file.name}
            </span>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                table: ({ children }) => (
                  <div className="p-[2px] mb-6 material-in">
                    <table className="w-full text-left">{children}</table>
                  </div>
                ),

                thead: ({ children }) => (
                  <thead className="border-2">{children}</thead>
                ),

                th: ({ children }) => (
                  <th
                    className="
          px-2 py-1
          font-semibold
         
        "
                  >
                    {children}
                  </th>
                ),

                td: ({ children }) => (
                  <td
                    className="
          px-2 py-1
          bg-white border-2
        "
                  >
                    {children}
                  </td>
                ),
              }}
            >
              {file.content}
            </ReactMarkdown>
          </div>
        ) : null}
      </div>
    </>
  );
}
