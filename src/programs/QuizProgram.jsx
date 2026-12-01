import { useState } from "react";
import { path } from "../data/data";

export default function QuizProgram({ game }) {
  const [incorrect, setIncorrect] = useState(false);
  const task = path[20];
  const complete = game.solvedDays.includes(20);
  const questions = [
    {
      prompt: "Wann wurde die gesuchte Sendung erstmals als fehlend erfasst?",
      options: ["Bei der Abholung in Kiel", "Beim Entladen in Miami", "Bei der Zustellung in Weston"],
      answer: "Beim Entladen in Miami",
    },
    {
      prompt: "Was belegt das Protokoll vom Kontrolltor für Peter?",
      options: ["Er kam ohne Gepäck hinein und mit einem Paket heraus", "Er nahm nachweislich die gesuchte Sendung mit", "Er gab vor dem Flug einen Koffer auf"],
      answer: "Er kam ohne Gepäck hinein und mit einem Paket heraus",
    },
    {
      prompt: task.question,
      options: ["Freddy Fliegerich", "Niko Klaus", "Walter Winter"],
      answer: task.answer,
    },
  ];

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const correct = questions.every(({ answer }, index) => form.get(`question-${index}`) === answer);
    setIncorrect(!correct);
    if (correct) game.solve(20, task.answer);
  }

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <h2 className="text-3xl">Befragung zum Ermittlungsstand</h2>
      {complete ? (
        <p role="status">Alle Antworten stimmen. Tag 20 ist gelöst.</p>
      ) : (
        <form className="flex flex-col gap-3" onSubmit={submit}>
          {questions.map(({ prompt, options }, index) => (
            <fieldset key={prompt} className="material-in bg-white p-3">
              <legend className="px-1">{prompt}</legend>
              {options.map((option) => (
                <label key={option} className="flex items-start gap-2 py-1">
                  <input type="radio" name={`question-${index}`} value={option} required className="mt-2" />
                  <span>{option}</span>
                </label>
              ))}
            </fieldset>
          ))}
          <button type="submit" className="material-out active:material-in self-start px-3 py-1">
            Antworten prüfen
          </button>
          {incorrect && <p role="status">Mindestens eine Antwort stimmt noch nicht. Vergleiche sie mit den Beweismitteln.</p>}
        </form>
      )}
      {game.saveFailed && <p role="alert">Der Spielstand konnte nicht gespeichert werden.</p>}
    </section>
  );
}
