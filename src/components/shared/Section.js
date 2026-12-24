import React from "react";

// Heading in a narrow left column, content on the right. Stacks on small screens.
function Section({ id, title, intro, children }) {
  return (
    <section className="section" id={id}>
      <div className="container section__grid">
        <div className="section__head">
          <h2>{title}</h2>
          {intro && <p>{intro}</p>}
        </div>
        <div className="section__body">{children}</div>
      </div>
    </section>
  );
}

export default Section;
