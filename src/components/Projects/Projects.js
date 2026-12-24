import React from "react";
import FeaturedProject from "./FeaturedProject";
import ProjectCard from "./ProjectCards";
import { projects } from "../../data/projects";

function Projects() {
  return (
    <>
      <div className="page-head container">
        <h1>Projects</h1>
        <p>Trading and fintech systems first, then full-stack and backend work. Open “How it works” for the technical detail.</p>
      </div>
      <section className="section" aria-label="All projects">
        <div className="container">
          {projects.filter((p) => p.featured).map((p) => (
            <FeaturedProject key={p.id} project={p} />
          ))}
          <div className="card-grid">
            {projects.filter((p) => !p.featured).map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Projects;
