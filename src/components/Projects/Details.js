import React from "react";

function Details({ project }) {
  return (
    <details className="details">
      <summary>
        How it works<span className="visually-hidden">: {project.title}</span>
      </summary>
      <dl>
        {project.details.map(([term, text]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

export default Details;
