import { useState } from "react";

export default function FamilyGame({ family, solvedDays }) {
  const [copied, setCopied] = useState(false);

  async function copyInvite() {
    try {
      await navigator.clipboard.writeText(family.invite);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <aside aria-label="Familien-Spielstand" className="material-out flex flex-wrap items-center gap-2 p-2 text-sm sm:text-base">
      {family.room ? (
        <>
          <span role="status">{family.connected ? "Familien-Spielstand" : "Verbinde mit Familien-Spielstand …"}</span>
          <input
            aria-label="Einladungslink"
            className="material-in min-w-0 flex-1 basis-36 bg-white px-2 py-1"
            value={family.invite}
            readOnly
            onFocus={(event) => event.currentTarget.select()}
          />
          <button type="button" className="material-out active:material-in px-2 py-1" onClick={copyInvite}>
            {copied ? "Link kopiert" : "Link kopieren"}
          </button>
          <button type="button" className="material-out active:material-in px-2 py-1" onClick={() => {
            setCopied(false);
            family.leave();
          }}>
            Verlassen
          </button>
        </>
      ) : (
        <button type="button" className="material-out active:material-in px-2 py-1" disabled={family.creating} onClick={() => family.create(solvedDays)}>
          {family.creating ? "Erstelle Spielstand …" : "Familien-Spielstand erstellen"}
        </button>
      )}
      {family.error && <p role="status" className="basis-full text-red-800">{family.error}</p>}
    </aside>
  );
}
