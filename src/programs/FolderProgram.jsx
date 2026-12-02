import { useState } from "react";
import DesktopIcon from "../components/DesktopIcon";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { folders } from "../data/data";
import { desktopFolders } from "../data/desktopFolders";

export default function FolderProgram({ game }) {
  const [folder, setFolder] = useState(null);
  const [file, setFile] = useState(null);
  const unlockedFolders = game.unlocked("folders");
  const unlockedFiles = game.unlocked("files");
  const newFolders = game.newlyUnlocked("folders");
  const newFiles = game.newlyUnlocked("files");
  const visibleFolders = [
    ...desktopFolders,
    ...folders.filter((folder) => unlockedFolders.has(folder.key)),
  ];
  const visibleFiles = desktopFolders.includes(folder)
    ? folder.files
    : folder?.files.filter((file) => unlockedFiles.has(file.key));
  return (
    <>
      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-base">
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
                isNew={!game.badgeDismissed("folders", folder.key) && (newFolders.has(folder.key) || folder.files.some((item) => newFiles.has(item.key)))}
                onClick={() => {
                  if (newFolders.has(folder.key) || folder.files.some((item) => newFiles.has(item.key))) {
                    game.dismissBadge("folders", folder.key);
                  }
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
                icon={file.icon}
                light={false}
                isNew={newFiles.has(file.key) && !game.badgeDismissed("files", file.key)}
                onClick={() => {
                  if (newFiles.has(file.key)) game.dismissBadge("files", file.key);
                  if (!file.clickable) return;
                  setFile(file);
                }}
              />
            ))}
          </div>
        )}
        {/* in File view */}
        {file ? (
          <div className="flex min-w-0 flex-col break-words">
            <span className="mb-2 text-2xl font-semibold leading-none sm:text-3xl">
              {file.name}
            </span>
            {file.type === "audio" ? (
              <audio
                key={file.key}
                aria-label={file.name}
                className="w-full"
                controls
                preload="metadata"
                src={import.meta.env.BASE_URL + file.src}
              />
            ) : <ReactMarkdown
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
            </ReactMarkdown>}
          </div>
        ) : null}
      </div>
    </>
  );
}
