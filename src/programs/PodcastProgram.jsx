import { useEffect } from "react";
import { northpolePodcast } from "../data/data";

export default function PodcastProgram() {
  const voice = window.speechSynthesis;

  useEffect(() => () => voice?.cancel(), [voice]);

  function play() {
    voice.cancel();
    const episode = new SpeechSynthesisUtterance(northpolePodcast.transcript.join(" "));
    episode.lang = "de-DE";
    voice.speak(episode);
  }

  return (
    <article className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <h2 className="text-3xl">{northpolePodcast.title}</h2>
      {voice && (
        <div className="flex gap-2">
          <button type="button" className="material-out active:material-in px-3" onClick={play}>
            Vorlesen
          </button>
          <button type="button" className="material-out active:material-in px-3" onClick={() => voice.cancel()}>
            Stopp
          </button>
        </div>
      )}
      <details>
        <summary>Transkript lesen</summary>
        <div className="flex flex-col gap-3 py-2">
          {northpolePodcast.transcript.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </details>
    </article>
  );
}
