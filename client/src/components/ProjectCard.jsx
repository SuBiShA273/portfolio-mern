import React from "react";

export default function ProjectCard({ project }) {
  return (
    <article className="card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tags">
        {(project.techStack || []).map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
      <div className="links">
        {project.githubLink && (
          <a href={project.githubLink} target="_blank" rel="noreferrer">GitHub</a>
        )}
        {project.liveLink && (
          <a href={project.liveLink} target="_blank" rel="noreferrer">Live</a>
        )}
      </div>
    </article>
  );
}
