import React from "react";
import Tags from "../shared/Tags";

// `detailed` shows every bullet and the stack; otherwise a short summary and one figure.
function ExperienceItem({ job, detailed = false }) {
  return (
    <article className="job">
      <header className="job__head">
        <h3>{job.company}</h3>
        <p className="job__dates">{job.dates}</p>
        <p className="job__role">{job.role}</p>
        <p className="job__area">{job.area}</p>
      </header>
      {detailed ? (
        <>
          <ul className="points">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Tags items={job.stack} />
        </>
      ) : (
        <div className="job__brief">
          <p>{job.summary}</p>
          <p className="figure">
            <strong>{job.figure.value}</strong> <span>{job.figure.label}</span>
          </p>
        </div>
      )}
    </article>
  );
}

export default ExperienceItem;
