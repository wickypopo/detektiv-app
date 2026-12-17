import { useEffect, useRef, useState } from "react";
import { contacts, deliveryQuestion } from "../data/delivery";

export default function TelephoneProgram({ game }) {
  const [contact, setContact] = useState(null);
  const [dialing, setDialing] = useState(false);
  const timer = useRef(null);
  const display = useRef(null);
  const complete = game.solvedDays.includes(23);

  useEffect(() => () => clearTimeout(timer.current), []);

  function call(person) {
    display.current?.scrollIntoView({ block: "nearest" });
    setContact(person);
    setDialing(true);
    timer.current = setTimeout(() => {
      setDialing(false);
      if (!complete) game.solve(23, person.key);
    }, 1600);
  }

  function hangUp() {
    clearTimeout(timer.current);
    setContact(null);
    setDialing(false);
  }

  return (
    <section className="min-w-0 flex-1 overflow-auto bg-mid p-3 sm:p-5">
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        <header className="flex items-center gap-3">
          <img src="/icons/Telefon.svg" alt="" className="size-12" />
          <h2 className="text-xl sm:text-2xl">{deliveryQuestion}</h2>
        </header>
        <div className="grid gap-3 sm:grid-cols-[14rem_1fr]">
          <div className="flex min-w-0 flex-col gap-2 sm:col-start-2 sm:row-start-1">
            <div ref={display} className="material-in bg-[#102c26]! p-3 font-mono text-lg text-green-200" role="status">
              {contact ? contact.name : "Bereit"}
              {dialing && <span className="motion-safe:animate-pulse"> · Ruft an …</span>}
              {contact && !dialing && " · Verbunden"}
            </div>
            <div className="material-in flex-1 bg-white! p-4 text-xl" aria-live="polite">
              {!contact ? "Wählt einen Namen im Telefonbuch, um anzurufen." : dialing ? (
                <div className="flex min-h-20 items-center justify-center gap-3">
                  <img className="size-10 motion-safe:animate-bounce" src="/icons/Telefon.svg" alt="" />
                  <span>Es klingelt …</span>
                </div>
              ) : <blockquote>{contact.reply}</blockquote>}
            </div>
            {contact && (
              <button onClick={hangUp} className="material-out active:material-in self-end px-5 py-2 text-xl">
                <span className="mr-2 text-red-800" aria-hidden="true">■</span>Auflegen
              </button>
            )}
          </div>
          <div className="material-in flex flex-col gap-1 p-2 sm:col-start-1 sm:row-start-1">
            <h3 className="bg-primary px-2 py-1 text-white">Telefonbuch</h3>
            {contacts.map((person) => (
              <button
                key={person.key}
                disabled={!!contact}
                onClick={() => call(person)}
                className={`flex items-center gap-2 px-3 py-2 text-left text-xl ${contact === person ? "material-in" : "material-out active:material-in disabled:text-neutral-600"}`}
              >
                <img src="/icons/Telefon.svg" alt="" className="size-5" />
                {person.name}
              </button>
            ))}
          </div>
        </div>
        {complete && <p role="status" className="material-in p-2 text-lg">✓ Tag 23 gelöst. Niko bringt euch das Paket!</p>}
        {game.saveFailed && <p role="alert">Der Spielstand konnte nicht gespeichert werden.</p>}
      </div>
    </section>
  );
}
