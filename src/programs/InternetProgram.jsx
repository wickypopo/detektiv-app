import { useState } from "react";
import { websites } from "../data/data";

export default function InternetProgram({ game }) {
  const [domain, setDomain] = useState("");
  const [visitedDomain, setVisitedDomain] = useState(null);
  const unlocked = game.unlocked("websites");
  const available = websites.filter((page) => unlocked.has(page.key));
  const visited = available.filter((page) => !game.isUnread("websites", page.key));
  const website = available.find((page) => page.domain === visitedDomain);
  const WebsiteComponent = website?.component;

  function openPage(page) {
    game.dismissBadge("websites", page.key);
    setDomain(page.domain);
    setVisitedDomain(page.domain);
  }

  function visit(event) {
    event.preventDefault();
    const address = domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
    const page = available.find((entry) => entry.domain.replace(/^www\./, "") === address);
    if (page) openPage(page);
    else setVisitedDomain("");
  }
  return (
    <div className="min-w-0 flex-1 flex flex-col">
      <form onSubmit={visit} className="flex flex-col material-out sticky top-0 z-10">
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
        {visited.length > 0 && (
          <nav aria-label="Besuchte Websites" className="flex flex-wrap items-end gap-1 px-2 pb-1 text-base sm:text-lg">
            {visited.map((page) => (
              <button
                type="button"
                key={page.key}
                aria-current={page === website ? "page" : undefined}
                onClick={() => openPage(page)}
                className="material-out active:material-in rounded-t-sm px-3 py-1 aria-[current=page]:bg-primary! aria-[current=page]:pt-2 aria-[current=page]:text-white focus-visible:outline-2"
              >
                {page.domain.replace(/^www\./, "")}
              </button>
            ))}
          </nav>
        )}
      </form>
      <div className="flex-1 material-in pt-[4px] pl-[4px] pr-[2px] pb-[2px] items-center justify-center flex">
        {WebsiteComponent ? (
          <WebsiteComponent />
        ) : website ? (
          <div dangerouslySetInnerHTML={{ __html: website.renderHtml?.(game.availableDays) ?? website.html }} />
        ) : (
          <span className="p-2">
            {visitedDomain === null ? "Gib eine Webadresse ein." : "Diese Website ist nicht erreichbar."}
          </span>
        )}
      </div>
    </div>
  );
}
