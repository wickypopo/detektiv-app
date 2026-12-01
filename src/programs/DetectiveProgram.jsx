import { useEffect, useState } from "react";
import { path } from "../data/data";
import { answerFeedback, playableDays } from "../game/progress";

const accessKey = "detektiv-app.sherlock95-unlocked";

export default function DetectiveProgram({ game }) {
  const [autoLogin] = useState(() => localStorage.getItem(accessKey) === "true");
  const [unlocked, setUnlocked] = useState(false);
  const [maskLength, setMaskLength] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [accessError, setAccessError] = useState("");
  const [day, setDay] = useState(null);
  const [result, setResult] = useState(null);
  const task = game.availableDays.includes(day) ? path[day] : null;

  useEffect(() => {
    if (!autoLogin) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = window.setTimeout(() => setUnlocked(true), 0);
      return () => window.clearTimeout(timer);
    }

    const maskSize = 6;
    const timers = Array.from({ length: maskSize }, (_, index) =>
      window.setTimeout(() => setMaskLength(index + 1), index * 200),
    );
    timers.push(window.setTimeout(() => setUnlocked(true), maskSize * 200));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [autoLogin]);

  function unlock(event) {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get("password");
    if (password.trim().toUpperCase() !== path[1].answer) {
      event.currentTarget.reset();
      setTypedLength(0);
      setAccessError("Das Passwort stimmt noch nicht. Schau in Hannahs E-Mail nach dem Hinweis.");
      return;
    }

    try {
      localStorage.setItem(accessKey, "true");
    } catch {
      setAccessError("Die Freischaltung konnte nicht gespeichert werden.");
      return;
    }
    game.solve(1, password);
    setUnlocked(true);
  }

  if (!unlocked) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-6">
        <form
          onSubmit={unlock}
          autoComplete="off"
          className="flex w-full max-w-80 flex-col gap-2"
        >
          <div className="material-in relative flex h-11 w-full items-center justify-center">
            {!autoLogin && (
              <input
                id="sherlock-password"
                name="password"
                type="password"
                required
                onInput={(event) => {
                  setTypedLength(event.currentTarget.value.length);
                  setAccessError("");
                }}
                className="absolute inset-0 w-full cursor-text bg-transparent text-transparent caret-transparent outline-none selection:bg-transparent selection:text-transparent focus-visible:outline-1 focus-visible:-outline-offset-4 focus-visible:outline-dotted focus-visible:outline-black"
              />
            )}
            <span aria-hidden="true" className="pointer-events-none -mb-6 max-w-full overflow-hidden whitespace-nowrap font-w95 text-4xl leading-none">
              {"*".repeat(autoLogin ? maskLength : typedLength)}
            </span>
          </div>
          <div className="flex w-full justify-between gap-2">
            {autoLogin ? (
              <span aria-hidden="true">Passwort eingeben</span>
            ) : (
              <label htmlFor="sherlock-password">Passwort eingeben</label>
            )}
            <button type="submit" disabled={autoLogin} className="text-white px-4 primary-out active:primary-in">
              Login
            </button>
          </div>
          {!autoLogin && accessError && <p role="alert" className="text-red-700">{accessError}</p>}
        </form>
      </div>
    );
  }

  function submit(event) {
    event.preventDefault();
    const answer = new FormData(event.currentTarget).get("answer");
    setResult(
      game.solve(day, answer)
        ? { correct: true, message: "Richtig! Aufgabe gelöst." }
        : {
            correct: false,
            message: /passwort/i.test(task.question)
              ? "Prüfe das Passwort noch einmal Zeichen für Zeichen."
              : answerFeedback(task.answer, answer),
          },
    );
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
          {task.task && <p>{task.task}</p>}
          {day === 1 || task.programOnly ? (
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
            <p role="status" className={result.correct ? "text-green-700" : "text-red-700"}>
              {result.message}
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
            <span>Tag {number}</span>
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
