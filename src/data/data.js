import { spyPhonePassword } from "./spyPhone";
import { originalCargoManifest, passengerNames, passengerRecordsEmail } from "./day10";
import { nikolausForwardedMessages } from "./day13";
import securityIncidentLog from "./security-incident-log.md?raw";
import { encodedMessage, schoolArchive } from "./schoolInvestigation";
import { recoveryAddress, recoveryAddressVariants, recoveryDepot } from "./finale";
import newspaper from "./nordpol-kurier.md?raw";
import freddyDutyRoster from "./freddy-duty-roster.md?raw";
import freddyPersonnelFile from "./freddy-personnel-file.md?raw";

export const path = {
  1: {
    title: "Der Ermittlungsauftrag",
    question: "Wie lautet das geheime Passwort aus der E-Mail?",
    answer: "LUPHE",
    unlockDate: "2026-12-01",

    unlocks: {
      programs: ["email", "sherlock95", "folders"],
      folders: [],
      files: [],
      websites: [],
      emails: ["hannah-case-start"],
    },
  },

  2: {
    title: "Sendungsverfolgung",
    task: "Vergleiche die Zeiten in der DHL-Auftragsbestätigung mit den Transport- und Flugübersichten im Ordner Shipment Tracking.",
    questions: [
      { question: "Welcher Transporter (Fahrzeug-ID) hat das Paket vermutlich nach Hamburg gefahren?", answer: "DHL-KI-091" },
      { question: "Welcher Flug (Flug-Nr.) hat das Paket vermutlich nach Miami gebracht?", answer: "NG 241" },
      { question: "Welcher Transporter (Kennzeichen) hat das Paket vermutlich nach Weston gefahren?", answer: "FL-UPS 8456" },
    ],
    unlockDate: "2026-12-02",

    unlocks: {
      programs: [],
      folders: ["shipment-tracking"],
      files: [
        "dhl-order-confirmation",
        "dhl-transport-report",
        "international-christmas-flights",
        "ups-transport-overview",
      ],
      websites: [],
      emails: ["hannah-shipment-tracking"],
    },
  },

  3: {
    title: "Ladungslisten",
    task: "Suche die Sendungsnummer aus der DHL-Auftragsbestätigung in den Ladungslisten. Vergleiche, wo sie zuletzt erfasst wurde.",
    question: "Wo ist das Paket vermutlich verloren gegangen?",
    choices: ["DHL-KI-091", "NG 241", "UPS-MIA-143"],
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
      emails: ["hannah-loading-lists"],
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
      files: [],
      websites: [],
      emails: ["northpole-podcast-info"],
    },
  },

  5: {
    title: "Fluginformationen",
    task: "Öffne den Flugbericht und schau dir die Angaben zur Besatzung und zum Flugverlauf an.",
    question: "Sollen wir diese Spur weiterverfolgen?",
    choices: ["Ja", "Nein"],
    answer: "Ja",
    successFeedback: "Richtig! Aufgabe gelöst. Ich melde mich morgen!",
    incorrectChoiceFeedback: "Wo ist euer Entdeckergeist??",
    unlockDate: "2026-12-05",

    unlocks: {
      programs: [],
      folders: [],
      files: ["flight-report-ng241"],
      websites: [],
      emails: ["hannah-flight-report"],
    },
  },

  6: {
    title: "Interview am Flughafen",
    task: "Höre die drei Aussagen im Ordner Flughafenbefragungen.",
    question: "Wer ist euch besonders suspekt?",
    choices: ["Herr Hansen", "Freddy Fliegerich", "Keine Ahnung, hilf uns bitte"],
    answer: "Freddy Fliegerich",
    acceptedAnswers: ["Keine Ahnung, hilf uns bitte"],
    incorrectChoiceFeedback: "Hört euch die Aussagen noch einmal an.",
    helpChoice: "Keine Ahnung, hilf uns bitte",
    helpFeedback: "Achtet auf Freddy Fliegerich und vergleicht seine Aussage mit dem Flugbericht. Aufgabe gelöst.",
    unlockDate: "2026-12-06",

    unlocks: {
      programs: [],
      folders: ["airport-statements"],
      files: ["airport-statement-1", "airport-statement-2", "airport-statement-3", "freddy-airport-interview"],
      websites: [],
      emails: ["airport-interview"],
    },
  },

  7: {
    title: "Backupcheck Freddy",
    task: "Durchsuche Freddys Unterlagen und alte Berichte.",
    checkQuestionsSeparately: true,
    questions: [
      {
        question: "Was hat Freddy bereits früher gestohlen?",
        answer: "Pakete",
        acceptedAnswers: ["Paket", "Weihnachtspakete"],
      },
      {
        question: "Wer ist noch verdächtig?",
        answer: "Niko Klaus",
        acceptedAnswers: ["Nikolaus"],
      },
    ],
    unlockDate: "2026-12-07",

    unlocks: {
      programs: [],
      folders: ["freddy-backup"],
      files: [
        "freddy-personnel-file",
        "freddy-duty-roster",
        "nikolaus-donation-article",
      ],
      websites: [],
      emails: ["hannah-freddy-research"],
    },
  },

  8: {
    title: "Kontoauszüge",
    task: "Vergleiche in Money Flow, was die beiden Kontoauszüge über die finanzielle Lage am 29.11. verraten. Ein mögliches Motiv ist noch kein Beweis.",
    questions: [
      { question: "Hatte Freddy am 29.11. einen Grund, ein Paket zu klauen?", choices: ["Ja", "Nein"], answer: "Ja" },
      { question: "Hatte der Nikolaus Niko Klaus am 29.11. einen Grund, ein Paket zu klauen?", choices: ["Ja", "Nein"], answer: "Ja" },
    ],
    unlockDate: "2026-12-08",

    unlocks: {
      programs: ["bank"],
      folders: [],
      files: [],
      websites: [],
      emails: ["bank-statements"],
    },
  },

  9: {
    title: "Northpole Global",
    task: "Untersuche die Website und die Kommentare zur Pressemitteilung.",
    checkQuestionsSeparately: true,
    questions: [
      {
        question: "Wie heißt die Gründerin von Northpole Global?",
        answer: "Frida Frost",
      },
      {
        question: "Wie heißt der Assistent der Gründerin?",
        answer: "Walter Winter",
      },
      {
        question: "Wer freut sich im Kommentar auf die Zusammenarbeit bei der Verteilung?",
        answer: "Niko Klaus",
        acceptedAnswers: ["Nikolaus"],
      },
      {
        question: "Wer fragt im Kommentar nach der Verantwortung für die Übergabe in Miami?",
        answer: "Peter Present",
      },
    ],
    unlockDate: "2026-12-09",

    unlocks: {
      programs: ["internet"],
      folders: [],
      files: [],
      websites: ["northpole-global"],
      emails: ["northpole-website-tip"],
    },
  },

  10: {
    title: "Die originale Frachtliste",
    task: "Öffne den Flugbericht im Ordner Ladungslisten und vergleiche die Namen mit denen auf der Website von Northpole Global. Prüfe auch die Streichungen im Ordner Frachtlisten.",
    checkQuestionsSeparately: true,
    questions: [
      {
        question: "Wie viele Personen haben vermutlich Pakete von der Frachtliste gestrichen?",
        answer: "2",
        acceptedAnswers: ["zwei"],
      },
      {
        question: "Welche Personen sind nun besonders verdächtig?",
        answer: "Walter Winter und Niko Klaus",
        acceptedAnswers: [
          "Niko Klaus und Walter Winter",
          "Walter Winter Niko Klaus",
          "Niko Klaus Walter Winter",
          "Walter Winter, Niko Klaus",
          "Niko Klaus, Walter Winter",
        ],
      },
    ],
    unlockDate: "2026-12-10",

    unlocks: {
      programs: [],
      folders: ["passenger-records"],
      files: ["original-cargo-page-1", "original-cargo-page-2", "original-cargo-page-3"],
      websites: [],
      emails: ["hannah-passenger-records"],
    },
  },

  11: {
    title: "Freddys Aussage",
    task: "Höre dir Freddys Aussage im Ordner Freddy Backup an.",
    question: "Ist Freddy noch verdächtig?",
    choices: ["Nicht wirklich", "Ja, sehr"],
    answer: "Nicht wirklich",
    incorrectChoiceFeedback: "Hört euch Freddys Aussage noch einmal an.",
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
    task: "Vergleiche Walters Chat mit Frida mit dem Gepäckvermerk auf seinem Rückflugticket.",
    question: "Ist der Plan der beiden aufgegangen?",
    choices: ["Ja", "Nein"],
    answer: "Nein",
    incorrectChoiceFeedback: "Schaut noch einmal nach, ob Walter das gebuchte Gepäck tatsächlich aufgegeben hat.",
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
      emails: ["hannah-walter-documents"],
    },
  },

  13: {
    title: "Überwachungskamera",
    task: "Schau dir die Aufnahme im Kamera-Archiv an und lies den weitergeleiteten E-Mail-Verkehr von Hannah.",
    question: "Wer könnte neben Walter Winter auf der Aufnahme zu sehen sein?",
    answer: "Peter Present",
    unlockDate: "2026-12-13",

    unlocks: {
      programs: ["camera"],
      folders: ["security"],
      files: ["nikolaus-statement"],
      websites: [],
      emails: ["security-followup"],
    },
  },

  14: {
    title: "Sicherheitsprotokoll",
    task: "Vergleiche den Ein- und Ausgang im Sicherheitsprotokoll im Ordner Security.",
    checkQuestionsSeparately: true,
    questions: [
      {
        question: "Wer verließ den Sicherheitsbereich mit einem Paket, ohne zuvor mit einem hineinzugehen?",
        answer: "Peter Present",
      },
      {
        question: "Wen sollten wir uns vielleicht nochmal näher anschauen?",
        answer: "Walter Winter",
      },
    ],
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
    question: "Öffne Parcels First im Internet-Programm. Wem könnte dieser Blog gehören?",
    answer: "Peter Present",
    unlockDate: "2026-12-15",

    unlocks: {
      programs: ["internet"],
      folders: [],
      files: [],
      websites: ["parcelsfirst"],
      emails: ["parcels-first-tip"],
    },
  },

  16: {
    title: "Spionhandy",
    task: "Suche im Ordner Walter Winter nach dem Notizzettel für das Spionhandy.",
    question: "Wie lautet die PIN zu Walter Winters Spionhandy?",
    answer: spyPhonePassword,
    unlockDate: "2026-12-16",

    unlocks: {
      programs: ["chat"],
      folders: [],
      files: ["walter-password-note"],
      websites: [],
      emails: ["spy-phone-found"],
    },
  },

  17: {
    title: "Walters Chats",
    task: "Entsperre das Spionhandy mit dem Passwort vom Notizzettel und lies den archivierten Chat.",
    checkQuestionsSeparately: true,
    questions: [
      { question: "Mit wem plante Walter die Aktion?", answer: "Peter Present" },
      { question: "Tat er dies aus freien Stücken?", choices: ["Ja", "Nein"], answer: "Nein" },
    ],
    unlockDate: "2026-12-17",

    unlocks: {
      programs: [],
      folders: [],
      files: [],
      websites: [],
      emails: ["spy-phone-chat-ready"],
    },
  },

  18: {
    title: "Verschlüsselte Botschaft",
    task: "Öffne die Nachricht in Walters Ordner. Stelle die passende Buchstabenverschiebung in decryptor.exe ein.",
    question: "In welchem Schuljahr liegt das Geheimnis, mit dem Walter erpresst wird?",
    answer: "4",
    acceptedAnswers: ["4. Klasse", "vierte Klasse", "vierten Klasse"],
    unlockDate: "2026-12-18",

    unlocks: {
      programs: ["decryptor"],
      folders: [],
      files: ["encrypted-message"],
      websites: [],
      emails: ["hannah-encrypted-message"],
    },
  },

  19: {
    title: "Schulakte",
    task: "Finde Schule und Klasse im Schulnachweis in Walters Ordner. Fordere die Akte im Internet-Programm über schulakte.de an und lies sie.",
    question:
      "Wer war mit Walter in derselben Schulklasse?",
    answer: schoolArchive.formerClassmate,
    unlockDate: "2026-12-19",

    unlocks: {
      programs: ["internet"],
      folders: [],
      files: ["walter-school-record"],
      websites: ["schulakte"],
      emails: ["school-archive-tip"],
    },
  },

  20: {
    title: "Befragung",
    task: "Beantworte die drei Fragen im Programm Befragung. Sind alle Antworten richtig, wird dieser Tag als gelöst gespeichert.",
    question: "Wer wollte laut Chat die Papiere zur Übergabe in Halle B mitbringen?",
    answer: "Walter Winter",
    programOnly: true,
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
    task: "Lies Walters Geständnis in seinem Ordner und vergleiche es mit der Schulakte.",
    question: "Warum hat Walter bei dem Plan mitgemacht?",
    answer: "Er wurde erpresst",
    acceptedAnswers: ["Erpressung", "Peter hat ihn erpresst", "Peter Present erpresste ihn", "Peter erpresste ihn"],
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
    title: "Wer war beteiligt?",
    task: "Lies Hannahs Nachricht und den Bericht im Ordner Nikolaus. Trenne Peters Plan von der späteren Suche.",
    question: "Wer hilft Hannah jetzt, die gesuchte Sendung aufzuspüren?",
    answer: "Niko Klaus",
    acceptedAnswers: ["Nikolaus"],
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
    task: "Gleiche die Lagerkennung aus Nikos Bericht mit dem Depotverzeichnis ab. Gib Straße und Hausnummer in der Adresssuche ein.",
    question: "Wie lautet die gesuchte Adresse?",
    answer: recoveryAddress,
    acceptedAnswers: recoveryAddressVariants,
    programOnly: true,
    unlockDate: "2026-12-23",

    unlocks: {
      programs: ["address-search"],
      folders: [],
      files: ["depot-directory"],
      websites: [],
      emails: ["depot-directory-tip"],
    },
  },

  24: {
    title: "Auflösung",
    task: "Lies die Auflösung im Ordner Case Resolution und den Dank der Weihnachtsfrau im Posteingang.",
    question: "Wer setzte Walter unter Druck und veranlasste die Umleitung des Pakets?",
    answer: "Peter Present",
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
    key: "airport-statements",
    name: "Flughafenbefragungen",
    icon: "/icons/Folder.png",
    files: [1, 2, 3].map((number) => ({
      id: `airport-statement-${number}`,
      key: `airport-statement-${number}`,
      name: `Aussage ${number}.mpeg`,
      type: "audio",
      icon: "/icons/Notepad document.png",
      clickable: true,
      src: `sounds/aussage_${number}.mpeg`,
    })),
  },
  {
    id: 1,
    key: "shipment-tracking",
    name: "Shipment Tracking",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 905,
        key: "dhl-transport-report",
        name: "DHL-Transportübersicht",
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
| 09 | DHL-KI-138 | KI-DH 5714 | 29.11., 16:00 | 29.11., 17:15 |`,
      },

      {
        id: 906,
        key: "ups-transport-overview",
        name: "UPS-Transportübersicht",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

        content: `## Miami International Airport → Weston, Florida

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

**Erstellt durch:** UPS – Florida Regional Transport Coordination

**Dokumentstatus:** INTERNAL – TRANSPORT ARCHIVE`,
      },

      {
        id: 907,
        key: "international-christmas-flights",
        name: "Internationale Weihnachtsflüge",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

        content: `*Fluggesellschaft:* Northpole Global\x20\x20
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
        name: "DHL-Auftragsbestätigung",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

        content: `## Internationaler Paketversand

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

Die Sendung wurde erfolgreich entgegengenommen und zur weiteren Bearbeitung im internationalen Versandnetz erfasst.`,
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
        name: "DHL-Ladeliste",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

        content: `## Transport Kiel → Flughafen Hamburg

*Dokument-Nr.:* DHL-KI-091-2911\x20\x20
*Fahrzeug-ID:* DHL-KI-091\x20\x20
*Kennzeichen:* KI-DH 8456\x20\x20
*Abfahrt:* 29.11., 05:30 Uhr\x20\x20
*Geplante Ankunft:* 29.11., 06:45 Uhr\x20\x20
*Ziel:* Flughafen Hamburg  
*Gesamtzahl Sendungen:* 101

| Nr. | Interne Paket-ID | Sendungsnummer | Zielort |
|---:|---|---|---|
| 001 | KI-2811-0001 | JD0146 8392 7510 43 | Berlin |
| 002 | KI-2811-0002 | JD0146 8392 7510 44 | Miami, USA |
| 003 | KI-2811-0003 | JD0146 8392 7510 45 | Hamburg |
| 004 | KI-2811-0004 | JD0146 8392 7510 46 | Miami, USA |
| 005 | KI-2811-0005 | JD0146 8392 7510 47 | Köln |
| 006 | KI-2811-0006 | JD0146 8392 7510 48 | Frankfurt |
| 007 | KI-2811-0007 | JD0146 8392 7510 49 | London |
| 008 | KI-2811-0008 | JD0146 8392 7510 50 | Miami, USA |
| 009 | KI-2811-0009 | JD0146 8392 7510 51 | Amsterdam |
| 010 | KI-2811-0010 | JD0146 8392 7510 52 | Miami, USA |
| … | … | … | … |
| 051 | KI-2811-0051 | JD0146 8392 7510 42 | Weston, USA |
| … | … | … | … |
| 101 | KI-2811-0101 | JD0146 8392 7511 44 | Riga |

*Transportstatus:* Zur Abfahrt freigegeben  
*Abfahrt bestätigt:* 29.11., 05:30 Uhr\x20\x20
*Fahrzeug:* DHL-KI-091`,
      },

      {
        id: 910,
        key: "ng241-air-cargo-manifest",
        name: "Frachtliste NG 241",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

        content: `## Verladung in Hamburg · Northpole Global

*Flugdatum:* 29.11.  
*Abflug:* Hamburg, 08:15 Uhr  
*Ankunft:* Miami, 16:20 Uhr  

## 1. DHL – INTERNATIONALE PAKETSENDUNGEN

| Nr. | Sendungsnummer | Herkunft | Zielort | Status |
|---:|---|---|---|---|
| 001 | JD0146 8392 7510 42 | Kiel | Weston, USA | Verladen |
| 002 | JD0146 8392 7510 44 | Kiel | Miami, USA | Verladen |
| 003 | JD0146 8392 7510 50 | Kiel | Miami, USA | Verladen |
| 004 | JD0146 8392 7520 04 | Hamburg | Doral, USA | Verladen |
| 005 | JD0146 8392 7520 05 | Lübeck | Miami, USA | Verladen |
| 006 | JD0146 8392 7520 06 | Bremen | Fort Lauderdale, USA | Verladen |
| 007 | JD0146 8392 7520 07 | Kiel | Hollywood, USA | Verladen |
| 008 | JD0146 8392 7520 08 | Hamburg | Weston, USA | Verladen |
| 009 | JD0146 8392 7520 09 | Hannover | Boca Raton, USA | Verladen |
| 010 | JD0146 8392 7520 10 | Hamburg | Miami, USA | Verladen |
| 011 | JD0146 8392 7520 11 | Lübeck | Miramar, USA | Verladen |
| 012 | JD0146 8392 7520 12 | Bremen | Weston, USA | Verladen |

## 2. UPS – INTERNATIONALE PAKETSENDUNGEN

| Nr. | Sendungsnummer | Herkunft | Zielort | Status |
|---:|---|---|---|---|
| 013 | 1Z84X7W90318462101 | Hamburg | Miami, USA | Verladen |
| 014 | 1Z84X7W90318462102 | Bremen | Weston, USA | Verladen |
| 015 | 1Z84X7W90318462103 | Hannover | Doral, USA | Verladen |
| 016 | 1Z84X7W90318462104 | Hamburg | Plantation, USA | Verladen |
| 017 | 1Z84X7W90318462105 | Lübeck | Miami, USA | Verladen |

## 3. FEDEX – INTERNATIONALE PAKETSENDUNGEN

| Nr. | Sendungsnummer | Herkunft | Zielort | Status |
|---:|---|---|---|---|
| 018 | FX-2911-583104 | Frankfurt | Miami, USA | Verladen |
| 019 | FX-2911-583105 | Hamburg | Tampa, USA | Verladen |

*Flug:* NG 241  
*Datum:* 29.11.`,
      },

      {
        id: 911,
        key: "ups-package-loading-list",
        name: "UPS-Paketladeliste",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

        content: `*Fahrzeug:* UPS-MIA-143\x20\x20
*Kennzeichen:* FL-UPS 8456  
*Abfahrt:* 29.11. – 17:30 Uhr  
*Ankunft:* 29.11. – 18:20 Uhr  
*Zielgebiet:* Weston und Umgebung, Florida  
*Gesamtzahl der Pakete:* 94  
*Transportstatus:* Zugestellt

## Transportübersicht

| Transportstatus | Anzahl |
|---|---:|
| Pakete übernommen | 94 |
| Pakete zugestellt | 94 |
| Nicht zugestellte Pakete | 0 |
| Beschädigte Pakete | 0 |

| Erwartete Sendung | Ziel | Übernahme in Miami | Verladung auf UPS-MIA-143 |
|---|---|---|---|
| JD0146 8392 7510 42 | Weston, USA | Fehlend | Nein |

### Übernahme am Flughafen Miami

Die Sendung **JD0146 8392 7510 42** stand auf der erwarteten Frachtliste. Beim Entladen von NG 241 wurde sie als fehlend erfasst. Sie wurde nicht auf UPS-MIA-143 verladen.`,
      },

      {
        id: 904,
        key: "flight-report-ng241",
        name: "Flugbericht NG241",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,

        content: `**Northpole Global**

**Dokumentennummer:** NPG-FR-2911-087  
**Flugnummer:** NG 241  
**Datum:** 29. November  
**Abflughafen:** Hamburg (HAM)  
**Zwischenlandung:** Frankfurt am Main (FRA)  
**Zielflughafen:** Miami International Airport (MIA)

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

- **Besondere Vorkommnisse:** Keine weiteren gemeldet.
- **Frachtstatus:** Vollständig zugestellt.

### 5. Abschlussbemerkung

Abgesehen von der ungeplanten Zwischenlandung in Frankfurt verlief der Flug ohne weitere Zwischenfälle. Die gesamte Ladung wurde am Zielflughafen Miami entladen und an die zuständige Weihnachtslogistik übergeben.

**Bericht erstellt durch:** Flug- und Transportkoordination  
**Northpole Global**

**Dokumentstatus:** FREIGEGEBEN – INTERN`,
      },
      {
        id: 305,
        key: "freddy-airport-interview",
        name: "Interview Flughafen – Freddy",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `**Hannah:** Im Bericht steht, dass ihr wegen zu wenig Treibstoff in Frankfurt notlanden musstet. Stimmt das?

**Freddy:** Im Tank war genug Treibstoff. Ich hatte die Anzeige vor dem Sinkflug noch einmal geprüft. Wir hätten Miami mit der vorgesehenen Reserve erreichen können.

**Hannah:** Laut Bericht habt ihr in Frankfurt trotzdem nachgetankt.

**Freddy:** Ja, am Boden haben wir nachgetankt. Aber deswegen mussten wir nicht runter.

**Hannah:** Warum seid ihr dann gelandet?

**Freddy:** Darüber möchte ich im Moment nicht sprechen.`,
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
        name: "Personalakte Freddy",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: freddyPersonnelFile,
      },
      {
        id: 302,
        key: "freddy-duty-roster",
        name: "Dienstplan Freddy",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: freddyDutyRoster,
      },
      {
        id: 309,
        key: "nikolaus-donation-article",
        name: "Nordpol-Kurier",
        type: "txt",
        presentation: "newspaper",
        icon: "/icons/WordPad document.png",
        clickable: true,
        content: newspaper,
      },
      {
        id: 306,
        key: "freddy-statement",
        name: "Aussage Freddy.mp3",
        type: "audio",
        icon: "/icons/Volume Wave.png",
        clickable: true,
        src: "sounds/Aussage_Freddy.mp3",
      },
    ],
  },

  {
    id: 5,
    key: "passenger-records",
    name: "Frachtlisten",
    icon: "/icons/Folder.png",
    files: [
      {
        id: 501,
        key: "original-passenger-list",
        name: "Ursprüngliche Passagierliste",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `*NG 241 · Beim Boarding*

Archivkopie aus Hamburg vom 29.11., 07:58 Uhr. Alle aufgeführten Personen wurden beim Einstieg erfasst.

| Nr. | Name |
| --- | --- |
${passengerNames.map((name, index) => `| ${String(index + 1).padStart(2, "0")} | ${name} |`).join("\n")}`,
      },
      {
        id: 502,
        key: "modified-passenger-list",
        name: "Nachgereichte Passagierliste",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `*NG 241*

Fassung aus Miami vom 29.11., 17:05 Uhr. Auszug mit den ursprünglichen Listennummern.

| Nr. | Name |
| --- | --- |
| 01 | Amelie Apfelduft |
| 07 | Clara Christkind |
| 35 | als unbelegt nachgetragen |
| 49 | als unbelegt nachgetragen |

**Vermerk aus der Gepäckabfertigung:** Die zwei Sitzdatensätze wurden in getrennten Nachträgen geändert. Ein Grund für die Änderungen ist nicht dokumentiert.`,
      },
      {
        id: 503,
        key: "original-cargo-manifest",
        name: "Ursprüngliche Frachtliste",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: originalCargoManifest,
      },
      ...[1, 2, 3].map((page) => ({
        id: 503 + page,
        key: `original-cargo-page-${page}`,
        name: `Frachtliste – Seite ${page}`,
        type: "img",
        icon: "/icons/Painting.png",
        clickable: true,
        src: `attachments/Frachtliste-Seite-${page}.png`,
        landscapePage: true,
      })),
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
        name: "Lebenslauf Walter Winter",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `**Name:** Walter Winter\x20\x20
**Geburtsdatum: 17.08.1990**\x20\x20
**Geburtsort:** Hamburg, Deutschland\x20\x20
**Wohnort:** Hamburg, Deutschland

### Schulischer und beruflicher Werdegang

- **1996–2000:** Besuch der Grundschule am Stadtpark
- **2000–2006:** Besuch der weiterführenden Schule, Abschluss mit mittlerer Reife
- **2006–2009:** Ausbildung zum Kaufmann für Büromanagement
- **2009–2018:** Verschiedene Tätigkeiten in der Büroorganisation und Verwaltung
- **Seit 2018:** Persönlicher Assistent von Frida Frost bei Northpole Global

### Kenntnisse und Fähigkeiten

- Organisation und Terminplanung
- Interne Kommunikation
- Büroverwaltung und Dokumentation
- Zuverlässige und strukturierte Arbeitsweise

### Persönliche Angaben

Walter Winter gilt als zurückhaltend, pflichtbewusst und organisiert. Er arbeitet eng mit Frida Frost zusammen und kümmert sich um deren Termine, Korrespondenz und interne Angelegenheiten.`,
      },
      {
        id: 602,
        key: "frida-walter-chat",
        name: "Chat – Frida & Walter",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `**Frida – 14:32 Uhr:** Hallo Walter, hast du dir Gedanken darüber gemacht, wie wir das Paket zurück nach Deutschland bekommen?

**Walter – 14:34 Uhr:** Ja, ich würde mit nach Miami fliegen und das Paket aus dem Frachtraum nehmen, bevor es für den Weitertransport verladen wird.

**Frida – 14:35 Uhr:** Das klingt gut. Allerdings darf dich dabei niemand im Frachtraum entdecken. Offiziell bist du nur als Passagier an Bord.

**Walter – 14:36 Uhr:** Das ist mir bewusst. Ich werde vorsichtig sein.

**Frida – 14:38 Uhr:** Und wie bekommst du das Paket zurück nach Deutschland?

**Walter – 14:39 Uhr:** Für den Rückflug habe ich zusätzliches Aufgabegepäck gebucht. Darin kann ich das Paket mitnehmen.

**Frida – 14:40 Uhr:** Sehr gut. Sobald du wieder in Deutschland bist, bringst du das Paket bitte persönlich zu mir.

**Walter – 14:41 Uhr:** Natürlich. Ich habe beide Flüge bereits gebucht.

**Frida – 14:42 Uhr:** Wunderbar. Bitte behalte unseren Plan für dich. Niemand sonst soll davon erfahren.

**Walter – 14:43 Uhr:** Verstanden. Ich melde mich, sobald ich das Paket habe.`,
      },
      {
        id: 603,
        key: "walter-contract",
        name: "Arbeitsvertrag Walter Winter",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `**Northpole Global**

*Zwischen*

Northpole Global\x20\x20
Vertreten durch die Geschäftsführerin Frida Frost\x20\x20
Hamburg, Deutschland\x20\x20

– nachfolgend „Arbeitgeber“ genannt –

und

*Walter Winter*\x20\x20
Hamburg, Deutschland\x20\x20

– nachfolgend „Arbeitnehmer“ genannt –

wird folgender Arbeitsvertrag geschlossen:

### § 1 Beginn und Dauer des Arbeitsverhältnisses

Das Arbeitsverhältnis beginnt am *01.11.2018* und wird auf unbestimmte Zeit geschlossen.

### § 2 Tätigkeitsbereich

Walter Winter wird als *Persönlicher Assistent der Geschäftsführerin Frida Frost* beschäftigt.

Zu seinen Aufgaben gehören insbesondere:
- Organisation und Koordination von Terminen
- Bearbeitung der internen und externen Kommunikation
- Vorbereitung von Besprechungen und Geschäftsunterlagen
- Unterstützung bei internationalen Projekten
- Koordination vertraulicher Angelegenheiten der Geschäftsführung
- Organisation von Reisen und Transportangelegenheiten

Der Arbeitnehmer verpflichtet sich, weitere zumutbare Aufgaben im Interesse des Unternehmens zu übernehmen.

### § 3 Arbeitszeit

Die regelmäßige Arbeitszeit beträgt 40 Stunden pro Woche.

Aufgrund der internationalen Tätigkeit von Northpole Global können gelegentlich Einsätze außerhalb der üblichen Bürozeiten erforderlich sein.

### § 4 Vergütung

Der Arbeitnehmer erhält eine monatliche Bruttovergütung in Höhe von *3.400,00 Euro*.

Die Auszahlung erfolgt jeweils zum Monatsende auf das vom Arbeitnehmer angegebene Bankkonto.

### § 5 Verschwiegenheitspflicht

Der Arbeitnehmer verpflichtet sich, sämtliche vertraulichen Informationen über Northpole Global, die Geschäftsführung und interne Unternehmensabläufe geheim zu halten.

Diese Verpflichtung gilt auch nach Beendigung des Arbeitsverhältnisses.

### § 6 Besondere Vertrauensstellung

Aufgrund seiner unmittelbaren Zusammenarbeit mit Frida Frost erhält Walter Winter Zugang zu internen Dokumenten, Reiseplanungen und vertraulichen Unternehmensinformationen.

Der Arbeitnehmer verpflichtet sich, diese Informationen ausschließlich für dienstliche Zwecke zu verwenden.

### § 7 Urlaub

Der Arbeitnehmer erhält einen jährlichen Urlaubsanspruch von 28 Arbeitstagen.

Urlaub während der Hauptsaison des internationalen Weihnachtsgeschäfts ist mit der Geschäftsführung abzustimmen.

### § 8 Kündigung

Es gelten die gesetzlichen Kündigungsfristen. Das Recht zur außerordentlichen Kündigung aus wichtigem Grund bleibt unberührt.

### § 9 Schlussbestimmungen

Änderungen und Ergänzungen dieses Vertrags bedürfen der Schriftform.

Sollten einzelne Bestimmungen unwirksam sein, bleiben die übrigen Vertragsbestimmungen davon unberührt.

---

*Hamburg, 01.11.2018*

__________\x20\x20
*Frida Frost*\x20\x20
Geschäftsführerin – Northpole Global

__________\x20\x20
*Walter Winter*\x20\x20
Arbeitnehmer`,
      },
      {
        id: 604,
        key: "walter-flight-info",
        name: "Fluginformationen Walter",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `*Dienstreise*

| Datum | Flug | Strecke | Abflug | Ankunft |
| --- | --- | --- | --- | --- |
| 29.11. | NG 241 | Hamburg → Frankfurt → Miami | 08:15 | 16:20 |
| 03.12. | NG 318 | Miami → Hamburg | 10:30 | 17:45 |`,
      },
      {
        id: 605,
        key: "walter-tickets",
        name: "Tickets Walter Winter",
        type: "txt",
        presentation: "tickets",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `# NORTHPOLE GLOBAL AIRLINES
## ELEKTRONISCHES FLUGTICKET – HINFLUG

*Buchungsnummer:* NG-WW-2911-84\x20\x20
*Passagier:* Walter Winter\x20\x20
*Flugnummer:* NG 241\x20\x20
*Datum:* 29.11.\x20\x20
*Abflug:* Hamburg (HAM), 08:15 Uhr\x20\x20
*Zwischenstopp:* Frankfurt (FRA), 10:40 Uhr\x20\x20
*Ankunft:* Miami (MIA), 16:20 Uhr\x20\x20

*Beförderungsklasse:* Economy\x20\x20
*Sitzplatz:* 24A\x20\x20
*Gepäck:* Kein Aufgabegepäck gebucht\x20\x20
*Handgepäck:* 1 Stück inklusive\x20\x20

*Ticketstatus:* Bestätigt\x20\x20
*Check-in:* Erfolgreich

---

# NORTHPOLE GLOBAL AIRLINES
## ELEKTRONISCHES FLUGTICKET – RÜCKFLUG

*Buchungsnummer:* NG-WW-0312-27\x20\x20
*Passagier:* Walter Winter\x20\x20
*Flugnummer:* NG 318\x20\x20
*Datum:* 03.12.\x20\x20
*Abflug:* Miami (MIA), 10:30 Uhr\x20\x20
*Ankunft:* Hamburg (HAM), 17:45 Uhr\x20\x20

*Beförderungsklasse:* Economy\x20\x20
*Sitzplatz:* 18C\x20\x20
*Gepäck:* 1 Stück Aufgabegepäck (bis 23 kg) gebucht\x20\x20
*Handgepäck:* 1 Stück inklusive\x20\x20

*Ticketstatus:* Bestätigt\x20\x20
*Check-in:* Erfolgreich`,
        note: `### Gepäckvermerk – Rückflug

Laut Buchung wurde für Walter Winter ein Aufgabegepäckstück angemeldet und bezahlt.

Bei der Abfertigung am Flughafen Miami wurde jedoch *kein Aufgabegepäckstück für den Passagier registriert*.

*Gepäckstatus:* Nicht aufgegeben / kein Gepäckstück vorhanden`,
      },
      {
        id: 606,
        key: "walter-password-note",
        name: "Notizzettel Passwort.txt",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `## Gedankenstütze Passwort

Wie viele Kerzen brennen am 16. Dezember am Adventskranz?

Wie viele Rentiere ziehen den Schlitten des Weihnachtsmanns im Lied „Rudolph the Red-Nosed Reindeer“, einschließlich Rudolph?

An welchem Tag im Januar feiern wir das Fest der Heiligen Drei Könige?

Wie viele Geister besuchen Ebenezer Scrooge in Charles Dickens’ „Eine Weihnachtsgeschichte“, wenn man Jacob Marley mitzählt?`,
      },
      {
        id: 608,
        key: "encrypted-message",
        name: "Verschlüsselte Nachricht.txt",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `**${encodedMessage}**

Handschriftlicher Vermerk am Rand: „Drei nach links. Sonderzeichen bleiben stehen.“`,
      },
      {
        id: 610,
        key: "walter-school-record",
        name: "Schulnachweis Walter Winter",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `**Schule:** ${schoolArchive.school}

**Klasse:** ${schoolArchive.className}`,
      },
      {
        id: 609,
        key: "walter-confession",
        name: "Geständnis Walter Winter",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `Frida lehnte meinen Vorschlag für eine direkte Übergabe am Flugzeug ab. Damit war die Sache für mich erledigt. Dann meldete sich Peter. Er hatte die alte Ausgabeliste vom Schulfest aufgehoben und drohte, sie zusammen mit meiner geänderten Fassung an Frida zu schicken. Ich hatte Angst, deswegen meine Arbeit zu verlieren.

Peter wollte die Sendung mit der Endnummer **42** aus dem regulären Versand nehmen. Er sagte, er wolle öffentlich zeigen, dass bei Northpole Global Pakete verschwinden. Während des Stopps in Frankfurt legte ich das Paket in eine neutrale Transportkiste. Deshalb wurde die Sendungsnummer beim Entladen in Miami nicht mehr erfasst.

In Halle B sagte ich Peter, wo die Kiste stand. Ich ging mit meiner Dokumentenmappe wieder hinaus. Was Peter nach der Kontrolle mit der Kiste gemacht hat, weiß ich nicht.`,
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
        id: 801,
        key: "nikolaus-statement",
        name: "Stellungnahme Nikolaus Co. KG",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `Unser Vertreter Niko Klaus war am 29.11. zur Abstimmung der Abholung in Halle B. Seine Terminkarte trägt die Kennung **NK-04**. Dort sollte er Walter Winter um 16:48 Uhr treffen.

Laut Übergabebogen hat Niko bei dem Termin lediglich die Abholpapiere quittiert. Eine Übernahme der gesuchten Sendung ist auf diesem Bogen nicht vermerkt.`,
      },
      {
        id: 702,
        key: "security-log-peter-present",
        name: "Sicherheitsprotokoll",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: securityIncidentLog,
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
        id: 802,
        key: "accomplices-statement",
        name: "Bericht zur Paketsuche",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `Peter organisierte die Umleitung und Walter verbarg das Paket in der Kiste. Freddy hat zwei andere Pakete aus dem Flug genommen. In den Nachrichten und Übergabepapieren gibt es keinen Hinweis darauf, dass er von Peters Plan wusste. Freddy fliegt heute Weihnachtspakete aus und ist nicht erreichbar.

Niko Klaus quittierte damals nur die regulären Abholpapiere. Jetzt hilft er uns bei der Suche. Er hat das Begleitblatt für Peters kontrollierte Kiste gefunden. Darauf steht als Ziel **Depot ${recoveryDepot}**. Das Depotverzeichnis ist angefordert.`,
      },
      {
        id: 803,
        key: "depot-directory",
        name: "Depotverzeichnis Weston",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `Die Straßenbezeichnungen sind interne Adressen im fiktiven Depotnetz.

| Depot | Straße und Hausnummer |
| --- | --- |
| W-14 | Tannenweg 12 |
| ${recoveryDepot} | ${recoveryAddress} |
| W-42 | Sternenweg 42 |`,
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
        name: "Abschlussnachricht",
        type: "txt",
        icon: "/icons/Notepad document.png",
        clickable: true,
        content: `## Die Sendung ist wieder da

Im Depot **${recoveryDepot}** am **${recoveryAddress}** wurde Peters verschnürte Kiste gefunden. Darin lag das ungeöffnete Paket mit der Sendungsnummer **JD0146 8392 7510 42**. Die Nummer bestätigt, dass es Hannahs gesuchte Sendung ist. Die Weihnachtsfrau bringt sie zur Empfängerfamilie.

## Was auf NG 241 geschah

Freddy räumte in einer späteren Befragung ein, dass er den Treibstoffmangel als Vorwand für die Landung benutzt hatte. Durch den Stopp verschaffte er sich Zeit für seine eigenen Diebstähle. Walter nutzte denselben Halt für Peters Plan. Das Geräusch, das Freddy in der Paketkammer hörte, passt zu Walters Schilderung, wie er die Kiste verschloss.

Peter hatte Walter mit der alten Schulliste unter Druck gesetzt, um einen Fehler bei Northpole Global vorführen zu können. Walter verlegte das Paket in die Kiste. Peter nahm sie aus Halle B mit und ließ sie zum Depot bringen. Die Kiste lief als Fracht und stand deshalb auch nicht auf Walters Gepäckbelegen.

## Was die anderen Spuren zeigen

Frida stimmte Walters ursprünglichem Plan zu, ein Paket aus Miami zurückzubringen. Der Plan wurde nicht wie besprochen ausgeführt. Frida war an Peters späterer Umleitung nicht beteiligt. Die Änderungen der Sitzdaten zeigen, dass die nachgereichte Liste unzuverlässig war. Sie belegen für sich weder einen Diebstahl noch, wer die Daten geändert hat.

Die Begegnung im Kamera-Archiv deckt sich mit Nikos Stellungnahme zur regulären Abholung. Die Spenden auf Nikolaus’ Konto gingen ab dem 1.12. nach seinem öffentlichen Spendenaufruf ein. Die Buchungsdaten allein belegten keine Bezahlung für einen Diebstahl.`,
      },
    ],
  },
];

