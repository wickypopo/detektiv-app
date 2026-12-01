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

export default function BottomBar({ app, minimized, onRestore }) {
  const [openMenu, setOpenMenu] = useState(false);
  /* CLOCK */
  const [value, setValue] = useState(() =>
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

      <div className="relative z-20 shrink-0">
        {openMenu ? (
          <div className="absolute bottom-full left-0 material-out flex max-h-[65dvh] w-[min(20rem,100vw)] overflow-auto p-1">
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

        <div className="relative bottom-bar flex items-center gap-2 bg-mid p-2 leading-none">
          <button
            onClick={() => setOpenMenu((prev) => !prev)}
            aria-expanded={openMenu}
            className="flex shrink-0 items-center gap-1 material-out active:material-in px-2 py-2 sm:px-4"
          >
            {" "}
            <img src="/icons/Windows.png" alt="" className="size-6" />
            <span className="text-xl sm:text-3xl">Start</span>
          </button>
          {app && (
            <button
              type="button"
              aria-label={`Fenster wieder öffnen: ${app.label}`}
              disabled={!minimized}
              onClick={onRestore}
              className={`min-w-0 max-w-48 truncate px-2 py-2 text-left text-lg ${minimized ? "material-out active:material-in" : "material-in"}`}
            >
              {app.label}
            </button>
          )}
          <div className="ml-auto flex shrink-0 items-center gap-1 material-in px-2 py-2">
            {" "}
            <img src="/icons/Clock.png" alt="" className="hidden size-6 sm:block" />
            <span className="whitespace-nowrap text-lg sm:text-2xl">{value}</span>
          </div>
        </div>
      </div>
    </>
  );
}
