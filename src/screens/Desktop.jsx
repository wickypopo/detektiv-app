import CaseFinale from "../components/CaseFinale";
import { useState } from "react";
import AudioWindow from "../components/AudioWindow";
import BottomBar from "../components/BottomBar";
import DesktopIcon from "../components/DesktopIcon";
import Modal from "../components/Modal";
import { programs } from "../data/data";
import useGame from "../game/useGame";

function Desktop() {
  const [app, setApp] = useState(null);
  const [minimized, setMinimized] = useState(false);
  const [audio, setAudio] = useState(null);
  const [celebrating, setCelebrating] = useState(false);
  const game = useGame();
  const unlockedPrograms = game.unlocked("programs");
  const newProgramContent = {
    folders: ["folders", "files"],
    email: ["emails"],
    internet: ["websites"],
  };

  function hasNewContent(programKey) {
    if (programKey === "sherlock95") return game.availableDays.some((day) => game.isUnread("tasks", day));
    if (programKey === "chat") return game.availableDays.includes(17) && game.isUnread("archives", "chat");
    const content = newProgramContent[programKey];
    return content ? content.some(game.hasUnread) : game.isUnread("programs", programKey);
  }

  function openApp(program) {
    game.dismissBadge("programs", program.key);
    setApp(program);
    setMinimized(false);
  }

  return (
    <div className="flex h-dvh w-full flex-col">
      <section className="relative min-h-0 flex-1">
        <div
          inert={Boolean(app && !minimized)}
          className="grid h-full grid-cols-2 content-start gap-4 overflow-auto p-4 min-[360px]:grid-cols-3 sm:gap-8 sm:p-10"
        >
          {programs.filter((program) => unlockedPrograms.has(program.key)).map((program) => (
            <DesktopIcon
              key={program.key}
              onClick={() => openApp(program)}
              label={program.label}
              icon={program.icon}
              isNew={hasNewContent(program.key)}
            />
          ))}
        </div>
        {app && (
          <Modal
            key={app.key}
            app={app}
            game={game}
            onPlayAudio={setAudio}
            onOpenProgram={(key) => {
              const program = programs.find((item) => item.key === key);
              if (program && unlockedPrograms.has(key)) openApp(program);
            }}
            minimized={minimized}
            onMinimize={() => setMinimized(true)}
            onFinish={() => {
              setApp(null);
              setCelebrating(true);
            }}
            onClose={() => setApp(null)}
          />
        )}
      </section>
      {celebrating && <CaseFinale saveFailed={game.saveFailed} onDismiss={() => setCelebrating(false)} />}
      <BottomBar app={app} minimized={minimized} onRestore={() => setMinimized(false)} />
      {audio && <AudioWindow audio={audio} onClose={() => setAudio(null)} />}
    </div>
  );
}

export default Desktop;
