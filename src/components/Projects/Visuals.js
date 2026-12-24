import React from "react";

export function Flow({ steps, title }) {
  return (
    <ol className={steps.some((s) => s[1]) ? "flow flow--detailed" : "flow"} aria-label={`How ${title} works`}>
      {steps.map(([name, note]) => (
        <li key={name}>
          <span className="flow__name">{name}</span>
          {note && <span className="flow__note">{note}</span>}
        </li>
      ))}
    </ol>
  );
}

// The worked example from GoTrade's own cmd/server/main.go.
const rows = [
  { step: "Resting on the book", id: "BUY-1", text: "Buy 100 at 190.00", open: 100, filled: 0 },
  { step: "Incoming order", id: "SELL-1", text: "Sell 50 at 190.00", open: 50, filled: 0 },
  { step: "After the match", id: "BUY-1", text: "50 filled, 50 still open", open: 50, filled: 50 },
];

export function MatchExample() {
  return (
    <figure className="match">
      <ol>
        {rows.map((row) => (
          <li key={row.step}>
            <span className="match__step">{row.step}</span>
            <span className="match__order">
              <code>{row.id}</code> {row.text}
            </span>
            <span className="match__bar" aria-hidden="true">
              {row.filled > 0 && <i className="match__filled" style={{ width: `${row.filled}%` }} />}
              <i className="match__open" style={{ width: `${row.open}%` }} />
            </span>
          </li>
        ))}
      </ol>
      <figcaption>The example order that ships with the code: a partial fill at 190.00.</figcaption>
    </figure>
  );
}
