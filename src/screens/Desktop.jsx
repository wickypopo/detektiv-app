import { useState } from "react";
import BottomBar from "../components/BottomBar";
import DesktopIcon from "../components/DesktopIcon";
import FamilyGame from "../components/FamilyGame";
import Modal from "../components/Modal";
import { programs } from "../data/data";
import useGame from "../game/useGame";

function Desktop() {
  const [app, setApp] = useState(null);
  const [minimized, setMinimized] = useState(false);
  const game = useGame();
  const unlockedPrograms = game.unlocked("programs");
  const newPrograms = game.newlyUnlocked("programs");
  const newProgramContent = {
    folders: ["folders", "files"],
    email: ["emails"],
    internet: ["websites"],
  };

  function hasNewContent(programKey) {
    return (
      newPrograms.has(programKey) ||
      (newProgramContent[programKey] ?? []).some(
        (type) => game.newlyUnlocked(type).size > 0,
      )
    );
  }

  function openApp(program) {
    setApp(program);
    setMinimized(false);
  }

  return (
    <div className="flex h-dvh w-full flex-col">
      <FamilyGame family={game.family} solvedDays={game.solvedDays} />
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
            onOpenProgram={(key) => {
              const program = programs.find((item) => item.key === key);
              if (program && unlockedPrograms.has(key)) openApp(program);
            }}
            minimized={minimized}
            onMinimize={() => setMinimized(true)}
            onClose={() => setApp(null)}
          />
        )}
      </section>
      <BottomBar app={app} minimized={minimized} onRestore={() => setMinimized(false)} />
    </div>
  );
}

export default Desktop;
