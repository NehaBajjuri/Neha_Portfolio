import React from "react";
import Tags from "../shared/Tags";
import Details from "./Details";
import { Flow, MatchExample } from "./Visuals";

function FeaturedProject({ project }) {
  return (
    <article className="feature" id={project.id}>
      <div className="feature__text">
        <p className="meta">
          {project.category}, {project.status.toLowerCase()}{project.year && `, ${project.year}`}
        </p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <Tags items={project.stack} />
        {project.repo && (
          <p>
            <a href={project.repo} target="_blank" rel="noopener noreferrer">
              View code<span className="visually-hidden"> for {project.title}</span>
            </a>
          </p>
        )}
      </div>
      <div className="feature__visual">
        {project.visual === "match" ? <MatchExample /> : <Flow steps={project.flow} title={project.title} />}
      </div>
      <Details project={project} />
    </article>
  );
}

export default FeaturedProject;
