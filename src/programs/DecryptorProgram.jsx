import { useState } from "react";
import { encodedMessage, shiftLetters } from "../data/schoolInvestigation";

export default function DecryptorProgram() {
  const [offset, setOffset] = useState(0);

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <h2 className="text-3xl">Buchstaben verschieben</h2>
      <p>Jeder Buchstabe von A bis Z wird im Alphabet verschoben. Sonderzeichen bleiben stehen.</p>
      <p className="material-in break-words p-2">{encodedMessage}</p>
      <label className="flex flex-wrap items-center gap-2">
        Verschiebung
        <select className="material-in bg-white p-2" value={offset} onChange={(event) => setOffset(Number(event.target.value))}>
          <option value={0}>0</option>
          {Array.from({ length: 25 }, (_, index) => index + 1).map((steps) => (
            <option key={steps} value={-steps}>{steps} nach links</option>
          ))}
        </select>
      </label>
      <output className="material-in break-words bg-white p-2" aria-label="Entschlüsselung">
        {shiftLetters(encodedMessage, offset)}
      </output>
    </section>
  );
}
