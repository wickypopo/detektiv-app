import { useEffect, useRef, useState } from "react";

export default function Modal({ app, game, minimized, onMinimize, onClose, onFinish, onOpenProgram, onPlayAudio }) {
  const [maximized, setMaximized] = useState(false);
  const windowRef = useRef(null);
  const Program = app.program;

  useEffect(() => {
    if (!minimized) windowRef.current?.focus();
  }, [minimized]);

  return (
    <div
      role="dialog"
      aria-label={app.label}
      ref={windowRef}
      tabIndex={-1}
      hidden={minimized}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
      className={`material-out absolute z-10 flex min-h-0 flex-col p-1 outline-none sm:p-2 ${minimized ? "hidden" : ""} ${maximized ? "inset-0" : "inset-1 sm:inset-5"}`}
    >
      <div className="flex items-center justify-between gap-2 bg-primary p-2">
        <div className="flex min-w-0 items-center gap-2">
          <img src={app.icon} alt="" className="size-6 shrink-0 sm:size-8" />
          <span className="truncate text-xl leading-none text-white sm:text-2xl">{app.label}</span>
        </div>
        <div className="flex shrink-0 gap-1">
          <button type="button" aria-label="Fenster minimieren" onClick={onMinimize} className="material-out active:material-in size-8 p-2">
            <img src="/icons/small/Minimize.png" alt="" />
          </button>
          <button
            type="button"
            aria-label={maximized ? "Fenstergröße wiederherstellen" : "Fenster maximieren"}
            onClick={() => setMaximized((value) => !value)}
            className="material-out active:material-in size-8 p-2"
          >
            <img src="/icons/small/Maximise.png" alt="" />
          </button>
          <button type="button" aria-label="Fenster schließen" onClick={onClose} className="material-out active:material-in size-8 p-2">
            <img src="/icons/small/Close.png" alt="" />
          </button>
        </div>
      </div>
      <div className="material-in mt-1 flex min-h-0 min-w-0 flex-1 overflow-auto bg-white p-1 text-xl sm:text-2xl">
        <Program game={game} onFinish={onFinish} onOpenProgram={onOpenProgram} onPlayAudio={onPlayAudio} />
      </div>
    </div>
  );
}
