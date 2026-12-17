import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import record from "../data/walter-schulakte.md?raw";
import { useState } from "react";
import { schoolArchive } from "../data/schoolInvestigation";
import { answerMatches } from "../game/progress";

export default function SchoolArchivePage() {
  const [found, setFound] = useState(null);

  function request(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const school = form.get("school");
    const person = form.get("person");
    setFound(answerMatches(schoolArchive.school, school) && answerMatches(schoolArchive.person, person));
  }

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <h2 className="bg-primary px-3 py-2 text-3xl text-white">Schulakte.de</h2>
      <form onSubmit={request} onChange={() => setFound(null)} className="flex flex-col gap-2">
        <label className="flex flex-col gap-1">
          Schule
          <input name="school" required className="material-in bg-white! min-w-0 p-2" />
        </label>
        <label className="flex flex-col gap-1">
          Person
          <input name="person" required className="material-in bg-white! min-w-0 p-2" />
        </label>
        <button type="submit" className="material-out active:material-in self-start px-3 py-1">
          Schulakte anfordern
        </button>
      </form>
      {found === false && <p role="status">Keine Akte gefunden. Prüfe den Schulnamen und den vollständigen Namen in Walters Lebenslauf.</p>}
      {found && (
        <article
          className="document-body material-in min-w-0 bg-white! p-4 text-base [overflow-wrap:anywhere] sm:p-6 sm:text-lg"
          aria-label="Schulakte"
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
            table: ({ children }) => (
              <div className="overflow-x-auto">
                <table className="w-full min-w-96 border-collapse text-left [&_th]:bg-mid [&_th]:p-2 [&_td]:border [&_td]:p-2 [&_td]:align-top">
                  {children}
                </table>
              </div>
            ),
          }}>
            {record}
          </ReactMarkdown>
        </article>
      )}
    </section>
  );
}
