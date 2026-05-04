import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const link = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <NavLink to="/" className="brand">Subisha</NavLink>
        <nav>
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/about" className={link}>About</NavLink>
          <NavLink to="/projects" className={link}>Projects</NavLink>
          <NavLink to="/contact" className={link}>Contact</NavLink>
          <NavLink to="/admin" className={link}>Admin</NavLink>
        </nav>
      </div>
    </header>
  );
}
