
import { Link } from "react-router-dom";
import "./About.css";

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
              src="/about.png"
              alt="About Me"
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
            I'm a Passionate <span>Frontend Developer</span>
          </h2>

          <p className="about-description">
            I’m a passionate Frontend Developer who loves creating
            modern, responsive and user-friendly websites. I enjoy
            turning ideas into beautiful and interactive digital
            experiences.
          </p>

          <p className="about-description">
            I work with modern web technologies and continuously
            improve my skills by building real-world projects.
            My goal is to create websites that look great and
            provide a smooth user experience.
          </p>


          {/* =========================
              INFO CARDS
          ========================= */}

          <div className="about-info">

            <div className="about-info-card">
              <span>01</span>
              <h3>Creative</h3>
              <p>Modern & unique ideas</p>
            </div>

            <div className="about-info-card">
              <span>02</span>
              <h3>Responsive</h3>
              <p>Works on every screen</p>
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