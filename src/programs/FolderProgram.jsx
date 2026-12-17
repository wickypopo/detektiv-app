import { useState } from "react";
import { CipherFile } from "./DecryptorProgram";
import DesktopIcon from "../components/DesktopIcon";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { folders } from "../data/data";
import { desktopFolders } from "../data/desktopFolders";

export default function FolderProgram({ game, onPlayAudio }) {
  const [folder, setFolder] = useState(null);
  const [file, setFile] = useState(null);
  const unlockedFolders = game.unlocked("folders");
  const unlockedFiles = game.unlocked("files");
  const visibleFolders = [
    ...desktopFolders,
    ...folders.filter((folder) => unlockedFolders.has(folder.key)),
  ];
  const visibleFiles = desktopFolders.includes(folder)
    ? folder.files
    : folder?.files.filter((file) => unlockedFiles.has(file.key));
  return (
    <>
      <div className={`flex min-w-0 flex-1 flex-col ${file?.landscapePage ? "" : "p-3 sm:p-6"}`}>
          <div className={`mb-4 flex flex-wrap items-center gap-2 text-base ${file?.landscapePage ? "px-3 pt-3 sm:px-6 sm:pt-6" : ""}`}>
          <button
            onClick={() => {
              setFile(null);
              setFolder(null);
            }}
            className="flex gap-2"
          >
            Ordner
            <p className="text-sm">{">"}</p>
          </button>

          {folder ? (
            <button
              onClick={() => {
                setFile(null);
              }}
              className="flex gap-2"
            >
              {folder?.name}
              <p className="text-sm">{">"}</p>
            </button>
          ) : null}
          {file?.name ? (
            <button className="flex gap-2">
              {file?.name}
              <p className="text-sm">{">"}</p>
            </button>
          ) : null}
        </div>
        {/* Folder view */}
        {folder ? null : (
          <div className="grid grid-cols-2 place-items-center gap-4 sm:grid-cols-3">
            {visibleFolders.map((folder) => (
              <DesktopIcon
                key={folder.key}
                icon={folder.icon}
                label={folder.name}
                light={false}
                isNew={game.isUnread("folders", folder.key) || folder.files.some((item) => game.isUnread("files", item.key))}
                onClick={() => {
                  game.dismissBadge("folders", folder.key);
                  setFolder(folder);
                }}
              />
            ))}
          </div>
        )}
        {/* File view */}
        {folder && !file && (
          <div className="grid grid-cols-2 place-items-center gap-4 sm:grid-cols-3">
            {visibleFiles.map((file) => (
              <DesktopIcon
                key={file.id}
                label={file.name}
                icon={file.type === "audio" && file.clickable ? "/icons/Volume Wave.png" : file.icon}
                light={false}
                isNew={game.isUnread("files", file.key)}
                onClick={(event) => {
                  game.dismissBadge("files", file.key);
                  if (!file.clickable) return;
                  if (file.type === "audio") {
                    onPlayAudio({ src: import.meta.env.BASE_URL + file.src, label: file.name, trigger: event.currentTarget });
                    return;
                  }
                  setFile(file);
                }}
              />
            ))}
          </div>
        )}
        {/* in File view */}
        {file ? (
          <div className="flex min-w-0 flex-col break-words">
            {file.presentation !== "newspaper" && <span className={`mb-2 text-2xl font-semibold leading-none sm:text-3xl ${file.landscapePage ? "px-3 sm:px-6" : ""}`}>
              {file.name}
            </span>}
            {file.presentation === "cipher" ? (
              <CipherFile text={file.content} />
            ) : file.type === "img" ? (
              <div className={file.landscapePage ? "@container relative aspect-[1391/1800] w-full overflow-clip" : undefined}>
                <img
                  alt={file.name}
                  src={import.meta.env.BASE_URL + file.src}
                  className={file.landscapePage
                    ? "absolute top-1/2 left-1/2 h-auto w-[calc(100cqw*1800/1391)] max-w-none -translate-1/2 rotate-90 [image-rendering:auto]"
                    : "h-auto max-w-full self-start [image-rendering:auto]"}
                />
              </div>
            ) : file.presentation === "newspaper" ? (
              <article lang="de" className="@container mx-auto w-full max-w-4xl border border-stone-400 bg-[#faf5e8] p-3 font-serif text-stone-950 [overflow-wrap:anywhere] [hyphens:auto] sm:p-6">
                <h1 className="mb-5 border-y-4 border-double border-stone-900 py-3 text-center text-3xl font-black uppercase @[32rem]:text-5xl">
                  {file.name}
                </h1>
                {file.content.trim().split("\n\n---\n\n").map((section) => (
                  <section key={section.split("\n", 1)[0]} className="border-b border-stone-400 py-8 first:pt-3 last:border-b-0 @[32rem]:py-10">
                    <ReactMarkdown components={{
                      h2: ({ children }) => (
                        <h2 className="mb-3 text-xl leading-tight font-bold @[32rem]:text-2xl">{children}</h2>
                      ),
                      p: ({ children }) => (
                        <p className="mb-3 max-w-[72ch] text-base leading-relaxed last:mb-0 has-[>img]:max-w-none">{children}</p>
                      ),
                      img: ({ src, alt }) => (
                        <img
                          src={import.meta.env.BASE_URL + src}
                          alt={alt}
                          loading="lazy"
                          className="block h-auto w-full [image-rendering:pixelated]"
                        />
                      ),
                    }}>
                      {section}
                    </ReactMarkdown>
                  </section>
                ))}
              </article>
            ) : file.presentation === "tickets" ? (
              <div className="ticket-list">
                {file.content.split("\n---\n").map((ticket, index) => (
                  <section key={index} className="document-body ticket-document">
                    <ReactMarkdown>{ticket.trim()}</ReactMarkdown>
                  </section>
                ))}
                {file.note && (
                  <section className="document-body">
                    <ReactMarkdown>{file.note}</ReactMarkdown>
                  </section>
                )}
              </div>
            ) : (
              <div className="document-body">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    table: ({ children }) => (
                      <div className="mb-6 overflow-x-auto p-[2px] material-in">
                        <table className="w-full text-left">{children}</table>
                      </div>
                    ),

                    thead: ({ children }) => (
                      <thead className="border-2">{children}</thead>
                    ),

                    th: ({ children }) => (
                      <th
                        className="
              px-2 py-1
              font-semibold

            "
                      >
                        {children}
                      </th>
                    ),

                    td: ({ children }) => (
                      <td
                        className="
              px-2 py-1
              bg-white border-2
            "
                      >
                        {children}
                      </td>
                    ),
                  }}
                >
                  {file.content}
                </ReactMarkdown>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </>
  );
}
