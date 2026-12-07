import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-section">

      {/* =========================
          MAIN FOOTER
      ========================= */}

      <div className="footer-container">

        {/* =========================
            INTRO
        ========================= */}

        <div className="footer-intro">

          <h2>
            Let's build something <span>amazing</span>.
          </h2>

          <p>
            I'm always open to new opportunities, creative ideas
            and exciting projects.
          </p>

        </div>


        {/* =========================
            QUICK LINKS
        ========================= */}

        <div className="footer-links">

          <h3>Quick Links</h3>

          <Link to="/">
            Home
          </Link>

          <Link to="/about">
            About
          </Link>

          <Link to="/skills">
            Skills
          </Link>

          <Link to="/projects">
            Projects
          </Link>

        </div>


        {/* =========================
            CONTACT
        ========================= */}

        <div className="footer-contact">

          <h3>Contact</h3>

          <a href="mailto:fizzamaab9@gmail.com">
            <span className="contact-icon">
              ✉
            </span>

            fizzamaab9@gmail.com
          </a>

          <a href="tel:+923417194113">
            <span className="contact-icon">
              ☎
            </span>

            +92 341 7194113
          </a>

        </div>


        {/* =========================
            FOLLOW ME
        ========================= */}

        <div className="footer-social">

          <h3>Follow Me</h3>

          <div className="social-links">

            <a
              href="https://github.com/Fizza-Maab9"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/fizza-maab-541a60434/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

          </div>

        </div>

      </div>


      {/* =========================
          BOTTOM
      ========================= */}

      <div className="footer-bottom">

        <p>
          © 2026 Fizza Maab. All Rights Reserved.
        </p>

        <p>
          Designed & Built with ❤️
        </p>

      </div>

    </footer>
  );
};

export default Footer;