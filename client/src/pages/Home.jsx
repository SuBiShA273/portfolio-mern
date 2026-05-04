import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">Hello, I'm</p>
      <h1>Subisha</h1>
      <h2>Computer Science Engineering Student</h2>
      <p className="lead">
        Aspiring software engineer aiming to build impactful products at a
        product-based company. I love clean code, full-stack development, and
        solving real problems.
      </p>
      <div className="cta">
        <Link to="/projects" className="btn">View Projects</Link>
        <Link to="/contact" className="btn ghost">Contact Me</Link>
      </div>
    </section>
  );
}
