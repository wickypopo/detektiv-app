import { useState } from "react";

const frames = [
  {
    time: "16:46:12",
    people: [{ name: "Walter Winter", position: "left-[24%]", tint: "bg-slate-500" }],
  },
  {
    time: "16:48:27",
    people: [
      { name: "Walter Winter", position: "left-[24%]", tint: "bg-slate-500" },
      { name: "Besucherausweis NK-04", position: "left-[62%]", tint: "bg-stone-400" },
    ],
  },
];

export default function CameraProgram() {
  const [index, setIndex] = useState(0);
  const frame = frames[index];

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <h2 className="text-3xl">Kamera-Archiv · Halle B</h2>
      <div className="relative min-h-52 overflow-hidden bg-zinc-900 text-white">
        <p className="relative z-10 px-3 pt-2 text-lg">29.11. · {frame.time} · CAM B-02</p>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 border-t border-zinc-500 bg-zinc-800" />
        {frame.people.map(({ name, position, tint }) => (
          <div key={name} className={`absolute top-1/3 flex flex-col items-center ${position}`}>
            <div aria-hidden="true" className="flex flex-col items-center">
              <div className={`size-6 rounded-full ${tint}`} />
              <div className={`h-14 w-10 rounded-t-lg ${tint}`} />
            </div>
          </div>
        ))}
      </div>
      <p aria-live="polite">Schematisches Standbild: {frame.people.map(({ name }) => name).join(" · ")}</p>
      <div className="flex flex-wrap gap-2">
        {frames.map(({ time }, frameIndex) => (
          <button
            key={time}
            type="button"
            aria-pressed={index === frameIndex}
            className="material-out active:material-in px-3 aria-pressed:material-in"
            onClick={() => setIndex(frameIndex)}
          >
            Standbild {frameIndex + 1}
          </button>
        ))}
      </div>
    </section>
  );
}