export const websites = [
  {
    id: 1,
    domain: "www.northpole-global.com",
    key: "northpole-global",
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
            <p>
              Ansprechpartnerin: <strong>Frida Frost</strong><br>
              Ihr Assistent <strong>Walter Winter</strong> koordiniert Rückfragen zu den Transporten.
            </p>
            <div style="margin-top: 16px; border-top: 1px solid #808080; padding-top: 8px;">
              <strong>Kommentare</strong>
              <p><strong>Niko Klaus:</strong> Unsere Firma freut sich auf die Zusammenarbeit bei der Verteilung.</p>
              <p><strong>Peter Present:</strong> Mich interessiert, wer bei der Übergabe in Miami die Verantwortung übernimmt.</p>
            </div>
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
    domain: "www.parcelsfirst.us",
    key: "parcelsfirst",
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
            text-align: left;
            font-size: 19px;
            font-weight: bold;
          ">
            Euer PP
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
    key: "schulakte",
    title: "Schulakte.de",
    component: SchoolArchivePage,
  },
];

import EmailProgram from "../programs/EmailProgram";
import InternetProgram from "../programs/InternetProgram";
import FolderProgram from "../programs/FolderProgram";
import DetectiveProgram from "../programs/DetectiveProgram";
import DecryptorProgram from "../programs/DecryptorProgram";
import QuizProgram from "../programs/QuizProgram";
import SchoolArchivePage from "../programs/SchoolArchivePage";
import AddressSearchProgram from "../programs/AddressSearchProgram";
import CameraProgram from "../programs/CameraProgram";
import SpyPhoneProgram from "../programs/SpyPhoneProgram";
import PodcastProgram from "../programs/PodcastProgram";
import BankingProgram from "../programs/BankingProgram";

