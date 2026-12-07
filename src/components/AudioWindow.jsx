import { useEffect, useRef } from "react";
import Win95Audio from "./Audio";

export default function AudioWindow({ audio, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => {
      dialog.close();
      audio.trigger.focus();
    };
  }, [audio]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={audio.label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="material-out fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-lg p-1 text-black backdrop:bg-black/15"
    >
      <header className="flex items-center gap-2 bg-primary p-2 text-white">
        <img src="/icons/Volume Wave.png" alt="" className="size-6 shrink-0" />
        <h2 className="min-w-0 flex-1 truncate text-xl">{audio.label}</h2>
        <button type="button" aria-label="Player schließen" onClick={onClose} className="material-out active:material-in size-8 shrink-0 p-2">
          <img src="/icons/small/Close.png" alt="" />
        </button>
      </header>
      <div className="p-3 sm:p-4">
        <Win95Audio src={audio.src} label={audio.label} autoPlay />
      </div>
    </dialog>
  );
}
