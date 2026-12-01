import { useState } from "react";
import ReactMarkdown from "react-markdown";
import Win95Audio from "../components/Audio";
import { emails, path } from "../data/data";

function MailDate({ date }) {
  if (!date) return null;
  const [year, month, day] = date.split("-");
  return <time dateTime={date}>{day}.{month}.{year}</time>;
}

export default function EmailProgram({ game, onOpenProgram }) {
  const [selectedId, setSelectedId] = useState(null);
  const [attachment, setAttachment] = useState(null);
  const unlocked = game.unlocked("emails");
  const newlyUnlocked = game.newlyUnlocked("emails");
  const caseDays = Object.values(path);
  const inbox = emails
    .filter((mail) => unlocked.has(mail.id))
    .map((mail) => ({
      ...mail,
      date: caseDays.find((day) => day.unlocks.emails.includes(mail.id))?.unlockDate,
    }))
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  const email = inbox.find((mail) => mail.id === selectedId);

  return (
    <div className="flex flex-1 flex-col">
      {email ? (
        <article className="flex flex-col gap-2 p-3">
          <button
            type="button"
            className="material-out active:material-in self-start px-3"
            onClick={() => {
              setSelectedId(null);
              setAttachment(null);
            }}
          >
            Zurück zum Posteingang
          </button>
          <h2 className="text-3xl">{email.subject}</h2>
          <p className="text-mid-dark">
            Von: {email.sender} · <MailDate date={email.date} />
          </p>
          <ReactMarkdown>{email.body}</ReactMarkdown>
          {email.openProgram && game.unlocked("programs").has(email.openProgram) && (
            <button
              type="button"
              className="material-out active:material-in self-start px-3 py-1"
              onClick={() => onOpenProgram(email.openProgram)}
            >
              Detektiv-App öffnen
            </button>
          )}
          <div className="flex flex-wrap gap-1">
            {email.attachments.map((item) => (
              <button
                type="button"
                key={item.src}
                onClick={() => setAttachment(item)}
                className="material-out active:material-in px-3"
              >
                {item.label}
              </button>
            ))}
          </div>
          {attachment?.type === "img" && <img src={attachment.src} alt={attachment.label} />}
          {attachment?.type === "audio" && <Win95Audio src={attachment.src} />}
        </article>
      ) : (
        inbox.map((mail) => (
          <button
            type="button"
            key={mail.id}
            onClick={() => setSelectedId(mail.id)}
            className="relative flex flex-col border-b-2 border-mid bg-white p-2 pr-10 text-left"
          >
            <span>{mail.subject}</span>
            <span className="text-mid-dark">
              Von: {mail.sender} · <MailDate date={mail.date} />
            </span>
            {newlyUnlocked.has(mail.id) && (
              <img
                src="/icons/small/new.png"
                alt="Neu"
                className="absolute right-2 top-2 size-6"
              />
            )}
          </button>
        ))
      )}
    </div>
  );
}
