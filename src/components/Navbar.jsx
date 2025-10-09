import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">My Portfolio</h1>
      <div className="links">
        <a href="react_portfolio\my-portfolio\src\pages\About.jsx">About</a>
        <a href="react_portfolio\my-portfolio\src\pages\Projects.jsx#projects">Projects</a>
        <a href="react_portfolio\my-portfolio\src\pages\Contact.jsx">Contact</a>
        <a href="https://github.com/GouravKumawat13" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/gourav-kumawat/" target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </nav>
  );
}

export default Navbar;
