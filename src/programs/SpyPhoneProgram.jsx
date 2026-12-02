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

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <h2 className="text-3xl">Spionhandy · Chatarchiv</h2>
      {!archiveReady ? (
        <p>Das Chatarchiv wird noch vorbereitet und steht ab Tag 17 bereit.</p>
      ) : unlocked ? (
        <>
          <button
            type="button"
            className="material-out active:material-in self-start px-3"
            onClick={() => setUnlocked(false)}
          >
            Archiv sperren
          </button>
          <ol className="flex flex-col gap-2">
            {spyPhoneMessages.map(({ id, time, sender, text }) => (
              <li key={id} className="material-in bg-white p-3">
                <p className="font-semibold">{sender}</p>
                <p className="text-base text-mid-dark">{time}</p>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </>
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
