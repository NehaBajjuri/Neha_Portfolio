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

// Two resting orders at one price show price-time priority.
const rows = [
  { step: "First in line", id: "BUY-1", text: "Buy 100 at 190.00", open: 100, filled: 0 },
  { step: "Second in line", id: "BUY-2", text: "Buy 100 at 190.00", open: 100, filled: 0 },
  { step: "Sell 150 arrives", id: "BUY-1", text: "100 filled", open: 0, filled: 100 },
  { step: "Remaining 50", id: "BUY-2", text: "50 filled, 50 still open", open: 50, filled: 50 },
];

export function MatchExample() {
  return (
    <figure className="match">
      <ol>
        {rows.map((row) => (
          <li key={`${row.step}-${row.id}`}>
            <span className="match__step">{row.step}</span>
            <span className="match__order">
              <code>{row.id}</code> {row.text}
            </span>
            <span className="match__bar" aria-hidden="true">
              {row.filled > 0 && <i className="match__filled" style={{ width: `${row.filled}%` }} />}
              {row.open > 0 && <i className="match__open" style={{ width: `${row.open}%` }} />}
            </span>
          </li>
        ))}
      </ol>
      <figcaption>Example: at the same price, the order that arrived first fills first.</figcaption>
    </figure>
  );
}
