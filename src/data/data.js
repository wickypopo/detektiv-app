export const path = {
  1: {
    title: "Auftrag von Hannah",
    task: "Auftraggeberin Hannah meldet sich mit Passwort und Appzugriff.",
    question: "Wer hat dich mit der Untersuchung beauftragt?",
    answer: "Hannah Metz",
    unlockDate: "2026-12-01",

    unlocks: {
      programs: ["email", "sherlock95"],
      folders: [],
      files: [],
      websites: [],
      emails: ["hannah-case-start"],
    },
  },

  2: {
    title: "Sendungsverfolgung",
    task: "Finde heraus, welcher Transporter, welcher Flug und welcher weitere Transporter verwendet wurden.",
    question: "Welcher Flug transportierte die gesuchte Sendung?",
    answer: "NG 241",
    unlockDate: "2026-12-02",

    unlocks: {
      programs: [],
      folders: ["shipment-tracking"],
      files: [
        "dhl-transport-report",
        "international-christmas-flights",
        "ups-transport-overview",
      ],
      websites: [],
      emails: [],
    },
  },

  3: {
    title: "Ladungslisten",
    task: "Vergleiche die Ladungslisten. Das Paket muss während des Fluges abhandengekommen sein.",
    question:
      "Auf welchem Transportabschnitt muss das Paket verschwunden sein?",
    answer: "NG 241",
    unlockDate: "2026-12-03",

    unlocks: {
      programs: [],
      folders: ["loading-lists"],
      files: [
        "dhl-loading-list",
        "ng241-air-cargo-manifest",
        "ups-package-loading-list",
      ],
      websites: [],
      emails: [],
    },
  },

  4: {
    title: "Northpole Podcast",
    task: "Höre den Podcast über die internationale Paketverteilung.",
    question:
      "Welches Unternehmen organisiert die internationalen Weihnachtstransporte?",
    answer: "Northpole Global",
    unlockDate: "2026-12-04",

    unlocks: {
      programs: ["audio-player"],
      folders: [],
      files: ["northpole-podcast"],
      websites: [],
      emails: ["northpole-podcast-info"],
    },
  },

  5: {
    title: "Fluginformationen",
    task: "Untersuche Passagierliste, Pilot und Flugbericht.",
    question: "Wer war Pilot des Fluges NG 241?",
    answer: "Freddy Fliegerich",
    unlockDate: "2026-12-05",

    unlocks: {
      programs: [],
      folders: [],
      files: ["flight-report-ng241"],
      websites: [],
      emails: [],
    },
  },

  6: {
    title: "Interview am Flughafen",
    task: "Prüfe Freddys Aussage über die Betankung.",
    question: "Wo musste der Flug außerplanmäßig betankt werden?",
    answer: "Frankfurt",
    unlockDate: "2026-12-06",

    unlocks: {
      programs: [],
      folders: [],
      files: ["freddy-airport-interview"],
      websites: [],
      emails: ["airport-interview"],
    },
  },

  7: {
    title: "Backupcheck Freddy",
    task: "Durchsuche Freddys Unterlagen und alte Berichte.",
    question: "Was hat Freddy bereits früher gestohlen?",
    answer: "Pakete",
    unlockDate: "2026-12-07",

    unlocks: {
      programs: [],
      folders: ["freddy-backup"],
      files: [
        "freddy-personnel-file",
        "freddy-duty-roster",
        "freddy-report",
        "missing-packages-article",
      ],
      websites: [],
      emails: [],
    },
  },

  8: {
    title: "Kontoauszüge",
    task: "Vergleiche Freddys und Nikolaus' Kontobewegungen.",
    question:
      "Welche auffälligen Zahlungen tauchen nach den Paketdiebstählen auf?",
    answer: "Spenden",
    unlockDate: "2026-12-08",

    unlocks: {
      programs: ["bank"],
      folders: [],
      files: ["freddy-bank", "nikolaus-bank"],
      websites: [],
      emails: [],
    },
  },

  9: {
    title: "Northpole Global",
    task: "Untersuche die Website und die Kommentare zur Pressemitteilung.",
    question: "Wie heißt die Gründerin von Northpole Global?",
    answer: "Frida Frost",
    unlockDate: "2026-12-09",

    unlocks: {
      programs: ["internet"],
      folders: [],
      files: [],
      websites: ["northpole-global"],
      emails: [],
    },
  },

  10: {
    title: "Passagierlisten vergleichen",
    task: "Vergleiche die unterschiedlichen Passagierlisten und finde Manipulationen.",
    question:
      "Welche zwei Personen werden durch den Vergleich besonders verdächtig?",
    answer: "Walter Winter und Niko Klaus",
    unlockDate: "2026-12-10",

    unlocks: {
      programs: [],
      folders: ["passenger-records"],
      files: ["original-passenger-list", "modified-passenger-list"],
      websites: [],
      emails: [],
    },
  },

  11: {
    title: "Freddys Aussage",
    task: "Freddy gesteht seine eigenen Diebstähle und berichtet von einem Geräusch in der Paketkammer.",
    question: "Wo hörte Freddy das verdächtige Geräusch?",
    answer: "Paketkammer",
    unlockDate: "2026-12-11",

    unlocks: {
      programs: [],
      folders: [],
      files: ["freddy-statement"],
      websites: [],
      emails: ["freddy-statement-mail"],
    },
  },

  12: {
    title: "Walter Winter",
    task: "Untersuche Walters Lebenslauf, Chats, Vertrag, Flugunterlagen und Tickets.",
    question:
      "Welche Person gerät durch die Unterlagen besonders in den Fokus?",
    answer: "Walter Winter",
    unlockDate: "2026-12-12",

    unlocks: {
      programs: [],
      folders: ["walter-winter"],
      files: [
        "walter-cv",
        "frida-walter-chat",
        "walter-contract",
        "walter-flight-info",
        "walter-tickets",
      ],
      websites: [],
      emails: [],
    },
  },

  13: {
    title: "Überwachungskamera",
    task: "Prüfe das Material mit Walter Winter und dem Weihnachtsmann.",
    question: "Wer ist neben Walter Winter auf der Aufnahme zu sehen?",
    answer: "Niko Klaus",
    unlockDate: "2026-12-13",

    unlocks: {
      programs: ["camera"],
      folders: ["security"],
      files: ["security-camera-recording", "nikolaus-statement"],
      websites: [],
      emails: ["security-followup"],
    },
  },

  14: {
    title: "Sicherheitsprotokoll",
    task: "Untersuche Peter Presents Vorfall an der Sicherheitskontrolle.",
    question:
      "Wer verließ den Sicherheitsbereich mit einem Paket, ohne zuvor mit einem hineinzugehen?",
    answer: "Peter Present",
    unlockDate: "2026-12-14",

    unlocks: {
      programs: [],
      folders: [],
      files: ["security-log-peter-present"],
      websites: [],
      emails: ["nikolaus-company-response"],
    },
  },

  15: {
    title: "Parcels First",
    task: "Untersuche Peter Presents privaten Blog.",
    question: "Wer betreibt den Blog Parcels First?",
    answer: "Peter Present",
    unlockDate: "2026-12-15",

    unlocks: {
      programs: ["internet"],
      folders: [],
      files: [],
      websites: ["parcelsfirst"],
      emails: [],
    },
  },

  16: {
    title: "Spionhandy",
    task: "Finde Walters Passwort auf dem Notizzettel.",
    question: "Welches Passwort steht auf Walters Notizzettel?",
    answer: "TODO",
    unlockDate: "2026-12-16",

    unlocks: {
      programs: [],
      folders: [],
      files: ["walter-password-note"],
      websites: [],
      emails: [],
    },
  },

  17: {
    title: "Walters Chats",
    task: "Öffne Walters Chatverlauf und finde seinen Plan mit Peter Present.",
    question: "Mit wem plante Walter die Aktion?",
    answer: "Peter Present",
    unlockDate: "2026-12-17",

    unlocks: {
      programs: ["chat"],
      folders: [],
      files: ["walter-peter-chat"],
      websites: [],
      emails: [],
    },
  },

  18: {
    title: "Verschlüsselte Botschaft",
    task: "Entschlüssele die Nachricht.",
    question: "Wie lautet die entschlüsselte Nachricht?",
    answer: "Du weißt was du in der Schule getan hast",
    unlockDate: "2026-12-18",

    unlocks: {
      programs: ["decryptor"],
      folders: [],
      files: ["encrypted-message"],
      websites: [],
      emails: [],
    },
  },

  19: {
    title: "Schulakte",
    task: "Fordere die Schulakte über schulakte.de an.",
    question:
      "Welche Verbindung aus Walters Vergangenheit wird durch die Schulakte sichtbar?",
    answer: "TODO",
    unlockDate: "2026-12-19",

    unlocks: {
      programs: ["internet"],
      folders: [],
      files: [],
      websites: ["schulakte"],
      emails: [],
    },
  },

  20: {
    title: "Befragung",
    task: "Beantworte die Multiple-Choice-Fragen.",
    question: "Wer steckt nach aktuellem Ermittlungsstand hinter dem Plan?",
    answer: "Walter Winter",
    unlockDate: "2026-12-20",

    unlocks: {
      programs: ["quiz"],
      folders: [],
      files: [],
      websites: [],
      emails: [],
    },
  },

  21: {
    title: "Walters Geständnis",
    task: "Walter erklärt den Plan und berichtet von der Erpressung.",
    question: "Warum hat Walter bei dem Plan mitgemacht?",
    answer: "Er wurde erpresst",
    unlockDate: "2026-12-21",

    unlocks: {
      programs: [],
      folders: [],
      files: ["walter-confession"],
      websites: [],
      emails: ["walter-confession-mail"],
    },
  },

  22: {
    title: "Komplizen",
    task: "Finde heraus, welche Personen Walter unterstützt haben.",
    question: "Wer half Walter bei dem Plan?",
    answer: "Freddy Fliegerich und Niko Klaus",
    unlockDate: "2026-12-22",

    unlocks: {
      programs: [],
      folders: ["nikolaus"],
      files: ["accomplices-statement"],
      websites: [],
      emails: ["hannah-accomplices-question"],
    },
  },

  23: {
    title: "Adresse",
    task: "Ermittle und gib die richtige Adresse ein.",
    question: "Wie lautet die gesuchte Adresse?",
    answer: "TODO",
    unlockDate: "2026-12-23",

    unlocks: {
      programs: ["address-search"],
      folders: [],
      files: [],
      websites: [],
      emails: [],
    },
  },

  24: {
    title: "Auflösung",
    task: "Der Fall ist gelöst.",
    question: "Wer war für den ursprünglichen Plan verantwortlich?",
    answer: "Walter Winter",
    unlockDate: "2026-12-24",

    unlocks: {
      programs: [],
      folders: ["case-resolution"],
      files: ["final-message"],
      websites: [],
      emails: ["final-thank-you"],
    },
  },
};

