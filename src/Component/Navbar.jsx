import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ darkMode, handleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Theme change
  const toggleTheme = () => {
    handleTheme();
  };

  // Menu close
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${darkMode ? "dark" : "light"}`}>

      {/* =========================
          LOGO
      ========================= */}
      <NavLink
        to="/"
        className="logo"
        onClick={closeMenu}
      >
        <img className="img"
          src="/logo.png"
          alt="Fizza Logo"
        />
      </NavLink>


      {/* =========================
          NAV LINKS
      ========================= */}
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>

        <NavLink
          to="/"
          onClick={closeMenu}
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          onClick={closeMenu}
        >
          About
        </NavLink>

        <NavLink
          to="/skills"
          onClick={closeMenu}
        >
          Skills
        </NavLink>

        <NavLink
          to="/projects"
          onClick={closeMenu}
        >
          Projects
        </NavLink>

        <NavLink
          to="/contact"
          onClick={closeMenu}
        >
          Contact
        </NavLink>

      </div>


      {/* =========================
          RIGHT SIDE
      ========================= */}
      <div className="nav-actions">

        {/* Theme Button */}
        <button
          className="theme-btn"
          onClick={toggleTheme}
          aria-label="Toggle Theme"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>


        {/* Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Navigation Menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>

    </nav>
  );
};

export default Navbar;