import { useState } from "react";
import NewBadge from "../components/NewBadge";
import { path } from "../data/data";
import { answerFeedback, answerMatches, playableDays } from "../game/progress";

export default function DetectiveProgram({ game }) {
  const [day, setDay] = useState(null);
  const [result, setResult] = useState(null);
  const task = game.availableDays.includes(day) ? path[day] : null;
  const questions = task?.questions ?? (task ? [task] : []);
  const solved = game.solvedDays.includes(day);

  function submit(event) {
    event.preventDefault();
    checkForm(event.currentTarget, questions.length - 1);
  }

  function checkForm(formElement, indexToCheck) {
    const form = new FormData(formElement);
    const answers = questions.map((question, index) =>
      question.multiple
        ? form.getAll(`answer-${index}`).join(" und ")
        : form.get(`answer-${index}`),
    );
    if (task.questions) {
      const feedback = questions.map((question, index) => {
        const correct = answerMatches(question.answer, answers[index]);
        const message = question.multiple
          ? "Vergleiche die beiden Passagierlisten noch einmal und markiere alle passenden Namen."
          : answerFeedback(question.answer, answers[index]);
        return { correct, answer: answers[index], message: correct ? "Richtig!" : message };
      });
      if (task.checkQuestionsSeparately) {
        const checked = questions.map((_, index) =>
          index === indexToCheck ? feedback[index] : result?.[index],
        );
        setResult(checked);
        if (checked.every((entry, index) => entry?.correct && entry.answer === answers[index])) {
          game.solve(day, answers);
        }
      } else {
        setResult(feedback);
        game.solve(day, answers);
      }
      return;
    }
    checkAnswer(answers[0]);
  }

  function checkAnswer(answer) {
    setResult(
      game.solve(day, answer)
        ? {
            correct: true,
            message: task.helpChoice && answer === task.helpChoice
              ? task.helpFeedback
              : task.successFeedback ?? "Richtig! Aufgabe gelöst.",
          }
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
            <p>{solved ? "Aufgabe abgeschlossen." : "Die Aufgabe ist noch offen."}</p>
          ) : task.choices ? (
            <fieldset className="flex flex-wrap gap-2">
              <legend className="mb-2">{task.question}</legend>
              {task.choices.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  className={`material-out active:material-in px-3 py-1 ${solved && choice === task.answer ? "font-bold text-green-800" : ""}`}
                  onClick={() => checkAnswer(choice)}
                >
                  {choice}
                  {solved && choice === task.answer && <span className="sr-only"> (richtige Antwort)</span>}
                </button>
              ))}
            </fieldset>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-3">
              {questions.map(({ question, choices, multiple, answer }, index) => (
                <div key={question} className="flex flex-col gap-2" onChange={() => {
                  if (task.checkQuestionsSeparately) {
                    setResult((current) => current?.map((entry, position) => position === index ? undefined : entry) ?? null);
                  }
                }}>
                  {choices ? (
                    <fieldset className={multiple ? "grid gap-2 sm:grid-cols-2 lg:grid-cols-3" : "material-in flex flex-wrap gap-4 bg-white p-3"}>
                      <legend className={multiple ? "mb-2" : "px-1"}>{question}</legend>
                      {choices.map((choice) => (
                        <label key={choice} className="flex items-center gap-2">
                          <input
                            type={multiple ? "checkbox" : "radio"}
                            name={`answer-${index}`}
                            value={choice}
                            defaultChecked={solved && (multiple ? answer.split(" und ").includes(choice) : choice === answer)}
                            required={!multiple}
                          />
                          {choice}
                        </label>
                      ))}
                    </fieldset>
                  ) : (
                    <label className="flex flex-col gap-2">
                      {question}
                      <input name={`answer-${index}`} defaultValue={solved ? answer : ""} required className="material-in p-2" />
                    </label>
                  )}
                  {task.checkQuestionsSeparately && (
                    <button
                      type="button"
                      className="material-out active:material-in self-start px-3 py-1"
                      onClick={(event) => checkForm(event.currentTarget.form, index)}
                    >
                      Antwort prüfen
                    </button>
                  )}
                  {Array.isArray(result) && result[index] && (
                    <span role="status" className={result[index].correct ? "text-green-700" : "text-red-700"}>
                      {result[index].message}
                    </span>
                  )}
                </div>
              ))}
              {!task.checkQuestionsSeparately && <button type="submit" className="material-out active:material-in self-start px-3 py-1">
                {task.questions ? "Antworten prüfen" : "Antwort prüfen"}
              </button>}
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
            onClick={() => {
              game.dismissBadge("tasks", number);
              setDay(number);
            }}
            className="material-out active:material-in flex justify-between gap-2 p-2 text-left disabled:text-gray-600"
          >
            <span className="relative pr-5">
              Tag {number}
              {game.availableDays.includes(number) && game.isUnread("tasks", number) && <NewBadge className="right-0 top-1/2 -translate-y-1/2" />}
            </span>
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