export const folders = [
  {
    id: 1,
    key: "shipment-tracking",
    name: "Shipment Tracking",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 905,
        key: "dhl-transport-report",
        name: "DHL Transport Report.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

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
        key: "ups-transport-overview",
        name: "UPS Transport Overview.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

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
| 15 | UPS-MIA-185 | FL-UPS 4926 | 30.11. – 14:10 | 30.11. – 15:00 | Zugestellt |`,
      },

      {
        id: 907,
        key: "international-christmas-flights",
        name: "International Christmas Flights.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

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
        key: "dhl-order-confirmation",
        name: "DHL Order Confirmation.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

        content: `# DHL – AUFTRAGSBESTÄTIGUNG
## Internationaler Paketversand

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
| Weiterleitung | Internationales Logistikzentrum |`,
      },
    ],
  },

  {
    id: 2,
    key: "loading-lists",
    name: "Ladungslisten",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 909,
        key: "dhl-loading-list",
        name: "DHL Loading List.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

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

...

| 051 | KI-2811-0051 | JD0146 8392 7510 42 | Weston, USA |

...

| 101 | KI-2811-0101 | JD0146 8392 7511 44 | Riga |

*Transportstatus:* Zur Abfahrt freigegeben  
*Abfahrt bestätigt:* 28.11., 05:30 Uhr  
*Fahrzeug:* DHL-KI-047`,
      },

      {
        id: 910,
        key: "ng241-air-cargo-manifest",
        name: "NG 241 Air Cargo Manifest.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

        content: `# NORTHPOLE GLOBAL – AIR CARGO LOADING MANIFEST
## Flug NG 241 | Hamburg → Frankfurt → Miami

*Flugdatum:* 29.11.  
*Abflug:* Hamburg, 08:15 Uhr  
*Zwischenlandung:* Frankfurt, 10:40 Uhr  
*Weiterflug:* Frankfurt, 11:45 Uhr  
*Ankunft:* Miami, 16:20 Uhr  

## 1. DHL – INTERNATIONALE PAKETSENDUNGEN

| Nr. | Sendungsnummer | Herkunft | Zielort | Status |
|---:|---|---|---|---|
| 001 | JD0146 8392 7510 42 | Kiel | Weston, USA | Verladen |
| 002 | JD0146 8392 7510 44 | Kiel | Miami, USA | Verladen |
| 003 | JD0146 8392 7510 50 | Kiel | Miami, USA | Verladen |

## 2. UPS – INTERNATIONALE PAKETSENDUNGEN

| Nr. | Sendungsnummer | Herkunft | Zielort | Status |
|---:|---|---|---|---|
| 013 | 1Z84X7W90318462101 | Hamburg | Miami, USA | Verladen |
| 014 | 1Z84X7W90318462102 | Bremen | Weston, USA | Verladen |

## 3. FEDEX – INTERNATIONALE PAKETSENDUNGEN

| Nr. | Sendungsnummer | Herkunft | Zielort | Status |
|---:|---|---|---|---|
| 018 | FX-2911-583104 | Frankfurt | Miami, USA | Verladen |
| 019 | FX-2911-583105 | Hamburg | Tampa, USA | Verladen |

*Verantwortlicher Pilot:* Freddy Fliegerich  
*Flug:* NG 241  
*Datum:* 29.11.`,
      },

      {
        id: 911,
        key: "ups-package-loading-list",
        name: "UPS Package Loading List.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

        content: `# UPS – Paketladeliste des Transportfahrzeugs

*Fahrzeug:* UPS-MIA-143  
*Kennzeichen:* FL-UPS 8456  
*Abfahrt:* 29.11. – 17:30 Uhr  
*Ankunft:* 29.11. – 18:20 Uhr  
*Zielgebiet:* Weston und Umgebung, Florida  
*Gesamtzahl der Pakete:* 94  
*Transportstatus:* Zugestellt

## Transportübersicht

- Pakete übernommen: 94
- Pakete zugestellt: 94
- Nicht zugestellte Pakete: 0
- Beschädigte Pakete: 0
- Abweichungen im Transportbericht: Keine`,
      },

      {
        id: 904,
        key: "flight-report-ng241",
        name: "Flight Report NPG 2911.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

        content: `# NORTHPOLE GLOBAL
## OFFIZIELLER FLUGBERICHT

*Dokumentennummer:* NPG-FR-2911-087  
*Flugnummer:* NPG 2911  
*Datum:* 29. November  
*Abflughafen:* Hamburg (HAM)  
*Zwischenlandung:* Frankfurt am Main (FRA)  
*Zielflughafen:* Miami International Airport (MIA)

### Flugbesatzung

| Funktion | Name |
|---|---|
| Pilot | Freddy Fliegerich |

### Flugverlauf

| Ereignis | Uhrzeit |
|---|---|
| Abflug Hamburg | 08:15 Uhr |
| Zwischenlandung Frankfurt | 10:40 Uhr |
| Abschluss Betankung | 11:35 Uhr |
| Weiterflug nach Miami | 11:45 Uhr |
| Ankunft Miami | 16:20 Uhr |`,
      },
    ],
  },

  {
    id: 3,
    key: "freddy-backup",
    name: "Freddy Backup",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 301,
        key: "freddy-personnel-file",
        name: "Personalakte Freddy.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 302,
        key: "freddy-duty-roster",
        name: "Dienstplan Freddy.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 303,
        key: "freddy-report",
        name: "Reportage Freddy.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 304,
        key: "missing-packages-article",
        name: "Verschwundene Pakete aus Flugzeugen.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 305,
        key: "freddy-airport-interview",
        name: "Interview Flughafen – Freddy.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 306,
        key: "freddy-statement",
        name: "Aussage Freddy.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
    ],
  },

  {
    id: 4,
    key: "finances",
    name: "Finanzen",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 401,
        key: "freddy-bank",
        name: "Kontoauszug Freddy.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 402,
        key: "nikolaus-bank",
        name: "Kontoauszug Nikolaus.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
    ],
  },

  {
    id: 5,
    key: "passenger-records",
    name: "Passenger Records",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 501,
        key: "original-passenger-list",
        name: "Original Passenger List.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 502,
        key: "modified-passenger-list",
        name: "Modified Passenger List.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
    ],
  },

  {
    id: 6,
    key: "walter-winter",
    name: "Walter Winter",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 601,
        key: "walter-cv",
        name: "Lebenslauf Walter Winter.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 602,
        key: "frida-walter-chat",
        name: "Chat – Frida & Walter.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 603,
        key: "walter-contract",
        name: "Arbeitsvertrag Walter Winter.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 604,
        key: "walter-flight-info",
        name: "Fluginformationen Walter.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 605,
        key: "walter-tickets",
        name: "Tickets Walter Winter.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 606,
        key: "walter-password-note",
        name: "Notizzettel Passwort.txt",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 607,
        key: "walter-peter-chat",
        name: "Chat – Walter & Peter.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 608,
        key: "encrypted-message",
        name: "Verschlüsselte Nachricht.txt",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 609,
        key: "walter-confession",
        name: "Geständnis Walter Winter.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
    ],
  },

  {
    id: 7,
    key: "security",
    name: "Security",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 701,
        key: "security-camera-recording",
        name: "Security Camera Recording.bmp",
        type: "img",
        icon: "/icons/Painting.png",
        clickable: false,
      },
      {
        id: 702,
        key: "security-log-peter-present",
        name: "Security Log – Peter Present.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
    ],
  },

  {
    id: 8,
    key: "nikolaus",
    name: "Nikolaus",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 801,
        key: "nikolaus-statement",
        name: "Aussage Nikolaus.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
      {
        id: 802,
        key: "accomplices-statement",
        name: "Aussage Komplizen.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
    ],
  },

  {
    id: 9,
    key: "case-resolution",
    name: "Case Resolution",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 901,
        key: "final-message",
        name: "Final Message.md",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: false,
      },
    ],
  },
];

