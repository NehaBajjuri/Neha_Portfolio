import React from "react";
import { Link } from "react-router";
import Section from "../shared/Section";
import ExperienceItem from "../About/ExperienceItem";
import FeaturedProject from "../Projects/FeaturedProject";
import { experience, profile, skills } from "../../data/profile";
import { projects } from "../../data/projects";

function Home() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <>
      <div className="hero container">
        <div className="hero__main">
          <h1>{profile.headline}</h1>
          <p className="hero__intro">{profile.intro}</p>
          <div className="actions">
            <Link className="button button--primary" to="/#projects">
              View projects
            </Link>
            <Link className="button" to="/resume">
              Resume
            </Link>
          </div>
        </div>
        <dl className="facts">
          <div>
            <dt>Now</dt>
            <dd>
              {experience[0].role}
              <span>{experience[0].company}</span>
            </dd>
          </div>
          <div>
            <dt>Before</dt>
            <dd>
              {experience[1].role}
              <span>{experience[1].company}</span>
            </dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>
              Go services, APIs, load testing
              <span>FIX and trading workflows</span>
            </dd>
          </div>
          <div>
            <dt>Find me</dt>
            <dd className="facts__links">
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={`mailto:${profile.email}`}>Email</a>
            </dd>
          </div>
        </dl>
      </div>

      <Section title="Experience" intro={<Link to="/about">Full experience and education</Link>}>
        {experience.map((job) => (
          <ExperienceItem key={job.company} job={job} />
        ))}
      </Section>

      <section className="section" id="projects">
        <div className="container">
          <div className="section__bar">
            <h2>Projects</h2>
            <Link to="/project">All {projects.length} projects</Link>
          </div>
          {featured.map((project) => (
            <FeaturedProject key={project.id} project={project} />
          ))}
          <ul className="index">
            {others.map((p) => (
              <li key={p.id}>
                <Link to={`/project#${p.id}`}>
                  <span className="index__title">{p.title}</span>
                  <span className="index__summary">{p.summary}</span>
                  <span className="index__stack">{p.stack?.slice(0, 3).join(", ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section id="skills" title="Skills">
        <dl className="skills">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}

export default Home;
