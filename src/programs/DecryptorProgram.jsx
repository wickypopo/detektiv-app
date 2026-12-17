import { useRef, useState } from "react";
import { decryptionSteps, encodedMessage, shiftLetters } from "../data/schoolInvestigation";

const button = "material-out active:material-in px-4 py-2 text-xl focus-visible:outline-2 focus-visible:outline-dotted disabled:text-mid-dark";
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
// Keep the in-game buttons usable when the browser blocks clipboard access.
let copiedLetter = "";

export function CipherFile({ text }) {
  const [notice, setNotice] = useState("");

  async function copy() {
    copiedLetter = text;
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Kopiert. Öffne jetzt Decryption.exe.");
    } catch {
      setNotice("Im Spiel kopiert. Klicke in Decryption.exe auf „Einfügen“.");
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <button className={button} onClick={copy}>Kopieren</button>
        <span role="status" className="text-lg">{notice}</span>
      </div>
      <p className="select-text whitespace-pre-wrap font-mono text-lg" onCopy={() => { copiedLetter = ""; setNotice("Öffne jetzt Decryption.exe."); }}>{text}</p>
    </div>
  );
}

export default function DecryptorProgram() {
  const [text, setText] = useState("");
  const [offset, setOffset] = useState(0);
  const [notice, setNotice] = useState("");
  const input = useRef(null);
  const controls = useRef(null);
  const matches = text.trim().replace(/\s+/g, " ") === encodedMessage;
  const solved = matches && offset === decryptionSteps;

  function insert(value) {
    if (!value.trim()) {
      setNotice("Die Zwischenablage ist leer.");
      return;
    }
    setText(value);
    setOffset(0);
    setNotice("");
    requestAnimationFrame(() => controls.current?.focus());
  }

  async function paste() {
    if (copiedLetter) return insert(copiedLetter);
    try {
      insert(await navigator.clipboard.readText());
    } catch {
      input.current?.focus();
      setNotice("Füge den Brief mit Strg+V oder über das Kontextmenü ein.");
    }
  }

  function move(step) {
    setOffset((current) => (current + step + 26) % 26);
  }

  return (
    <section
      className="min-w-0 flex-1 overflow-auto bg-mid p-3 sm:p-5"
      onKeyDown={(event) => {
        if (!text || event.target === input.current || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="cipher-input">Geheimtext</label>
          <button className={button} onClick={paste}>Einfügen</button>
        </div>
        <textarea
          ref={input}
          id="cipher-input"
          rows={3}
          className="material-in w-full resize-y bg-white! p-3 font-mono text-base"
          placeholder="Kopiere den Brief aus Walters Ordner und füge ihn hier mit Strg+V ein."
          value={text}
          onPaste={(event) => {
            event.preventDefault();
            insert(event.clipboardData.getData("text/plain"));
          }}
          onChange={(event) => {
            setText(event.target.value);
            setOffset(0);
            setNotice("");
          }}
        />
        <fieldset className="min-w-0 border-2 [border-style:groove] border-mid-dark px-2 pb-3">
          <legend className="px-2 text-xl">Buchstaben verschieben</legend>
          <div className="material-in my-2 bg-dark! p-2 text-center font-mono text-[clamp(11px,3.8vw,22px)] tracking-wide">
            <div className="text-white">{alphabet}</div>
            <div className="text-green-300">{shiftLetters(alphabet, offset)}</div>
          </div>
          <div ref={controls} tabIndex={-1} className="flex flex-wrap items-center justify-center gap-2 focus:outline-dotted">
            <button disabled={!text} className={button} onClick={() => move(-1)}>◀ Links</button>
            <span className="material-in min-w-14 px-2 py-1 text-center font-mono text-lg">{offset > 13 ? offset - 26 : offset}</span>
            <button disabled={!text} className={button} onClick={() => move(1)}>Rechts ▶</button>
          </div>
        </fieldset>
        <p role="status" className={solved ? "bg-primary p-2 text-xl text-white" : "material-in p-2 text-lg"}>
          {notice || (solved ? "✓ Nachricht entschlüsselt! Beantworte jetzt die Frage in Sherlock 95."
            : !text ? "Bereit zum Einfügen."
            : !matches ? "Prüfe, ob du den vollständigen Brief kopiert hast."
            : "Benutze die Schaltflächen oder die Pfeiltasten ← und →.")}
        </p>
        <div className="material-in min-h-28 bg-white! p-3 font-mono text-lg whitespace-pre-wrap break-words" aria-label="Vorschau">
          {text ? shiftLetters(text, offset) : "Noch keine Nachricht."}
        </div>
      </div>
    </section>
  );
}
