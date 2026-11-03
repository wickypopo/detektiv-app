import { useState } from "react";

const websites = [
  {
    id: 1,
    domain: "www.northpole-global.com",
    title: "Northpole Global",
    html: `
      <div style="
        min-height: 100%;
        background: #c0c0c0;
        color: #000;
        box-sizing: border-box;
      ">
        <div style="
          background: #000080;
          color: #fff;
          padding: 10px;
          border-top: 2px solid #ffffff;
          border-left: 2px solid #ffffff;
          border-right: 2px solid #404040;
          border-bottom: 2px solid #404040;
          margin-bottom: 6px;
        ">
          <div style="
            display: flex;
            align-items: center;
            gap: 10px;
          ">
            <img
              src="/icons/Connections on Earth.png"
              alt="Northpole Global Logo"
              style="
                width: 52px;
                height: 52px;
                object-fit: contain;
                image-rendering: pixelated;
                flex-shrink: 0;
              "
            />

            <div>
              <div style="
                font-size: 27px;
                font-weight: bold;
                line-height: 1.1;
                margin-bottom: 4px;
              ">
                Northpole Global
              </div>

              <div style="
                font-size: 19px;
                line-height: 1.2;
                font-weight: bold;
              ">
                Connecting Christmas. Connecting Families.
              </div>
            </div>
          </div>
        </div>

        <div style="
          background: #c0c0c0;
          padding: 7px 9px;
          margin-bottom: 8px;
          border-top: 2px solid #ffffff;
          border-left: 2px solid #ffffff;
          border-right: 2px solid #404040;
          border-bottom: 2px solid #404040;
          font-size: 18px;
          line-height: 1.4;
        ">
          <div style="
            display: flex;
            flex-wrap: wrap;
            gap: 6px 18px;
          ">
            <span>Home</span>
            <span>Unternehmen</span>
            <span>Transportnetz</span>
            <span>Presse</span>
            <span>Kontakt</span>
          </div>
        </div>

        <div style="
          background: #ffffff;
          padding: 16px;
          border-top: 2px solid #808080;
          border-left: 2px solid #808080;
          border-right: 2px solid #ffffff;
          border-bottom: 2px solid #ffffff;
        ">
          <div style="
            text-align: center;
            margin-bottom: 18px;
            padding-bottom: 14px;
            border-bottom: 1px solid #808080;
          ">
            <img
              src="/icons/Connections on Earth.png"
              alt="Northpole Global"
              style="
                width: 76px;
                height: 76px;
                object-fit: contain;
                margin-bottom: 8px;
                image-rendering: pixelated;
              "
            />

            <h1 style="
              margin: 0 0 6px 0;
              font-size: 32px;
              line-height: 1.1;
              color: #000080;
            ">
              NORTHPOLE GLOBAL
            </h1>

            <div style="
              font-size: 18px;
              font-weight: bold;
              line-height: 1.3;
            ">
              Connecting Christmas. Connecting Families.
            </div>
          </div>

          <div style="
            background: #ffffcc;
            border: 1px solid #808080;
            padding: 10px;
            margin-bottom: 18px;
            font-size: 19px;
            line-height: 1.4;
          ">
            <strong>NEWS:</strong>
            Northpole Global nimmt offiziell den internationalen Betrieb auf.
          </div>

          <div style="
            font-size: 19px;
            line-height: 1.55;
          ">
            <div style="
              font-size: 20px;
              color: #000080;
              margin-bottom: 4px;
            ">
              PRESSEMITTEILUNG
            </div>

            <div style="
              font-size: 23px;
              margin-bottom: 4px;
            ">
              Northpole Global ist gestartet!
            </div>

            <div style="
              font-size: 19px;
              color: #606060;
              margin-bottom: 18px;
            ">
              Hamburg, 1. November
            </div>

            <p>
              Es ist so weit: <strong>Northpole Global</strong> nimmt offiziell
              den Betrieb auf! Das Unternehmen möchte mit einem internationalen
              Post- und Transportnetzwerk dafür sorgen, dass Weihnachtsgeschenke
              Familien auf der ganzen Welt rechtzeitig erreichen.
            </p>

            <p>
              Gründerin <strong>Frida Frost</strong> erklärt:
            </p>

            <div style="
              background: #e8e8e8;
              border-left: 4px solid #000080;
              padding: 12px;
              margin: 16px 0;
              font-style: italic;
              font-size: 19px;
            ">
              „Weihnachten kennt keine Grenzen! Wir möchten Familien verbinden
              und dafür sorgen, dass jedes Kind – unabhängig davon, wo es lebt –
              die Freude an Weihnachten erleben kann. Heute machen wir den ersten
              Schritt zu einem weltweiten Weihnachtsnetzwerk.“
            </div>

            <p>
              In den kommenden Wochen starten die ersten internationalen
              Transportverbindungen.
            </p>
          </div>

          <div style="
            margin-top: 22px;
            padding-top: 12px;
            border-top: 1px solid #808080;
            text-align: center;
            font-size: 18px;
            font-weight: bold;
            color: #000080;
          ">
            Northpole Global – Connecting Christmas. Connecting Families.
          </div>
        </div>

        <div style="
          margin-top: 6px;
          background: #c0c0c0;
          padding: 6px 8px;
          font-size: 14px;
          border-top: 2px solid #808080;
          border-left: 2px solid #808080;
          border-right: 2px solid #ffffff;
          border-bottom: 2px solid #ffffff;
          text-align: center;
        ">
          © Northpole Global 1997 | International Christmas Logistics Network
        </div>
      </div>
    `,
  },
  {
    id: 2,
    domain: "www.parcelsfirst.com",
    title: "Parcels First",
    html: `
    <div style="
      min-height: 100%;
      background: #c0c0c0;
      color: #000;
      box-sizing: border-box;
    ">
      <div style="
        background: #800000;
        color: #fff;
        padding: 10px;
        border-top: 2px solid #ffffff;
        border-left: 2px solid #ffffff;
        border-right: 2px solid #404040;
        border-bottom: 2px solid #404040;
        margin-bottom: 6px;
      ">
        <div style="
          display: flex;
          align-items: center;
          gap: 10px;
        ">
          <img
            src="/icons/Connections on Earth.png"
            alt="Parcels First"
            style="
              width: 48px;
              height: 48px;
              object-fit: contain;
              image-rendering: pixelated;
              flex-shrink: 0;
            "
          />

          <div>
            <div style="
              font-size: 27px;
              font-weight: bold;
              line-height: 1.1;
              margin-bottom: 3px;
            ">
              PARCELS FIRST
            </div>

            <div style="
              font-size: 18px;
              font-weight: bold;
              line-height: 1.2;
            ">
              Peter Present's Private Blog
            </div>
          </div>
        </div>
      </div>

      <div style="
        background: #c0c0c0;
        padding: 7px 9px;
        margin-bottom: 8px;
        border-top: 2px solid #ffffff;
        border-left: 2px solid #ffffff;
        border-right: 2px solid #404040;
        border-bottom: 2px solid #404040;
        font-size: 18px;
        line-height: 1.4;
      ">
        <div style="
          display: flex;
          flex-wrap: wrap;
          gap: 6px 18px;
        ">
          <span>Home</span>
          <span>Blog</span>
          <span>Archive</span>
          <span>About Peter</span>
          <span>Contact</span>
        </div>
      </div>

      <div style="
        background: #ffffff;
        padding: 16px;
        border-top: 2px solid #808080;
        border-left: 2px solid #808080;
        border-right: 2px solid #ffffff;
        border-bottom: 2px solid #ffffff;
      ">
        <div style="
          text-align: center;
          border-bottom: 1px solid #808080;
          padding-bottom: 14px;
          margin-bottom: 18px;
        ">
          <div style="
            font-size: 30px;
            font-weight: bold;
            color: #800000;
            line-height: 1.1;
          ">
            MAKE CHRISTMAS GREAT AGAIN!
          </div>

          <div style="
            font-size: 17px;
            margin-top: 6px;
            color: #606060;
          ">
            Eintrag auf dem privaten Blog von Peter Present
          </div>
        </div>

        <div style="
          background: #ffffcc;
          border: 1px solid #808080;
          padding: 8px 10px;
          margin-bottom: 18px;
          font-size: 17px;
        ">
          <strong>Veröffentlicht am:</strong>
          30. November, 22:47 Uhr
        </div>

        <div style="
          font-size: 19px;
          line-height: 1.55;
        ">
          <p>
            Ich habe lange genug zugesehen. Während diese sogenannten Experten
            und Weihnachtsmanager von Northpole Global unser Weihnachtsfest
            Stück für Stück verändern, verschwinden Geschenke, werden Traditionen
            mit Füßen getreten und niemand übernimmt die Verantwortung.
          </p>

          <p>
            <strong>Frida Frost</strong> und ihre internationalen Helfer glauben
            offenbar, sie könnten mit ihren großen Plänen einfach alles bestimmen.
            Damit ist jetzt Schluss!
          </p>

          <p>
            Ich werde mir diese Missstände persönlich ansehen und dafür sorgen,
            dass endlich jemand aufräumt. Ich werde herausfinden, wer hinter diesem
            Chaos steckt – und ich werde nicht tatenlos zusehen, wie unser
            Weihnachtsfest zerstört wird.
          </p>

          <div style="
            background: #eeeeee;
            border-left: 4px solid #800000;
            padding: 12px;
            margin: 16px 0;
            font-style: italic;
            font-weight: bold;
          ">
            Wer glaubt, sich mir in den Weg stellen zu können, sollte sich das gut
            überlegen.
          </div>

          <p>
            Manche Dinge lassen sich nicht mit freundlichen Worten regeln. Und
            manchmal muss man eben selbst dafür sorgen, dass wieder Ordnung
            herrscht.
          </p>

          <p style="
            font-weight: bold;
            color: #800000;
          ">
            Es wird Konsequenzen geben. Darauf könnt ihr euch verlassen.
          </p>

          <div style="
            margin-top: 22px;
            padding: 12px;
            background: #800000;
            color: white;
            border-top: 2px solid #ffffff;
            border-left: 2px solid #ffffff;
            border-right: 2px solid #404040;
            border-bottom: 2px solid #404040;
            text-align: center;
            font-size: 21px;
            font-weight: bold;
          ">
            AMERICA FIRST. CHRISTMAS FIRST.
          </div>

          <div style="
            margin-top: 18px;
            text-align: right;
            font-size: 19px;
            font-weight: bold;
          ">
            Peter Present
          </div>
        </div>
      </div>

      <div style="
        margin-top: 6px;
        background: #c0c0c0;
        padding: 6px 8px;
        font-size: 14px;
        border-top: 2px solid #808080;
        border-left: 2px solid #808080;
        border-right: 2px solid #ffffff;
        border-bottom: 2px solid #ffffff;
        text-align: center;
      ">
        Parcels First © 1997 · Personal homepage of Peter Present
      </div>
    </div>
  `,
  },
];

export default function InternetProgram() {
  const [domain, setDomain] = useState("");
  const [website, setWebsite] = useState(null);
  function visit() {
    console.log("website: " + domain);
    websites.map((website) => {
      if (website.domain === domain) {
        setWebsite(website);
      } else {
        setWebsite(null);
      }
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
