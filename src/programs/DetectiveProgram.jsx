import { useEffect, useState } from "react";
import { path } from "../data/data";
import { answerFeedback, playableDays, questionMatches } from "../game/progress";

export default function DetectiveProgram({ game, onFinish }) {
  const [introStep, setIntroStep] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? null : 1,
  );
  const [day, setDay] = useState(null);
  const [result, setResult] = useState(null);
  const task = game.availableDays.includes(day) ? path[day] : null;
  const questions = task?.questions ?? (task ? [task] : []);
  const solved = game.solvedDays.includes(day);

  useEffect(() => {
    if (introStep === null) return;
    const timer = window.setTimeout(
      () => setIntroStep(introStep < 6 ? introStep + 1 : null),
      200,
    );
    return () => window.clearTimeout(timer);
  }, [introStep]);

  function closeTask() {
    setDay(null);
    setResult(null);
  }

  function submit(event) {
    event.preventDefault();
    if (!task.checkQuestionsSeparately) checkForm(event.currentTarget);
  }

  function checkForm(formElement, indexToCheck) {
    const form = new FormData(formElement);
    const answers = questions.map((question, index) =>
      question.multiple
        ? form.getAll(`answer-${index}`).join(" und ")
        : form.get(`answer-${index}`) ?? "",
    );
    if (task.questions) {
      const feedback = questions.map((question, index) => {
        if (!answers[index].trim()) {
          return {
            correct: false,
            answer: answers[index],
            message: question.choices ? "Bitte wähle eine Antwort aus." : "Bitte gib eine Antwort ein.",
          };
        }
        const correct = questionMatches(question, answers[index]);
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
        if (feedback.every((entry) => entry.correct)) game.solve(day, answers);
      }
      return;
    }
    if (answers[0].trim()) {
      checkAnswer(answers[0]);
    } else {
      setResult({ correct: false, message: "Bitte gib eine Antwort ein." });
    }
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
    <div className="flex flex-1 flex-col p-2 relative min-w-0">
      {introStep !== null ? (
        <div className="flex flex-1 flex-col gap-2 items-center justify-center">
          <div className="material-in flex items-center justify-center py-4 w-80 max-w-full" aria-hidden="true">
            <span className="text-4xl leading-none -mb-6">{"*".repeat(introStep)}</span>
          </div>
          <div className="flex w-80 justify-between max-w-full">
            <span>Enter Password</span>
            <button type="button" onClick={() => setIntroStep(null)} className="text-white px-4 primary-out active:primary-in">
              Login
            </button>
          </div>
        </div>
      ) : task ? (
        <>
          <button
            type="button"
            className="size-5 absolute top-2 right-2"
            aria-label="Zurück zur Tagesliste"
            onClick={closeTask}
          >
            <img src={import.meta.env.BASE_URL + "icons/small/Close.png"} alt="" />
          </button>
          <div className="my-auto flex min-w-0 flex-col gap-2">
          <h2 className="pr-6 text-3xl font-semibold">{task.title}</h2>
          {task.task && <p>{task.task}</p>}
          {task.finale ? (
            <button type="button" className="material-out active:material-in self-start px-5 py-3"
              onClick={() => {
                if (solved || game.solve(day)) onFinish();
              }}
            >
              {solved ? "Finale erneut ansehen" : "Fall abschließen"}
            </button>
          ) : task.programOnly ? (
            <p>{solved ? "Aufgabe abgeschlossen." : "Die Aufgabe ist noch offen."}</p>
          ) : task.choices ? (
            <fieldset className="flex flex-wrap gap-2">
              <legend className="mb-2">{task.question}</legend>
              {task.choices.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  className={`border-3 ${task.stackChoices ? "w-full px-3 text-left" : "w-38"} max-w-full py-2 self-start material-out active:material-in ${solved && choice === task.answer ? "font-bold text-green-800" : ""}`}
                  onClick={() => checkAnswer(choice)}
                >
                  {choice}
                  {solved && choice === task.answer && <span className="sr-only"> (richtige Antwort)</span>}
                </button>
              ))}
            </fieldset>
          ) : (
            <form noValidate onSubmit={submit} className="flex flex-col gap-4">
              {questions.map(({ question, choices, multiple, answer }, index) => (
                <div key={question} className="flex flex-col gap-2" onChange={() => {
                  if (task.checkQuestionsSeparately) {
                    setResult((current) => current?.map((entry, position) => position === index ? undefined : entry) ?? null);
                  }
                }}>
                  {choices ? (
                    <fieldset className={multiple ? "grid gap-2 sm:grid-cols-2 lg:grid-cols-3" : "flex flex-wrap gap-4 bg-white py-3"}>
                      <legend className={multiple ? "mb-2" : undefined}>{question}</legend>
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
                      <input
                        name={`answer-${index}`}
                        type="text"
                        defaultValue={solved ? answer : ""}
                        required
                        className="flex-1 material-in pl-2 py-2 focus:outline-2 focus:outline-dark min-w-0"
                        onKeyDown={(event) => {
                          if (task.checkQuestionsSeparately && event.key === "Enter" && !event.nativeEvent.isComposing) {
                            event.preventDefault();
                            checkForm(event.currentTarget.form, index);
                          }
                        }}
                      />
                    </label>
                  )}
                  {task.checkQuestionsSeparately && (
                    <button
                      type="button"
                      className="border-3 w-38 max-w-full py-2 self-start material-out active:material-in"
                      onClick={(event) => checkForm(event.currentTarget.form, index)}
                    >
                      Antwort prüfen
                    </button>
                  )}
                  {Array.isArray(result) && result[index] && (
                    <span role="status" className={result[index].correct ? "text-green-500" : "text-red-500"}>
                      {result[index].message}
                    </span>
                  )}
                </div>
              ))}
              {result !== null && !Array.isArray(result) && (
                <p role="status" className={result.correct ? "text-green-500" : "text-red-500"}>
                  {result.message}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {solved && (
                  <button type="button" onClick={closeTask} className="border-3 w-38 max-w-full py-2 self-start material-out active:material-in">
                    Zurück
                  </button>
                )}
                {!task.checkQuestionsSeparately && (
                  <button type="submit" className="border-3 w-38 max-w-full py-2 self-start material-out active:material-in">
                    Abschicken
                  </button>
                )}
              </div>
            </form>
          )}
          {task.choices && result !== null && !Array.isArray(result) && (
            <p role="status" className={result.correct ? "text-green-500" : "text-red-500"}>
              {result.message}
            </p>
          )}
          {(task.choices || task.programOnly) && solved && (
            <button type="button" onClick={closeTask} className="border-3 w-38 max-w-full py-2 self-start material-out active:material-in">
              Zurück
            </button>
          )}
          {game.saveFailed && <p role="alert">Der Spielstand konnte nicht gespeichert werden.</p>}
          </div>
        </>
      ) : (
        <div className="flex flex-col">
          {playableDays.map((number) => (
            <div key={number} className="flex flex-col mb-1">
              {game.availableDays.includes(number) ? (
                <button
                  type="button"
                  onClick={() => {
                    game.dismissBadge("tasks", number);
                    setDay(number);
                  }}
                  className="material-out active:material-in flex flex-1 py-2 px-2 justify-between text-left"
                >
                  <span>Tag {number}</span>
                  {game.solvedDays.includes(number) && (
                    <span className="text-green-600 whitespace-nowrap">solved ✔</span>
                  )}
                </button>
              ) : (
                <button type="button" disabled className="material-out flex flex-1 items-center justify-between gap-2 px-2 py-2 text-left">
                  <span>Tag {number}</span>
                  <span className="flex items-center gap-2">
                    <img src={import.meta.env.BASE_URL + "icons/Document Locked.png"} alt="" />
                    <span>Locked</span>
                  </span>
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
