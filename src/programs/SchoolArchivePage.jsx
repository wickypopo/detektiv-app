import { useState } from "react";
import { schoolArchive } from "../data/schoolInvestigation";
import { answerMatches } from "../game/progress";

export default function SchoolArchivePage() {
  const [found, setFound] = useState(null);

  function request(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const school = form.get("school");
    const className = form.get("className").replace(/\s/g, "");
    setFound(answerMatches(schoolArchive.school, school) && answerMatches(schoolArchive.className, className));
  }

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <h2 className="bg-primary px-3 py-2 text-3xl text-white">Schulakte.de</h2>
      <form onSubmit={request} className="flex flex-col gap-2">
        <label className="flex flex-col gap-1">
          Schule
          <input name="school" required className="material-in p-2" />
        </label>
        <label className="flex flex-col gap-1">
          Klasse
          <input name="className" required className="material-in p-2" />
        </label>
        <button type="submit" className="material-out active:material-in self-start px-3 py-1">
          Schulakte anfordern
        </button>
      </form>
      {found === false && <p role="status">Keine Akte gefunden. Prüfe Schule und Klasse im Schulnachweis.</p>}
      {found && (
        <article className="material-in flex flex-col gap-2 bg-white p-3" aria-label="Schulakte">
          <h3 className="text-2xl">Schulakte · Walter Winter</h3>
          <p>{schoolArchive.school} · Klasse {schoolArchive.className}</p>
          <p>Klassenliste (Auszug): Walter Winter und {schoolArchive.formerClassmate}.</p>
          <p>Vermerk zum Schulfest: Walter änderte nach dem Fest die Ausgabeliste für die Geschenkpakete und unterschrieb sie. Peter hatte eine Kopie der ursprünglichen Liste und gab sie bei der Besprechung ab.</p>
        </article>
      )}
    </section>
  );
}
