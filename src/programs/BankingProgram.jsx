import { useState } from "react";
import { bankStatements } from "../data/bankStatements";

const euros = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
const signedEuros = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", signDisplay: "exceptZero" });

export default function BankingProgram() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <h2 className="text-3xl">Money Flow · Kontoauszüge</h2>
      <div className="flex flex-wrap gap-2" aria-label="Konto auswählen">
        {bankStatements.map((account) => (
          <button
            type="button"
            key={account.id}
            aria-pressed={selected === account}
            className="material-out active:material-in px-3 py-1 aria-pressed:material-in"
            onClick={() => setSelected(account)}
          >
            {account.holder}
          </button>
        ))}
      </div>
      {selected && (
        <div className="overflow-x-auto material-in bg-white p-2">
          <table className="w-full text-left">
            <caption className="p-2 text-left">
              <span className="block font-semibold">Kontoinhaber: {selected.holder}</span>
              <span className="block">
                {selected.employer ? `Arbeitgeber: ${selected.employer}` : `Beruf: ${selected.occupation}`}
              </span>
              <span className="block">Zeitraum: {selected.period}</span>
              <span className="block">Kontotyp: {selected.type} · Währung: {selected.currency}</span>
            </caption>
            <thead>
              <tr>
                <th scope="col" className="p-2">Datum</th>
                <th scope="col" className="p-2">Buchungstext</th>
                <th scope="col" className="p-2 text-right">Betrag</th>
                <th scope="col" className="p-2 text-right">Kontostand</th>
              </tr>
            </thead>
            <tbody>
              {selected.transactions.map(({ date, description, amount, balance }) => (
                <tr key={`${date}-${description}`} className="border-t">
                  <td className="p-2">{date}</td>
                  <td className="p-2">{description}</td>
                  <td className="whitespace-nowrap p-2 text-right">{amount === null ? "–" : signedEuros.format(amount)}</td>
                  <td className="whitespace-nowrap p-2 text-right">{euros.format(balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
