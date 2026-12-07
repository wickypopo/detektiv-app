import { useState } from "react";
import NewBadge from "../components/NewBadge";
import ReactMarkdown from "react-markdown";
import { emails, path } from "../data/data";

function MailDate({ date, className }) {
  if (!date) return null;
  const [year, month, day] = date.split("-");
  return <time dateTime={date} className={className}>{day}.{month}.{year}</time>;
}

export default function EmailProgram({ game, onOpenProgram, onPlayAudio }) {
  const [selectedId, setSelectedId] = useState(null);
  const [attachment, setAttachment] = useState(null);
  const unlocked = game.unlocked("emails");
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
          {email.forwardedMessages && (
            <section aria-label="Weitergeleiteter E-Mail-Verkehr" className="mt-4 flex min-w-0 flex-col gap-3 border-l-2 border-mid-dark pl-3">
              <h3 className="font-bold">Weitergeleiteter E-Mail-Verkehr</h3>
              {email.forwardedMessages.map((message) => (
                <article key={message.date} className="min-w-0 border border-mid-dark bg-white [overflow-wrap:anywhere]">
                  <dl className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-1 border-b border-mid-dark bg-mid px-3 py-2">
                    <dt className="font-bold">Von:</dt><dd>{message.from}</dd>
                    <dt className="font-bold">An:</dt><dd>{message.to}</dd>
                    <dt className="font-bold">Datum:</dt><dd>{message.date}</dd>
                    <dt className="font-bold">Betreff:</dt><dd>{message.subject}</dd>
                  </dl>
                  <div className="document-body p-3">
                    <ReactMarkdown>{message.body}</ReactMarkdown>
                  </div>
                </article>
              ))}
            </section>
          )}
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
                onClick={(event) => {
                  if (item.type === "audio") {
                    onPlayAudio({ src: item.src, label: item.label, trigger: event.currentTarget });
                  } else {
                    setAttachment(item);
                  }
                }}
                className="material-out active:material-in px-3"
              >
                {item.label}
              </button>
            ))}
          </div>
          {attachment?.type === "img" && <img src={attachment.src} alt={attachment.label} />}
        </article>
      ) : (
        inbox.map((mail) => (
          <button
            type="button"
            key={mail.id}
            onClick={() => {
              game.dismissBadge("emails", mail.id);
              setSelectedId(mail.id);
            }}
            className="relative flex flex-col gap-1 border-b-2 border-mid bg-white py-3 pl-3 pr-9 text-left sm:pl-4"
          >
            <MailDate date={mail.date} className="text-sm font-bold leading-tight text-dark" />
            <span className="text-2xl font-bold leading-tight sm:text-3xl">{mail.subject}</span>
            <span className="text-base leading-tight text-mid-dark">Von: {mail.sender}</span>
            {game.isUnread("emails", mail.id) && (
              <NewBadge className="right-3 top-3" />
            )}
          </button>
        ))
      )}
    </div>
  );
}
