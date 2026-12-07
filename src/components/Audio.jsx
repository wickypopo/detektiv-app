import { useRef, useState } from "react";

export default function Win95Audio({ src, label = "Audio", autoPlay = false, errorMessage = "Die Aufnahme lässt sich nicht abspielen." }) {
  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);

  function togglePlay() {
    const audio = audioRef.current;

    if (audio.paused) {
      audio.play().catch(() => setFailed(true));
    } else {
      audio.pause();
    }
  }

  function handleSeek(e) {
    const time = Number(e.target.value);
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  }

  function formatTime(time) {
    if (!time) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");

    return `${minutes}:${seconds}`;
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="win95-player" role="group" aria-label={label}>
        <audio
          ref={audioRef}
          src={src}
          autoPlay={autoPlay}
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => setPlaying(false)}
        />

        <button type="button" aria-label={playing ? "Pause" : "Abspielen"} onClick={togglePlay} className="win95-player-button">
          {playing ? "❚❚" : "▶"}
        </button>

        <span className="win95-player-time">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>

        <input
          type="range"
          aria-label="Wiedergabeposition"
          step="any"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          className="win95-player-slider"
        />
      </div>
      {failed && <p role="status">{errorMessage}</p>}
    </div>
  );
}
