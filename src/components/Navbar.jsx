import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">My Portfolio</h1>
      <div className="links">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <a href="https://github.com/GouravKumawat13" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://linkedin.com/in/GouravKumawat13" target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </nav>
  );
}

export default Navbar;
