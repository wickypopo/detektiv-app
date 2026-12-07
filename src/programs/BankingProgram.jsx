import { useState } from "react";
import { bankStatements } from "../data/bankStatements";

const euros = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
const signedEuros = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", signDisplay: "exceptZero" });

export default function BankingProgram() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="flex min-w-0 flex-1 flex-col bg-white text-neutral-950">
      {selected && (
        <header className="bg-red-600 px-3 py-3 sm:px-5">
          <button
            type="button"
            className="material-out bg-[#c0c0c0] px-3 py-1 text-black active:material-in"
            onClick={() => setSelected(null)}
          >
            <span aria-hidden="true">◀ </span>Zurück
          </button>
        </header>
      )}
      {selected ? (
        <div className="@container min-w-0 bg-white">
          <table aria-label={`Kontoauszug von ${selected.holder}`} className="w-full table-fixed text-left text-base [overflow-wrap:anywhere] [&_td]:px-1 [&_td]:py-2 [&_th]:px-1 [&_th]:py-2">
            <colgroup>
              <col className="w-[15%]" />
              <col className="w-[39%]" />
              <col className="w-[22%]" />
              <col className="w-[24%]" />
            </colgroup>
            <thead className="bg-red-50 text-red-900">
              <tr>
                <th scope="col">Datum</th>
                <th scope="col">Buchungs<wbr />text</th>
                <th scope="col" className="text-right">Betrag</th>
                <th scope="col" className="text-right">Konto<wbr />stand</th>
              </tr>
            </thead>
            <tbody>
              {selected.transactions.toReversed().map(({ date, description, amount, balance }) => (
                <tr key={`${date}-${description}`} className="border-t border-neutral-200 even:bg-neutral-50">
                  <td className="text-xs">{date}</td>
                  <td className="text-lg leading-snug font-bold">{description}</td>
                  <td className="text-right tabular-nums">{amount === null ? "–" : signedEuros.format(amount)}</td>
                  <td className="text-right tabular-nums">{euros.format(balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid flex-1 place-items-center bg-red-50 px-4 py-8">
          <div className="flex w-full max-w-xs flex-col gap-3 text-center">
            <h3 className="mb-1 text-xl font-bold">Kontoauszüge</h3>
            {bankStatements.map((account) => (
              <button
                type="button"
                key={account.id}
                className="material-out w-full px-4 py-3 font-semibold text-white [--color-mid:var(--color-red-600)] [--color-light:var(--color-red-400)] [--color-mid-dark:var(--color-red-700)] [--color-dark:var(--color-red-950)] hover:[--color-mid:var(--color-red-700)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 active:material-in active:[--color-mid:var(--color-red-800)]"
                onClick={() => setSelected(account)}
              >
                {account.holder}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
