import { useEffect, useState } from "react";

const menuData = [
  {
    id: 1,
    label: "Programs",
    icon: "/icons/Program Folder (16x16px & 32x32px).png",
  },
  {
    id: 2,
    label: "Documents",
    icon: "/icons/Documents Folder.png",
  },
  {
    id: 3,
    label: "Settings",
    icon: "/icons/Control Panel.png",
  },
  {
    id: 4,
    label: "Find",
    icon: "/icons/Agent.png",
  },

  {
    id: 5,
    label: "My Computer",
    icon: "/icons/My Computer.png",
  },

  {
    id: 6,
    label: "Run...",
    icon: "/icons/Program.png",
  },
  {
    id: 7,
    label: "Shut Down...",
    icon: "/icons/Windows.png",
  },
];

export default function BottomBar() {
  const [openMenu, setOpenMenu] = useState(false);
  /* CLOCK */
  const [value, setValue] = useState(
    new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  );
  useEffect(() => {
    const interval = setInterval(
      () =>
        setValue(
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        ),
      1000,
    );

    return () => {
      clearInterval(interval);
    };
  }, []);
  return (
    <>
      {openMenu ? (
        <div onClick={() => setOpenMenu(false)} className="absolute inset-0" />
      ) : null}

      <div className="relative">
        {openMenu ? (
          <div className="absolute bottom-full left-0 material-out w-[80vw] h-[50vh] flex p-[3px] pb-[5px]">
            <div className="relative flex bg-mid-dark items-end w-15">
              <img src="/menu-logo.png" className="h-80 object-cover" />
            </div>

            <div className="relative flex flex-col flex-1">
              {menuData.map((menu) => {
                if (menu.label === "Shut Down...") {
                  return (
                    <div
                      key={menu.id}
                      className="flex flex-1 items-center gap-2 text-xl material-out pl-4 hover:bg-primary hover:text-white"
                    >
                      <img src={menu.icon} className="size-10" />
                      <span>{menu.label}</span>
                    </div>
                  );
                }
                return (
                  <div
                    key={menu.id}
                    className="flex flex-1 items-center gap-2 text-xl pl-4 hover:bg-primary hover:text-white"
                  >
                    <img src={menu.icon} className="size-10" />
                    <span>{menu.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        <div className="relative bottom-bar bg-mid px-2 py-2 text-2xl uppercase leading-none flex justify-between">
          <button
            onClick={() => setOpenMenu((prev) => !prev)}
            className="flex items-center gap-2 material-out active:material-in px-4 py-2"
          >
            {" "}
            <img src="/icons/Windows.png" />
            <span className="text-3xl">Start</span>
          </button>
          <div className="flex items-center gap-2 material-in px-4 py-2">
            {" "}
            <img src="/icons/Clock.png" />
            <span className="text-3xl w-40 text-right">{value}</span>
          </div>
        </div>
      </div>
    </>
  );
}
