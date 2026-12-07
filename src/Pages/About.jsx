import { Link } from "react-router-dom";
import "./About.css";

const tools = [
  "React",
  "JavaScript",
  "Figma",
  "Canva",
  "Illustrator",
  "Photoshop",
];

const About = () => {
  return (
    <section className="about-section" id="about">

      <div className="about-container">

        {/* =========================
            IMAGE SIDE
        ========================= */}

        <div className="about-image-area">

          <div className="about-image-glow"></div>

          <div className="about-image-box">
            <img
              src="/F2.png"
              alt="Fizza Maab"
            />
          </div>

        </div>

        <div className="about-content">

          <p className="about-label">
            GET TO KNOW ME
          </p>

          <h1>
            About <span>Me</span>
          </h1>

          <div className="about-line"></div>

          <h2>
            I'm a <span>Frontend Developer</span> &{" "}
            <span>Graphic Designer Expert</span>
          </h2>

          <p className="about-description">
            I build modern, responsive and user-friendly websites
            with React, turning ideas into fast and interactive
            digital experiences.
          </p>

          <p className="about-description">
            Along with coding, I design logos, posters, social media
            posts and user interfaces using Canva, Figma, Adobe
            Illustrator and Photoshop. This mix of code and
            creativity helps me deliver websites that look great
            and work smoothly.
          </p>


          {/* =========================
              TOOLS
          ========================= */}

          <ul className="about-tools">
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>


          {/* =========================
              INFO CARDS
          ========================= */}

          <div className="about-info">

            <div className="about-info-card">
              <span>01</span>
              <h3>Development</h3>
              <p>React & responsive websites</p>
            </div>

            <div className="about-info-card">
              <span>02</span>
              <h3>Design</h3>
              <p>Logos, posters & UI</p>
            </div>

            <div className="about-info-card">
              <span>03</span>
              <h3>Dedicated</h3>
              <p>Always learning & growing</p>
            </div>

          </div>


          {/* =========================
              BUTTON
          ========================= */}

          <Link to="/contact" className="about-button">
            Let's Work Together
            <span>→</span>
          </Link>

        </div>

      </div>

    </section>
  );
};
export default About;