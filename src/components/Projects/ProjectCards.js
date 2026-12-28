import React from "react";
import Tags from "../shared/Tags";
import Details from "./Details";
import { Flow } from "./Visuals";

// Every part after the summary is optional, so a project can be listed before its write-up is done.
function ProjectCard({ project }) {
  return (
    <article className="card" id={project.id}>
      {(project.image || project.flow) && (
        <div className="card__visual">
          {project.image ? (
            <img {...project.image} alt={project.image.alt} loading="lazy" />
          ) : (
            <Flow steps={project.flow} title={project.title} />
          )}
        </div>
      )}
      <p className="meta">
        {project.category}, {project.status.toLowerCase()}{project.year && `, ${project.year}`}
      </p>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      {project.stack && <Tags items={project.stack} />}
      {project.details && <Details project={project} />}
      {project.repo && (
        <p className="card__link">
          <a href={project.repo} target="_blank" rel="noopener noreferrer">
            View code<span className="visually-hidden"> for {project.title}</span>
          </a>
        </p>
      )}
    </article>
  );
}

export default ProjectCard;