export const websites = [
  {
    id: 1,
    domain: "www.northpole-global.com",
    title: "Northpole Global",
    html: `
      <div style="
        min-height: 100%;
        background: #c0c0c0;
        color: #000;
        box-sizing: border-box;
      ">
        <div style="
          background: #000080;
          color: #fff;
          padding: 10px;
          border-top: 2px solid #ffffff;
          border-left: 2px solid #ffffff;
          border-right: 2px solid #404040;
          border-bottom: 2px solid #404040;
          margin-bottom: 6px;
        ">
          <div style="
            display: flex;
            align-items: center;
            gap: 10px;
          ">
            <img
              src="/icons/Connections on Earth.png"
              alt="Northpole Global Logo"
              style="
                width: 52px;
                height: 52px;
                object-fit: contain;
                image-rendering: pixelated;
                flex-shrink: 0;
              "
            />

            <div>
              <div style="
                font-size: 27px;
                font-weight: bold;
                line-height: 1.1;
                margin-bottom: 4px;
              ">
                Northpole Global
              </div>

              <div style="
                font-size: 19px;
                line-height: 1.2;
                font-weight: bold;
              ">
                Connecting Christmas. Connecting Families.
              </div>
            </div>
          </div>
        </div>

        <div style="
          background: #c0c0c0;
          padding: 7px 9px;
          margin-bottom: 8px;
          border-top: 2px solid #ffffff;
          border-left: 2px solid #ffffff;
          border-right: 2px solid #404040;
          border-bottom: 2px solid #404040;
          font-size: 18px;
          line-height: 1.4;
        ">
          <div style="
            display: flex;
            flex-wrap: wrap;
            gap: 6px 18px;
          ">
            <span>Home</span>
            <span>Unternehmen</span>
            <span>Transportnetz</span>
            <span>Presse</span>
            <span>Kontakt</span>
          </div>
        </div>

        <div style="
          background: #ffffff;
          padding: 16px;
          border-top: 2px solid #808080;
          border-left: 2px solid #808080;
          border-right: 2px solid #ffffff;
          border-bottom: 2px solid #ffffff;
        ">
          <div style="
            text-align: center;
            margin-bottom: 18px;
            padding-bottom: 14px;
            border-bottom: 1px solid #808080;
          ">
            <img
              src="/icons/Connections on Earth.png"
              alt="Northpole Global"
              style="
                width: 76px;
                height: 76px;
                object-fit: contain;
                margin-bottom: 8px;
                image-rendering: pixelated;
              "
            />

            <h1 style="
              margin: 0 0 6px 0;
              font-size: 32px;
              line-height: 1.1;
              color: #000080;
            ">
              NORTHPOLE GLOBAL
            </h1>

            <div style="
              font-size: 18px;
              font-weight: bold;
              line-height: 1.3;
            ">
              Connecting Christmas. Connecting Families.
            </div>
          </div>

          <div style="
            background: #ffffcc;
            border: 1px solid #808080;
            padding: 10px;
            margin-bottom: 18px;
            font-size: 19px;
            line-height: 1.4;
          ">
            <strong>NEWS:</strong>
            Northpole Global nimmt offiziell den internationalen Betrieb auf.
          </div>

          <div style="
            font-size: 19px;
            line-height: 1.55;
          ">
            <div style="
              font-size: 20px;
              color: #000080;
              margin-bottom: 4px;
            ">
              PRESSEMITTEILUNG
            </div>

            <div style="
              font-size: 23px;
              margin-bottom: 4px;
            ">
              Northpole Global ist gestartet!
            </div>

            <div style="
              font-size: 19px;
              color: #606060;
              margin-bottom: 18px;
            ">
              Hamburg, 1. November
            </div>

            <p>
              Es ist so weit: <strong>Northpole Global</strong> nimmt offiziell
              den Betrieb auf! Das Unternehmen möchte mit einem internationalen
              Post- und Transportnetzwerk dafür sorgen, dass Weihnachtsgeschenke
              Familien auf der ganzen Welt rechtzeitig erreichen.
            </p>

            <p>
              Gründerin <strong>Frida Frost</strong> erklärt:
            </p>

            <div style="
              background: #e8e8e8;
              border-left: 4px solid #000080;
              padding: 12px;
              margin: 16px 0;
              font-style: italic;
              font-size: 19px;
            ">
              „Weihnachten kennt keine Grenzen! Wir möchten Familien verbinden
              und dafür sorgen, dass jedes Kind – unabhängig davon, wo es lebt –
              die Freude an Weihnachten erleben kann. Heute machen wir den ersten
              Schritt zu einem weltweiten Weihnachtsnetzwerk.“
            </div>

            <p>
              In den kommenden Wochen starten die ersten internationalen
              Transportverbindungen.
            </p>
          </div>

          <div style="
            margin-top: 22px;
            padding-top: 12px;
            border-top: 1px solid #808080;
            text-align: center;
            font-size: 18px;
            font-weight: bold;
            color: #000080;
          ">
            Northpole Global – Connecting Christmas. Connecting Families.
          </div>
        </div>

        <div style="
          margin-top: 6px;
          background: #c0c0c0;
          padding: 6px 8px;
          font-size: 14px;
          border-top: 2px solid #808080;
          border-left: 2px solid #808080;
          border-right: 2px solid #ffffff;
          border-bottom: 2px solid #ffffff;
          text-align: center;
        ">
          © Northpole Global 1997 | International Christmas Logistics Network
        </div>
      </div>
    `,
  },
  {
    id: 2,
    domain: "www.parcelsfirst.com",
    title: "Parcels First",
    html: `
    <div style="
      min-height: 100%;
      background: #c0c0c0;
      color: #000;
      box-sizing: border-box;
    ">
      <div style="
        background: #800000;
        color: #fff;
        padding: 10px;
        border-top: 2px solid #ffffff;
        border-left: 2px solid #ffffff;
        border-right: 2px solid #404040;
        border-bottom: 2px solid #404040;
        margin-bottom: 6px;
      ">
        <div style="
          display: flex;
          align-items: center;
          gap: 10px;
        ">
          <img
            src="/icons/Connections on Earth.png"
            alt="Parcels First"
            style="
              width: 48px;
              height: 48px;
              object-fit: contain;
              image-rendering: pixelated;
              flex-shrink: 0;
            "
          />

          <div>
            <div style="
              font-size: 27px;
              font-weight: bold;
              line-height: 1.1;
              margin-bottom: 3px;
            ">
              PARCELS FIRST
            </div>

            <div style="
              font-size: 18px;
              font-weight: bold;
              line-height: 1.2;
            ">
              Peter Present's Private Blog
            </div>
          </div>
        </div>
      </div>

      <div style="
        background: #c0c0c0;
        padding: 7px 9px;
        margin-bottom: 8px;
        border-top: 2px solid #ffffff;
        border-left: 2px solid #ffffff;
        border-right: 2px solid #404040;
        border-bottom: 2px solid #404040;
        font-size: 18px;
        line-height: 1.4;
      ">
        <div style="
          display: flex;
          flex-wrap: wrap;
          gap: 6px 18px;
        ">
          <span>Home</span>
          <span>Blog</span>
          <span>Archive</span>
          <span>About Peter</span>
          <span>Contact</span>
        </div>
      </div>

      <div style="
        background: #ffffff;
        padding: 16px;
        border-top: 2px solid #808080;
        border-left: 2px solid #808080;
        border-right: 2px solid #ffffff;
        border-bottom: 2px solid #ffffff;
      ">
        <div style="
          text-align: center;
          border-bottom: 1px solid #808080;
          padding-bottom: 14px;
          margin-bottom: 18px;
        ">
          <div style="
            font-size: 30px;
            font-weight: bold;
            color: #800000;
            line-height: 1.1;
          ">
            MAKE CHRISTMAS GREAT AGAIN!
          </div>

          <div style="
            font-size: 17px;
            margin-top: 6px;
            color: #606060;
          ">
            Eintrag auf dem privaten Blog von Peter Present
          </div>
        </div>

        <div style="
          background: #ffffcc;
          border: 1px solid #808080;
          padding: 8px 10px;
          margin-bottom: 18px;
          font-size: 17px;
        ">
          <strong>Veröffentlicht am:</strong>
          30. November, 22:47 Uhr
        </div>

        <div style="
          font-size: 19px;
          line-height: 1.55;
        ">
          <p>
            Ich habe lange genug zugesehen. Während diese sogenannten Experten
            und Weihnachtsmanager von Northpole Global unser Weihnachtsfest
            Stück für Stück verändern, verschwinden Geschenke, werden Traditionen
            mit Füßen getreten und niemand übernimmt die Verantwortung.
          </p>

          <p>
            <strong>Frida Frost</strong> und ihre internationalen Helfer glauben
            offenbar, sie könnten mit ihren großen Plänen einfach alles bestimmen.
            Damit ist jetzt Schluss!
          </p>

          <p>
            Ich werde mir diese Missstände persönlich ansehen und dafür sorgen,
            dass endlich jemand aufräumt. Ich werde herausfinden, wer hinter diesem
            Chaos steckt – und ich werde nicht tatenlos zusehen, wie unser
            Weihnachtsfest zerstört wird.
          </p>

          <div style="
            background: #eeeeee;
            border-left: 4px solid #800000;
            padding: 12px;
            margin: 16px 0;
            font-style: italic;
            font-weight: bold;
          ">
            Wer glaubt, sich mir in den Weg stellen zu können, sollte sich das gut
            überlegen.
          </div>

          <p>
            Manche Dinge lassen sich nicht mit freundlichen Worten regeln. Und
            manchmal muss man eben selbst dafür sorgen, dass wieder Ordnung
            herrscht.
          </p>

          <p style="
            font-weight: bold;
            color: #800000;
          ">
            Es wird Konsequenzen geben. Darauf könnt ihr euch verlassen.
          </p>

          <div style="
            margin-top: 22px;
            padding: 12px;
            background: #800000;
            color: white;
            border-top: 2px solid #ffffff;
            border-left: 2px solid #ffffff;
            border-right: 2px solid #404040;
            border-bottom: 2px solid #404040;
            text-align: center;
            font-size: 21px;
            font-weight: bold;
          ">
            AMERICA FIRST. CHRISTMAS FIRST.
          </div>

          <div style="
            margin-top: 18px;
            text-align: right;
            font-size: 19px;
            font-weight: bold;
          ">
            Peter Present
          </div>
        </div>
      </div>

      <div style="
        margin-top: 6px;
        background: #c0c0c0;
        padding: 6px 8px;
        font-size: 14px;
        border-top: 2px solid #808080;
        border-left: 2px solid #808080;
        border-right: 2px solid #ffffff;
        border-bottom: 2px solid #ffffff;
        text-align: center;
      ">
        Parcels First © 1997 · Personal homepage of Peter Present
      </div>
    </div>
  `,
  },
  {
    id: 3,
    domain: "www.schulakte.de",
    title: "Schulakte.de",
    html: `
    <div style="
      min-height: 100%;
      background: #c0c0c0;
      color: #000;
      box-sizing: border-box;
    ">
      <div style="
        background: #000080;
        color: #ffffff;
        padding: 10px;
        border-top: 2px solid #ffffff;
        border-left: 2px solid #ffffff;
        border-right: 2px solid #404040;
        border-bottom: 2px solid #404040;
        margin-bottom: 6px;
      ">
        <div style="
          display: flex;
          align-items: center;
          gap: 10px;
        ">
          <img
            src="/icons/Documents Folder.png"
            alt="Schulakte.de"
            style="
              width: 48px;
              height: 48px;
              object-fit: contain;
              image-rendering: pixelated;
              flex-shrink: 0;
            "
          />

          <div>
            <div style="
              font-size: 27px;
              font-weight: bold;
              line-height: 1.1;
              margin-bottom: 3px;
            ">
              SCHULAKTE.DE
            </div>

            <div style="
              font-size: 18px;
              font-weight: bold;
              line-height: 1.2;
            ">
              Zentralarchiv für Schülerunterlagen
            </div>
          </div>
        </div>
      </div>

      <div style="
        background: #c0c0c0;
        padding: 7px 9px;
        margin-bottom: 8px;
        border-top: 2px solid #ffffff;
        border-left: 2px solid #ffffff;
        border-right: 2px solid #404040;
        border-bottom: 2px solid #404040;
        font-size: 18px;
        line-height: 1.4;
      ">
        <div style="
          display: flex;
          flex-wrap: wrap;
          gap: 6px 18px;
        ">
          <span>Startseite</span>
          <span>Archiv</span>
          <span>Schülerakte</span>
          <span>Hilfe</span>
          <span>Kontakt</span>
        </div>
      </div>

      <div style="
        background: #ffffff;
        padding: 16px;
        border-top: 2px solid #808080;
        border-left: 2px solid #808080;
        border-right: 2px solid #ffffff;
        border-bottom: 2px solid #ffffff;
      ">
        <div style="
          text-align: center;
          margin-bottom: 18px;
          padding-bottom: 14px;
          border-bottom: 1px solid #808080;
        ">
          <div style="
            font-size: 30px;
            font-weight: bold;
            color: #000080;
            line-height: 1.1;
          ">
            SCHÜLERAKTE ANFORDERN
          </div>

          <div style="
            font-size: 17px;
            color: #606060;
            margin-top: 6px;
          ">
            Zugang zum deutschen Schularchiv
          </div>
        </div>

        <div style="
          background: #ffffcc;
          border: 1px solid #808080;
          padding: 10px;
          margin-bottom: 18px;
          font-size: 17px;
          line-height: 1.4;
        ">
          Bitte geben Sie Schule und Klasse vollständig an.
        </div>

        <div style="
          font-size: 19px;
          line-height: 1.5;
        ">
          <div style="margin-bottom: 14px;">
            <label style="
              display: block;
              font-weight: bold;
              margin-bottom: 4px;
            ">
              Schule:
            </label>

            <input
              id="school-input"
              type="text"
              placeholder="Name der Schule"
              style="
                width: 100%;
                box-sizing: border-box;
                background: #ffffff;
                color: #000000;
                font-size: 18px;
                padding: 6px;
                border-top: 2px solid #404040;
                border-left: 2px solid #404040;
                border-right: 2px solid #ffffff;
                border-bottom: 2px solid #ffffff;
                outline: none;
              "
            />
          </div>

          <div style="margin-bottom: 18px;">
            <label style="
              display: block;
              font-weight: bold;
              margin-bottom: 4px;
            ">
              Klasse:
            </label>

            <input
              id="class-input"
              type="text"
              placeholder="z. B. 8B"
              style="
                width: 100%;
                box-sizing: border-box;
                background: #ffffff;
                color: #000000;
                font-size: 18px;
                padding: 6px;
                border-top: 2px solid #404040;
                border-left: 2px solid #404040;
                border-right: 2px solid #ffffff;
                border-bottom: 2px solid #ffffff;
                outline: none;
              "
            />
          </div>

          <button
            id="school-submit"
            style="
              width: 100%;
              background: #c0c0c0;
              color: #000000;
              font-size: 18px;
              font-weight: bold;
              padding: 8px;
              border-top: 2px solid #ffffff;
              border-left: 2px solid #ffffff;
              border-right: 2px solid #404040;
              border-bottom: 2px solid #404040;
              cursor: pointer;
            "
          >
            Schulakte anfordern
          </button>

          <div
            id="school-result"
            style="
              display: none;
              margin-top: 18px;
              background: #eeeeee;
              border-top: 2px solid #808080;
              border-left: 2px solid #808080;
              border-right: 2px solid #ffffff;
              border-bottom: 2px solid #ffffff;
              padding: 12px;
              font-size: 18px;
            "
          >
          </div>
        </div>
      </div>

      <div style="
        margin-top: 6px;
        background: #c0c0c0;
        padding: 6px 8px;
        font-size: 14px;
        border-top: 2px solid #808080;
        border-left: 2px solid #808080;
        border-right: 2px solid #ffffff;
        border-bottom: 2px solid #ffffff;
        text-align: center;
      ">
        Schulakte.de © 1997 · Zentrales Schularchiv
      </div>
    </div>
  `,
  },
];

import EmailProgram from "../programs/EmailProgram";
import InternetProgram from "../programs/InternetProgram";
import FolderProgram from "../programs/FolderProgram";
import ComputerProgram from "../programs/ComputerProgram";
import DetectiveProgram from "../programs/DetectiveProgram";
import MapsProgram from "../programs/MapsProgram";
import BankingProgram from "../programs/BankingProgram";

export const programs = [
  { label: "Folders", icon: "/icons/Folder.png", program: FolderProgram },
  { label: "Internet", icon: "/icons/Network.png", program: InternetProgram },
  {
    label: "E-Mail",
    icon: "/icons/Mailbox.png",
    program: EmailProgram,
  },
  {
    label: "Sherlock 95",
    icon: "/icons/Agent.png",
    program: DetectiveProgram,
  },
  {
    label: "Money Flow",
    icon: "/icons/MasterCard.png",
    program: BankingProgram,
  },
  {
    label: "decryptor.exe",
    icon: "/icons/Drive2.png",
    program: MapsProgram,
  },
  {
    label: "Messenger",
    icon: "/icons/Drive2.png",
    program: MapsProgram,
  },
  {
    label: "MediaPlayer",
    icon: "/icons/Drive2.png",
    program: MapsProgram,
  },
];
