import { useEffect, useRef } from "react";

export default function CaseFinale({ saveFailed, onDismiss }) {
  const windowRef = useRef(null);
  useEffect(() => {
    const dialog = windowRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={windowRef}
      aria-labelledby="finale-title"
      onCancel={onDismiss}
      className="material-out m-auto w-[min(28rem,92vw)] p-1 font-w95 backdrop:bg-black/20"
    >
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {Array.from({ length: 60 }, (_, i) => (
          <span key={i} className="case-snow absolute text-white" style={{
            left: (i * 37) % 100 + "%",
            top: (i * 43) % 100 + "%",
            fontSize: 10 + (i * 7) % 16,
            animationDuration: 7 + i % 8 + "s",
            animationDelay: -(i * 3.7) + "s",
          }}>{i % 3 ? "•" : "❄"}</span>
        ))}
      </div>
      <header className="flex items-center gap-2 bg-primary p-1 pl-2 text-xl text-white">
        <img src="/icons/Agent.png" className="size-5" alt="" />
        <span className="flex-1">Sherlock 95</span>
        <button className="material-out active:material-in size-8 p-2" aria-label="Fenster schließen" onClick={onDismiss}>
          <img alt="" src="/icons/small/Close.png" />
        </button>
      </header>
      <div className="relative flex flex-col items-center gap-3 bg-mid p-5 text-center text-xl">
        <svg viewBox="0 0 36 32" width="90" shapeRendering="crispEdges" aria-hidden="true">
          <path fill="#920000" d="M5 13h26v18H5zM3 9h30v6H3z" />
          <path fill="#ed2024" d="M6 16h21v13H6zM4 10h25v4H4z" />
          <path fill="#ffce00" d="M15 9h6v22h-6zM9 3h6v2h2v4h-6V7H9zM21 3h6v4h-2v2h-6V5h2z" />
          <path fill="#fff898" d="M15 10h2v19h-2zM9 3h6v2H9zM21 3h6v2h-6z" />
          <path fill="#fff" d="M3 0h1v5H3zM1 2h5v1H1zM32 20h1v5h-1zM30 22h5v1h-5z" />
        </svg>
        <h2 id="finale-title" className="text-3xl font-bold text-primary">Fall erfolgreich gelöst!</h2>
        <p>Ihr habt das verschwundene Weihnachtspaket gefunden. Niko Klaus ist schon auf dem Weg zu euch!</p>
        <p>Frohe Weihnachten, liebes Detektivteam!</p>
        {saveFailed && <p role="alert">Der Spielstand konnte nicht gespeichert werden.</p>}
        <button onClick={onDismiss} className="material-out active:material-in mt-1 min-w-28 px-5 py-2">OK</button>
      </div>
    </dialog>
  );
}
