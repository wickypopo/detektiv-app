import { useState } from "react";
import { path } from "../data/data";
import { playableDays } from "../game/progress";

export default function DetectiveProgram({ game }) {
  const [day, setDay] = useState(null);
  const [result, setResult] = useState(null);
  const task = game.availableDays.includes(day) ? path[day] : null;

  function submit(event) {
    event.preventDefault();
    const answer = new FormData(event.currentTarget).get("answer");
    setResult(game.solve(day, answer));
  }

  return (
    <div className="flex flex-1 flex-col gap-3 p-6">
      {task ? (
        <>
          <button
            type="button"
            className="material-out active:material-in self-start px-3"
            onClick={() => {
              setDay(null);
              setResult(null);
            }}
          >
            Zurück
          </button>
          <h2 className="text-3xl font-semibold">{task.title}</h2>
          <p>{task.task}</p>
          {task.programOnly ? (
            <p>{game.solvedDays.includes(day) ? "Aufgabe abgeschlossen." : "Die Aufgabe ist noch offen."}</p>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-3">
              <label className="flex flex-col gap-2">
                {task.question}
                <input name="answer" required className="material-in p-2" />
              </label>
              <button type="submit" className="material-out active:material-in self-start px-3 py-1">
                Antwort prüfen
              </button>
            </form>
          )}
          {result !== null && (
            <p role="status" className={result ? "text-green-700" : "text-red-700"}>
              {result ? "Richtig! Aufgabe gelöst." : "Die Antwort stimmt noch nicht."}
            </p>
          )}
          {game.saveFailed && <p role="alert">Der Spielstand konnte nicht gespeichert werden.</p>}
        </>
      ) : (
        playableDays.map((number) => (
          <button
            type="button"
            key={number}
            disabled={!game.availableDays.includes(number)}
            onClick={() => setDay(number)}
            className="material-out active:material-in flex justify-between gap-2 p-2 text-left disabled:text-gray-600"
          >
            <span>Tag {number}: {path[number].title}</span>
            <span>
              {game.availableDays.includes(number)
                ? (game.solvedDays.includes(number) ? "Gelöst" : "Offen")
                : "Gesperrt"}
            </span>
          </button>
        ))
      )}
    </div>
  );
}
