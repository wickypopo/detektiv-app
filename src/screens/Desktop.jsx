import { useEffect, useState } from "react";
import Button from "../components/Button";
import BottomBar from "../components/BottomBar";
import DesktopIcon from "../components/DesktopIcon";
import Modal from "../components/Modal";
import EmailProgram from "../programs/EmailProgram";
import InternetProgram from "../programs/InternetProgram";
import FolderProgram from "../programs/FolderProgram";
import ComputerProgram from "../programs/ComputerProgram";
import DetectiveProgram from "../programs/DetectiveProgram";
import MapsProgram from "../programs/MapsProgram";
import BankingProgram from "../programs/BankingProgram";

const apps = [
  { label: "Folders", icon: "/icons/Folder.png", program: FolderProgram },
  { label: "Internet", icon: "/icons/Network.png", program: InternetProgram },
  {
    label: "E-Mail",
    icon: "/icons/Mailbox.png",
    program: EmailProgram,
  },
  {
    label: "Sherlock 95",
    icon: "/icons/Agent.png",
    program: DetectiveProgram,
  },
  {
    label: "Money Flow",
    icon: "/icons/MasterCard.png",
    program: BankingProgram,
  },
  {
    label: "chat_hacker.exe",
    icon: "/icons/Drive2.png",
    program: MapsProgram,
  },
];

function Desktop() {
  const [app, setApp] = useState(null);

  return (
    <div className="flex h-screen w-screen flex-col">
      <section className="flex flex-1 flex-col gap-2 p-10">
        <Modal isAppSet={app ? true : false} setApp={setApp} app={app} />
        <div className="grid grid-cols-3 gap-12">
          {apps.map((app, index) => (
            <DesktopIcon
              key={index}
              onClick={() => setApp(app)}
              label={app.label}
              icon={app.icon}
            />
          ))}
        </div>
      </section>
      <BottomBar />
    </div>
  );
}

export default Desktop;
