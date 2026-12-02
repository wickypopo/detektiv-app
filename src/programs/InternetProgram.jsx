import { useState } from "react";
import { websites } from "../data/data";

export default function InternetProgram({ game }) {
  const [domain, setDomain] = useState("");
  const [visitedDomain, setVisitedDomain] = useState(null);
  const unlocked = game.unlocked("websites");
  const website = websites.find(
    (page) => unlocked.has(page.key) && page.domain.replace(/^www\./, "") === visitedDomain,
  );
  const WebsiteComponent = website?.component;

  function visit(event) {
    event.preventDefault();
    const address = domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
    const page = websites.find((entry) => unlocked.has(entry.key) && entry.domain.replace(/^www\./, "") === address);
    if (page) game.dismissBadge("websites", page.key);
    setVisitedDomain(address);
  }
  return (
    <div className="flex-1 flex flex-col">
      <form onSubmit={visit} className="flex flex-col material-out sticky top-0">
        <label className="flex items-center gap-2 p-2">
          Adresse:
          <input
            className="min-w-0 flex-1 material-in bg-white text-black pl-2 py-2 focus:outline-2 focus:outline-dark"
            type="text"
            name="domain"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="www.domain.com"
          />
          <button
            type="submit"
            className="primary-out active:primary-in text-white p-2"
          >
            Öffnen
          </button>
        </label>
      </form>
      <div className="flex-1 material-in pt-[4px] pl-[4px] pr-[2px] pb-[2px] items-center justify-center flex">
        {WebsiteComponent ? (
          <WebsiteComponent />
        ) : website ? (
          <div dangerouslySetInnerHTML={{ __html: website.html }} />
        ) : (
          <span className="p-2">
            {visitedDomain === null ? "Gib eine Webadresse ein." : "Diese Website ist nicht erreichbar."}
          </span>
        )}
      </div>
    </div>
  );
}
