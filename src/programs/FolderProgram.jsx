import { useState } from "react";
import DesktopIcon from "../components/DesktopIcon";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { path, folders } from "../data/data";

export default function FolderProgram() {
  const [breadcrumbs, setBreadcrumbs] = useState([]);
  const [folder, setFolder] = useState(null);
  const [file, setFile] = useState(null);
  console.log(breadcrumbs);
  return (
    <>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex gap-2 items-center mb-6 text-base">
          <button
            onClick={() => {
              setFile(null);
              setFolder(null);
            }}
            className="flex gap-2"
          >
            Folders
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
          <div className="grid grid-cols-3 gap-6 place-items-center">
            {folders.map((folder) => (
              <DesktopIcon
                key={folder.id}
                icon={folder.icon}
                label={folder.name}
                light={false}
                onClick={() => {
                  setFolder(folder);
                  setBreadcrumbs((prev) => [...prev, folder.name]);
                }}
              />
            ))}
          </div>
        )}
        {/* File view */}
        {folder && !file && (
          <div className="grid grid-cols-3 gap-6 place-items-center">
            {folder.files.map((file) => (
              <DesktopIcon
                key={file.id}
                label={file.name}
                icon={file.icon}
                light={false}
                onClick={() => {
                  if (!file.clickable) return;
                  setFile(file);
                  setBreadcrumbs((prev) => [...prev, file.name]);
                }}
              />
            ))}
          </div>
        )}
        {/* in File view */}
        {file ? (
          <div className="flex flex-col">
            <span className="text-3xl font-semibold leading-none -mt-5 mb-2">
              {file.name}
            </span>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                table: ({ children }) => (
                  <div className="p-[2px] mb-6 material-in">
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
        ) : null}
      </div>
    </>
  );
}