export const northpolePodcast = {
  title: "Wie die Weihnachtspost um die Welt kommt",
};

export const emails = [
  {
    id: "hannah-encrypted-message",
    subject: "Eine verschlüsselte Nachricht",
    sender: "Hannah Metz",
    body: `Hallo ihr Lieben,

bei der Durchsicht von Walters geheimem E-Mail-Postfach bin ich auf eine weitere interessante Datei gestoßen. Leider werde ich aus ihrem Inhalt nicht ganz schlau. Es scheint sich um eine verschlüsselte Nachricht zu handeln.

Nachdem wir gestern erfahren haben, dass der amerikanische Weihnachtsmann Walter unter Druck setzt, könnte uns diese Nachricht vielleicht dabei helfen, herauszufinden, womit er ihn erpresst.

Was hat Walter damals wohl getan, das unter keinen Umständen ans Licht kommen soll?

Viel Erfolg!

Liebe Grüße\\
Hannah`,
    attachments: [],
  },
  {
    id: "hannah-walter-documents",
    subject: "Unterlagen zu Walter Winter",
    sender: "Hannah Metz",
    body: `Hallo ihr Lieben,

ich habe inzwischen einige Unterlagen zu Walter Winter zusammentragen können. Neben seinem Lebenslauf und seinem Arbeitsvertrag liegen mir auch die Tickets für seinen Hin- und Rückflug sowie ein von Frida Frost bereitgestellter interessanter Chatverlauf zwischen ihr und Walter Winter vor.

Ich habe euch alle Dokumente im Ordner „Walter Winter“ hinterlegt.

Schaut euch insbesondere den Chatverlauf an und vergleicht seine Aussagen mit den Angaben auf seinen Flugtickets. Ist Walter tatsächlich so vorgegangen, wie er es mit Frida besprochen hatte?

Vielleicht fällt euch dabei etwas auf, das darauf hindeutet, dass sich seine Pläne kurzfristig geändert haben.

Ich bin gespannt, was ihr herausfindet!

Liebe Grüße\x20\x20
Hannah`,
    attachments: [],
  },
  {
    id: "hannah-passenger-records",
    subject: "Die originale Frachtliste ist da",
    sender: "Hannah Metz",
    body: passengerRecordsEmail,
    attachments: [],
  },
  {
    id: "hannah-freddy-research",
    subject: "Neue Spuren zu Freddy Fliegerich",
    sender: "Hannah Metz",
    body: `Liebe Familie,

ich habe mich für euch in die Recherche gestürzt und Freddy Fliegerich genauer unter die Lupe genommen. Dabei bin ich auf einige interessante Informationen gestoßen, die möglicherweise Licht ins Dunkel bringen könnten.

Doch damit nicht genug: Bei meinen Nachforschungen in alten Zeitungsberichten bin ich auf weitere spannende Indizien gestoßen, die vielleicht gar nicht so zufällig sind, wie sie auf den ersten Blick erscheinen …

Ich habe alles für euch zusammengestellt und abgelegt. Schaut unbedingt mal rein – vielleicht entdeckt ihr etwas, das uns bisher entgangen ist, oder findet eine Spur, die uns auf die richtige Fährte bringt.

Langsam fügt sich das Puzzle zusammen … oder etwa doch nicht?

Viel Erfolg beim Weiterermitteln!

Liebe Grüße`,
    attachments: [],
  },
  {
    id: "hannah-shipment-tracking",
    subject: "Die Transportlisten sind da",
    sender: "Hannah Metz",
    body: `Hallo liebe Familie,

ich habe für euch die infrage kommenden Transportlisten in den Ordnern herausgesucht und abgelegt.

Vielleicht könnt ihr anhand dieser Listen herausfinden, welche Transporter und welcher Flug für den Transport des Pakets infrage gekommen sein könnten.

Beachtet, dass in der Weihnachtszeit die Paketabwicklung höchstens 40 Minuten dauern darf.

Ich bin gespannt, ob wir so etwas mehr herausfinden können!

Liebe Grüße\\
Hannah`,
    attachments: [],
  },
  {
    id: "hannah-flight-report",
    subject: "Der Flugbericht ist da",
    sender: "Hannah Metz",
    body: `Hallo liebe Familie,

endlich ist der Bericht mit den Fluginfos da! Ich freue mich, euch nun die Informationen weitergeben zu können.

Bin gespannt was ihr herausfindet!

Liebe Grüße\\
Hannah`,
    attachments: [],
  },
  {
    id: "walter-confession-mail",
    subject: "Walter hat ausgesagt",
    sender: "Hannah Metz",
    body: "Walters Geständnis liegt in seinem Ordner. Lies, womit Peter ihn unter Druck setzte und wie die Sendung aus der regulären Abfertigung verschwand.",
    attachments: [],
  },
  {
    id: "hannah-accomplices-question",
    subject: "Wer hilft bei der Suche?",
    sender: "Hannah Metz",
    body: "Ich habe die Rollen und die neue Lagerspur im Ordner **Nikolaus** zusammengefasst. Achte darauf, wer beim Plan beteiligt war und wer uns jetzt bei der Suche hilft.",
    attachments: [],
  },
  {
    id: "depot-directory-tip",
    subject: "Das Depotverzeichnis ist da",
    sender: "Hannah Metz",
    body: "Im Ordner **Nikolaus** liegt das Verzeichnis. Gleiche die Kennung aus dem Bericht damit ab und melde die Adresse im Programm **Adresssuche**.",
    attachments: [],
  },
  {
    id: "final-thank-you",
    subject: "Das Weihnachtspaket ist wieder da",
    sender: "Die Weihnachtsfrau",
    body: "Danke, dass du die Spur bis zum Depot verfolgt hast. Die Sendung ist vollständig und wird noch heute zur Familie gebracht. Hannahs Abschlussbericht liegt im Ordner **Case Resolution**. Frohe Weihnachten!",
    attachments: [],
  },
  {
    id: "school-archive-tip",
    subject: "Die Spur aus der Schulzeit",
    sender: "Hannah Metz",
    body: "Im Ordner **Walter Winter** liegt ein Schulnachweis. Öffne **schulakte.de** im Internet-Programm und trage Schule und Klasse ein. Die Akte lässt sich sofort einsehen.",
    attachments: [],
  },
  {
    id: "parcels-first-tip",
    subject: "Peters privater Blog",
    sender: "Hannah Metz",
    body: `Hallo ihr Lieben,

bei meinen weiteren Nachforschungen bin ich auf einen interessanten Blogbeitrag gestoßen, der nur einen Tag nach dem Verschwinden unseres Pakets veröffentlicht wurde.

Der Verfasser scheint mit der Arbeit von Northpole Global alles andere als zufrieden zu sein. Einige seiner Aussagen finde ich durchaus beunruhigend.

Ihr findet den Artikel im Internet-Programm unter **www.parcelsfirst.us**. Lest ihn euch aufmerksam durch und überlegt, ob der Verfasser etwas mit dem Verschwinden unseres Pakets zu tun haben könnte.

Vielleicht findet ihr ja auch heraus, wer hinter diesem Blog steckt und welches Motiv diese Person haben könnte.

Ich bin gespannt auf eure Einschätzung!

Liebe Grüße\\
Hannah`,
    attachments: [],
  },
  {
    id: "spy-phone-found",
    subject: "Walters Ersatzhandy",
    sender: "Hannah Metz",
    body: `Hallo ihr Lieben,

ich habe gute Neuigkeiten! Es ist mir gelungen, Zugriff auf Walters Handy zu erlangen. Leider ist es durch eine vierstellige PIN geschützt, sodass ich bisher nicht auf seine Nachrichten zugreifen kann.

Bei meinem Versuch, das Handy zu hacken, bin ich allerdings auf eine interessante Datei gestoßen, die uns bei der Entschlüsselung helfen könnte.

Ich habe euch die Datei im Ordner „Walter Winter“ hinterlegt. Schaut sie euch einmal genauer an. Vielleicht gelingt es euch, die PIN herauszufinden.

Sobald wir das Handy entsperrt haben, können wir hoffentlich herausfinden, mit wem Walter in Kontakt stand und was wirklich am Flughafen passiert ist.

Viel Erfolg beim Knacken des Codes!

Liebe Grüße\\
Hannah`,
    attachments: [],
  },
  {
    id: "spy-phone-chat-ready",
    subject: "Der Chatverlauf steht bereit",
    sender: "Hannah Metz",
    body: `Hallo ihr Lieben,

habt ihr gestern den vierstelligen Code herausfinden können?

Versucht doch einmal, Walters Handy mit dem ermittelten Code zu entsperren.

Schaut euch insbesondere seine Chatverläufe an. Vielleicht erfahren wir endlich, warum Walter sich nicht an die Abmachung mit Frida gehalten hat und was am Flughafen in Miami wirklich passiert ist.

Ich habe das Gefühl, dass wir der Lösung unseres Falles ein ganzes Stück näherkommen!

Liebe Grüße\\
Hannah`,
    attachments: [],
  },
  {
    id: "security-followup",
    subject: "Fwd: Dringender Handlungsbedarf vor Weihnachten",
    sender: "Hannah Metz",
    body: `Hallo ihr Lieben,

ich habe inzwischen Kontakt zu Niko Klaus aufgenommen. Er zeigte sich sehr kooperativ und hat mir sogar einen vertraulichen E-Mail-Verkehr zwischen ihm und dem Aufsichtsrat der Nikolaus Co. KG zur Verfügung gestellt. Ich leite ihn euch unten für eure weiteren Ermittlungen weiter.

Außerdem konnte ich eine Aufnahme der Überwachungskameras am Flughafen in Miami beschaffen. Sie zeigt den Bereich rund um das Gate, an dem unser Flug angekommen ist. Ihr findet sie im **Kamera-Archiv**. Die Stellungnahme zum Termin liegt im Ordner **Security**.

Schaut euch sowohl die internen Unterlagen als auch die Aufnahme einmal genauer an. Vielleicht helfen euch die neuen Informationen dabei, eure bisherigen Vermutungen zu überprüfen.

Das Sicherheitsprotokoll des Flughafens habe ich ebenfalls angefordert. Dieses sollte mir morgen vorliegen. Ich hoffe, dass wir damit noch ein bisschen mehr Licht ins Dunkel bringen können.

Viel Erfolg bei euren Ermittlungen!

Liebe Grüße\\
Hannah`,
    forwardedMessages: nikolausForwardedMessages,
    attachments: [],
  },
  {
    id: "nikolaus-company-response",
    subject: "Protokoll vom Kontrolltor",
    sender: "Hannah Metz",
    body: `Hallo ihr Lieben,

wie versprochen habe ich heute das Sicherheitsprotokoll des Flughafens in Miami erhalten. Darin sind alle besonderen Vorkommnisse rund um die Ankunft unseres Fluges am 29. November dokumentiert.

Ich habe euch das Protokoll im Ordner „Security“ hinterlegt.

Schaut euch die einzelnen Einträge aufmerksam an. Vielleicht fallen euch Unregelmäßigkeiten auf, die mit dem Verschwinden unseres Pakets zusammenhängen könnten.

Vergleicht eure neuen Erkenntnisse gerne auch mit den Bildern vom Flughafen, die ich euch gestern geschickt habe.

Könnt ihr herausfinden, welche Person wir uns als Nächstes genauer anschauen sollten?

Viel Erfolg bei euren Ermittlungen!

Liebe Grüße\\
Hannah`,
    attachments: [],
  },
  {
    id: "northpole-website-tip",
    subject: "Die Website von Northpole Global",
    sender: "Hannah Metz",
    body: `Hallo ihr Lieben,

bei meinen weiteren Nachforschungen bin ich auf die Website von Northpole Global gestoßen. Das Unternehmen ist für die Organisation der internationalen Weihnachtstransporte verantwortlich und damit auch für den Transport unseres verschwundenen Pakets.

Die Website könnt ihr über das Internet-Programm unter folgender Adresse aufrufen:

**www.northpole-global.com**

Schaut euch die Seite einmal in Ruhe an. Lest euch auch die Pressemitteilung und die dazugehörigen Kommentare durch. Vielleicht stoßt ihr dabei auf interessante Personen oder Zusammenhänge, die uns bei unseren Ermittlungen weiterhelfen.

Viel Erfolg!

Liebe Grüße\\
Hannah`,
    attachments: [],
  },
  {
    id: "freddy-statement-mail",
    subject: "Freddy hat eine Aussage gemacht",
    sender: "Hannah Metz",
    body: `Liebe Familie,

es scheint, als würden inzwischen alle Spuren zu Freddy Fliegerich führen. Die Hinweise verdichten sich und langsam wird es wirklich spannend!

Ich habe die Gelegenheit beim Schopf gepackt und Freddy zur Rede gestellt. Nach einigem Hin und Her konnte ich ihn schließlich zu einer Aussage bewegen.

Was er zu sagen hat, solltet ihr euch unbedingt selbst anhören. Ich habe die Aufnahme für euch im Ordner **Freddy Backup** hinterlegt.

Liebe Weihnachtsgrüße\x20\x20
Eure Hannah`,
    attachments: [],
  },
  {
    id: "airport-interview",
    subject: "Befragungen am Flughafen",
    sender: "Hannah Metz",
    body: `Liebe Familie,

das Ganze wird immer seltsamer … Ich habe mich für euch auf den Weg zum Flughafen gemacht und dort mit einigen Mitarbeiter\\*innen gesprochen. Leider werfen die Gespräche mehr Fragen auf, als sie Antworten liefern – irgendetwas scheint hier ganz und gar nicht zu stimmen.

Ich habe die Befragungen für euch zusammengestellt und in den entsprechenden Ordnern abgelegt. Schaut sie euch in Ruhe an.  
Wir müssen unbedingt herausfinden, was hier vor sich geht. Ich habe ein ungutes Gefühl …

Viel Erfolg beim Ermitteln!`,
    attachments: [],
  },
  {
    id: "bank-statements",
    subject: "Zwei Kontoauszüge für den Vergleich",
    sender: "Hannah Metz",
    body: `Hallo ihr Lieben,

ich konnte inzwischen die Kontoauszüge von Freddy Fliegerich und Niko Klaus beschaffen. Diese findet ihr im Programm „Money Flow“.

Schaut euch die beiden Kontoauszüge einmal genauer an. Besonders interessant sind die Kontobewegungen rund um den 29. November, also den Tag, an dem unser Paket verschwunden ist.

Sind euch ungewöhnliche Buchungen aufgefallen? Könnte einer der beiden ein finanzielles Motiv gehabt haben, ein Weihnachtspaket zu stehlen?

Vergleicht die beiden Kontoauszüge und haltet eure Erkenntnisse wie gewohnt in Sherlock 95 fest.

Viel Erfolg bei euren Ermittlungen!

Liebe Grüße

Hannah`,
    attachments: [],
  },
  {
    id: "northpole-podcast-info",
    subject: "Wie kommen die Pakete über den Atlantik?",
    sender: "Hannah Metz",
    body: `Hallo liebe Familie,

die Fluginfos sind bereits angefragt. Am Flughafen haben sie momentan allerdings viel zu tun, daher dauert es noch ein wenig. Ich hoffe, dass ich morgen mehr berichten kann.

In der Zwischenzeit habe ich schon einen interessanten Podcast über die Fluggesellschaft gefunden.

Wir hören voneinander!

Liebe Grüße\\
Hannah`,
    attachments: [],
  },
  {
    id: "hannah-loading-lists",
    subject: "Die Ladungslisten sind da",
    sender: "Hannah Metz",
    body: `Liebe Familie,

ich habe die Ladungslisten angefordert. Sie liegen inzwischen im Ordner für euch bereit.

Vielleicht könnt ihr anhand der Listen nachvollziehen, wo das Paket auf seinem Weg verloren gegangen sein muss.

Gebt eure Vermutung anschließend bitte in Sherlock 95 ein.

Ich bin gespannt, ob wir dem Rätsel damit ein Stück näherkommen!

Liebe Grüße\x20\x20
Hannah`,
    attachments: [],
  },
  {
    id: "hannah-case-start",
    subject: "Ein Weihnachtspaket ist verschwunden",
    sender: "Hannah Metz",
    body: `Meine liebste Familie,

ich brauche dringend eure Hilfe!

Ein schreckliches Weihnachtsverbrechen ist geschehen: Mein Weihnachtspaket, das eigentlich für euch bestimmt war, ist spurlos verschwunden!

Als eure Auftraggeberin fordere ich euch hiermit offiziell auf, die Ermittlungen aufzunehmen. Ich zähle auf eure detektivischen Fähigkeiten, euren Spürsinn und natürlich euren unerschütterlichen Familienzusammenhalt.

Aber Vorsicht! Diese Mission ist streng geheim und nicht jeder darf an die Ermittlungsakte.

Um Zugang zu den entscheidenden Hinweisen zu erhalten, müsst ihr zunächst ein Passwort knacken.

Findet die Anfangsbuchstaben aller Namen der Familie und bringt sie in die richtige Reihenfolge – und zwar chronologisch nach dem Alter, beginnend mit der ältesten Person bis hin zur jüngsten.

Setzt anschließend alle Anfangsbuchstaben zusammen. Das Ergebnis ist euer geheimes Passwort für den Sherlog 95-Zugang.

Erst wenn ihr das richtige Passwort gefunden habt, könnt ihr eure Ermittlungen fortsetzen und euch auf die Suche nach meinem verschwundenen Weihnachtspaket machen.

Die Zeit läuft, meine Lieben! Weihnachten wartet nicht!

Ich vertraue auf euch.

Mit Weihnachtsgrüßen  
Eure Hannah`,
    openProgram: "sherlock95",
    attachments: [],
  },
];

