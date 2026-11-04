import { useState } from "react";
import { websites } from "../data/data";

export default function InternetProgram() {
  const [domain, setDomain] = useState("");
  const [website, setWebsite] = useState(null);
  function visit() {
    console.log("website: " + domain);

    websites.map((website) => {
      const foundWebsite = websites.find(
        (website) => website.domain === domain,
      );
      setWebsite(foundWebsite || null);
    });

    console.log(website);
  }
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex flex-col material-out sticky top-0">
        <label className="flex items-center gap-2 p-2">
          Adress:
          <input
            className="flex-1 material-in bg-white text-black pl-2 py-2 focus:outline-2 focus:outline-dark"
            type="text"
            name="domain"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="www.domain.com"
          />
          <button
            onClick={visit}
            className="primary-out active:primary-in text-white p-2"
          >
            go
          </button>
        </label>
      </div>
      <div className="flex-1 material-in pt-[4px] pl-[4px] pr-[2px] pb-[2px] items-center justify-center flex">
        {website ? (
          <div dangerouslySetInnerHTML={{ __html: website.html }} />
        ) : (
          <span>Diese Website existiert leider nicht...</span>
        )}
      </div>
    </div>
  );
}
