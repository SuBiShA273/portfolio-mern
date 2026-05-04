import React, { useEffect, useState } from "react";
import api from "../api";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/projects")
      .then((res) => setProjects(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <h1>Projects</h1>
      {loading && <p>Loading…</p>}
      {error && <p className="error">Error: {error}</p>}
      <div className="grid">
        {projects.map((p) => <ProjectCard key={p._id} project={p} />)}
      </div>
    </section>
  );
}
