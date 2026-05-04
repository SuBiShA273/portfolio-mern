import React from "react";

export default function About() {
  return (
    <section>
      <h1>About Me</h1>

      <h2>Education</h2>
      <p>Computer Science Engineering Student</p>

      <h2>Goal</h2>
      <p>To become a software engineer in a product-based company.</p>

      <h2>Skills</h2>
      <div className="skills">
        <div>
          <h3>Languages</h3>
          <ul><li>C++</li><li>Java</li><li>Python</li></ul>
        </div>
        <div>
          <h3>Frameworks</h3>
          <ul><li>Spring Boot</li><li>React</li></ul>
        </div>
        <div>
          <h3>Databases</h3>
          <ul><li>MySQL</li><li>MongoDB</li></ul>
        </div>
        <div>
          <h3>Version Control</h3>
          <ul><li>Git</li><li>GitHub</li></ul>
        </div>
      </div>
    </section>
  );
}
