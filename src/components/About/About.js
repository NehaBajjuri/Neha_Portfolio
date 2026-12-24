import React from "react";
import { Link } from "react-router-dom";
import Section from "../shared/Section";
import ExperienceItem from "./ExperienceItem";
import { education, experience, interests } from "../../data/profile";

function About() {
  return (
    <>
      <div className="page-head container">
        <h1>Experience</h1>
        <p>
          I’m a software engineer in Hyderabad. I work on how trading systems behave under load, and I like building
          the tools and backend services that make that work repeatable.
        </p>
      </div>
      <Section title="Work">
        {experience.map((job) => (
          <ExperienceItem key={job.company} job={job} detailed />
        ))}
      </Section>
      <Section title="Education">
        <article className="job">
          <header className="job__head">
            <h3>{education.school}</h3>
            <p className="job__dates">{education.dates}</p>
            <p className="job__role">{education.degree}</p>
            <p className="job__area">
              {education.place}. {education.grade}
            </p>
          </header>
        </article>
      </Section>
      <Section title="Outside work">
        <p>{interests}</p>
        <p>
          <Link to="/resume">See my resume</Link>
        </p>
      </Section>
    </>
  );
}

export default About;
