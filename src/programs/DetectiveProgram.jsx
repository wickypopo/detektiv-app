import { useState } from "react";
import { path } from "../data/data";
import { answerFeedback, answerMatches, playableDays } from "../game/progress";

export default function DetectiveProgram({ game }) {
  const [day, setDay] = useState(null);
  const [result, setResult] = useState(null);
  const task = game.availableDays.includes(day) ? path[day] : null;
  const questions = task?.questions ?? (task ? [task] : []);

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const answers = questions.map((_, index) => form.get(`answer-${index}`));
    if (task.questions) {
      setResult(questions.map((question, index) => {
        const correct = answerMatches(question.answer, answers[index]);
        return { correct, message: correct ? "Richtig!" : answerFeedback(question.answer, answers[index]) };
      }));
      game.solve(day, answers);
      return;
    }
    checkAnswer(answers[0]);
  }

  function checkAnswer(answer) {
    setResult(
      game.solve(day, answer)
        ? { correct: true, message: task.helpChoice && answer === task.helpChoice ? task.helpFeedback : "Richtig! Aufgabe gelöst." }
        : {
            correct: false,
            message: task.choices
              ? task.incorrectChoiceFeedback ?? "Das war es noch nicht. Vergleiche die Ladungslisten noch einmal."
              : /passwort/i.test(task.question)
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
          {task.programOnly ? (
            <p>{game.solvedDays.includes(day) ? "Aufgabe abgeschlossen." : "Die Aufgabe ist noch offen."}</p>
          ) : task.choices ? (
            <fieldset className="flex flex-wrap gap-2">
              <legend className="mb-2">{task.question}</legend>
              {task.choices.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  className="material-out active:material-in px-3 py-1"
                  onClick={() => checkAnswer(choice)}
                >
                  {choice}
                </button>
              ))}
            </fieldset>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-3">
              {questions.map(({ question, choices }, index) => (
                <div key={question} className="flex flex-col gap-2">
                  {choices ? (
                    <fieldset className="material-in flex gap-4 bg-white p-3">
                      <legend className="px-1">{question}</legend>
                      {choices.map((choice) => (
                        <label key={choice} className="flex items-center gap-2">
                          <input type="radio" name={`answer-${index}`} value={choice} required />
                          {choice}
                        </label>
                      ))}
                    </fieldset>
                  ) : (
                    <label className="flex flex-col gap-2">
                      {question}
                      <input name={`answer-${index}`} required className="material-in p-2" />
                    </label>
                  )}
                  {Array.isArray(result) && (
                    <span role="status" className={result[index].correct ? "text-green-700" : "text-red-700"}>
                      {result[index].message}
                    </span>
                  )}
                </div>
              ))}
              <button type="submit" className="material-out active:material-in self-start px-3 py-1">
                {task.questions ? "Antworten prüfen" : "Antwort prüfen"}
              </button>
            </form>
          )}
          {result !== null && !Array.isArray(result) && (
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
