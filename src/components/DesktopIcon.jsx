import NewBadge from "./NewBadge";

export default function DesktopIcon({
  icon = "/icons/Folder.png",
  label = "Label Here",
  onClick,
  light = true,
  isNew = false,
}) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col justify-center items-center relative max-w-45"
    >
      <span className="relative">
        <img
          src={icon}
          alt=""
          className="size-[64px] object-fill image-rendering"
        />
        {isNew && <NewBadge className="-right-2 -top-2" />}
      </span>
      <span
        className={`${light ? "text-white" : "text-black"} text-xl break-words`}
      >
        {label}
      </span>
    </button>
  );
}
