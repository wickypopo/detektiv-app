import { useState } from "react";

export default function AddressSearchProgram({ game }) {
  const [incorrect, setIncorrect] = useState(false);
  const complete = game.solvedDays.includes(23);

  function submit(event) {
    event.preventDefault();
    const address = new FormData(event.currentTarget).get("address");
    setIncorrect(!game.solve(23, address));
  }

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <h2 className="text-3xl">Adresssuche · Depotnetz Weston</h2>
      {complete ? (
        <p role="status">Depot gefunden. Die Adresse wurde an Hannah weitergegeben.</p>
      ) : (
        <form className="flex flex-col gap-3" onSubmit={submit}>
          <label className="flex flex-col gap-1">
            Straße und Hausnummer
            <input name="address" required className="material-in max-w-md p-2" />
          </label>
          <button type="submit" className="material-out active:material-in self-start px-3 py-1">
            Adresse prüfen
          </button>
          {incorrect && (
            <p role="status">Die Adresse passt nicht. Vergleiche die Kennung aus Nikos Bericht mit dem Depotverzeichnis.</p>
          )}
        </form>
      )}
      {game.saveFailed && <p role="alert">Der Spielstand konnte nicht gespeichert werden.</p>}
    </section>
  );
}
