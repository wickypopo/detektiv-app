import { useEffect, useState } from "react";
import Button from "../components/Button";
import BottomBar from "../components/BottomBar";
import DesktopIcon from "../components/DesktopIcon";
import Modal from "../components/Modal";
import { programs } from "../data/data";

function Desktop() {
  const [app, setApp] = useState(null);

  return (
    <div className="flex h-screen w-screen flex-col">
      <section className="flex flex-1 flex-col gap-2 p-10">
        <Modal isAppSet={app ? true : false} setApp={setApp} app={app} />
        <div className="grid grid-cols-3 gap-12">
          {programs.map((app, index) => (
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