export const programs = [
  { key: "address-search", label: "Adresssuche", icon: "/icons/Agent.png", program: AddressSearchProgram },
  { key: "camera", label: "Kamera-Archiv", icon: "/icons/Painting.png", program: CameraProgram },
  { key: "folders", label: "Ordner", icon: "/icons/Folder.png", program: FolderProgram },
  { key: "internet", label: "Internet", icon: "/icons/Network.png", program: InternetProgram },
  {
    key: "email",
    label: "E-Mail",
    icon: "/icons/Mailbox.png",
    program: EmailProgram,
  },
  {
    key: "sherlock95",
    label: "Sherlock 95",
    icon: "/icons/Agent.png",
    program: DetectiveProgram,
  },
  {
    key: "bank",
    label: "Money Flow",
    icon: "/icons/MasterCard.png",
    program: BankingProgram,
  },
  {
    key: "decryptor",
    label: "Entschlüsselung",
    icon: "/icons/Drive2.png",
    program: DecryptorProgram,
  },
  { key: "quiz", label: "Befragung", icon: "/icons/Notepad document.png", program: QuizProgram },
  {
    key: "chat",
    label: "Spionhandy",
    icon: "/icons/Spionhandy.png",
    program: SpyPhoneProgram,
  },
  {
    key: "audio-player",
    label: "MediaPlayer",
    icon: "/icons/Drive2.png",
    program: PodcastProgram,
  },
];
