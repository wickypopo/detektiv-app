import { useState } from "react";
import { northpolePodcast } from "../data/data";

export default function PodcastProgram() {
  const [audioFailed, setAudioFailed] = useState(false);

  return (
    <article className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <h2 className="text-3xl">{northpolePodcast.title}</h2>
      <audio
        aria-label={northpolePodcast.title}
        className="w-full"
        controls
        preload="metadata"
        src={`${import.meta.env.BASE_URL}sounds/podcast.mpeg`}
        onError={() => setAudioFailed(true)}
      />
      {audioFailed && (
        <p role="status">Die Aufnahme lässt sich nicht abspielen. Du kannst das Transkript unten lesen.</p>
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
