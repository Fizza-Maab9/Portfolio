import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const roles = ["Frontend Developer", "Graphic Designer Expert"];

const tools = [
  "React",
  "JavaScript",
  "Figma",
  "Canva",
  "Illustrator",
  "Photoshop",
];

const Home = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  // Role text changes every 2.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="home-section">

      {/* =========================
          LEFT CONTENT
      ========================= */}

      <div className="home-content">

        <p className="home-intro">
          Hello, I'm
        </p>

        <h1>
          Fizza <span>Maab</span>
        </h1>

        <h2>
          <span key={roleIndex} className="role-text">
            {roles[roleIndex]}
          </span>
        </h2>

        <p className="home-description">
          I build modern, responsive React websites and create
          eye-catching graphic designs, from logos and posters
          to social media and branding.
        </p>


        {/* Tools */}

        <ul className="home-tools">
          {tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>


        {/* Buttons */}

        <div className="home-buttons">

          <Link
            to="/projects"
            className="primary-btn">
            View My Work
          </Link>

          <Link
            to="/contact"
            className="secondary-btn">
            Contact Me
          </Link>

        </div>

      </div>


      {/* =========================
          RIGHT IMAGE
      ========================= */}

      <div className="home-image">

        <div className="image-glow"></div>

        <div className="image-circle">

          <img
            src="/F1.png"
            alt="Fizza Maab"
          />

          <span className="image-badge badge-top">
            💻 Frontend Developer
          </span>

          <span className="image-badge badge-bottom">
            🎨 Graphic Designer
          </span>

        </div>

      </div>

    </section>
  );
};

export default Home;