import { useState } from "react";
import { spyPhoneMessages, spyPhonePassword } from "../data/spyPhone";

export default function SpyPhoneProgram({ game }) {
  const [unlocked, setUnlocked] = useState(false);
  const [incorrect, setIncorrect] = useState(false);
  const archiveReady = game.availableDays.includes(17);

  function unlock(event) {
    event.preventDefault();
    const pin = new FormData(event.currentTarget).get("pin").trim();
    const correct = pin === spyPhonePassword;
    if (correct && archiveReady) game.dismissBadge("archives", "chat");
    setUnlocked(correct);
    setIncorrect(!correct);
  }

  if (archiveReady && unlocked) {
    return (
      <section aria-label="Chatarchiv" className="flex min-w-0 flex-1 flex-col self-stretch">
        <div className="sticky top-0 z-10 flex justify-end bg-white px-2 py-1">
          <button
            type="button"
            className="material-out active:material-in px-2 py-1 text-base text-black"
            onClick={() => setUnlocked(false)}
          >
            Archiv sperren
          </button>
        </div>
        <ol className="mx-auto flex w-full flex-1 flex-col gap-4 p-3 sm:p-4">
          {spyPhoneMessages.map(({ id, time, sender, text }) => {
            const fromWalter = sender === "Walter Winter";
            return (
              <li key={id} className={`flex min-w-0 items-start ${fromWalter ? "justify-start" : "justify-end"}`}>
                <div className={`material-out min-w-0 max-w-[90%] px-3 py-2 text-xl leading-snug [overflow-wrap:anywhere] ${fromWalter ? "[--color-mid:#d4ebd6]" : "[--color-mid:#e6e6e6]"}`}>
                  <p className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 border-b border-mid-dark pb-1 text-primary">
                    <strong>{sender}</strong>
                    <span className="text-base text-[#46544a]">{time}</span>
                  </p>
                  <p>{text}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="material-in px-2 py-1 text-sm text-dark">Schreibgeschütztes Archiv</p>
      </section>
    );
  }

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <h2 className="text-3xl">Spionhandy · Chatarchiv</h2>
      {!archiveReady ? (
        <p>Das Chatarchiv wird noch vorbereitet und steht ab Tag 17 bereit.</p>
      ) : (
        <form className="flex flex-col gap-2" onSubmit={unlock}>
          <label className="flex flex-col gap-1">
            PIN aus Walters Notizzettel
            <input
              name="pin"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              required
              className="material-in max-w-48 p-2"
            />
          </label>
          <button type="submit" className="material-out active:material-in self-start px-3 py-1">
            Entsperren
          </button>
          {incorrect && <p role="status">Die PIN stimmt nicht.</p>}
        </form>
      )}
    </section>
  );
}
