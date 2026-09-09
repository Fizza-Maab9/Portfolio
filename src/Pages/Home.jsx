import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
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
          Frontend <span>Developer</span>
        </h2>

        <p className="home-description">
          I create modern, responsive and user-friendly websites
          using React, JavaScript, HTML and CSS.
        </p>

        <button className="home-buttons">

          {/* View My Work */}

          <Link
            to="/projects"
            className="primary-btn">
            View My Work
          </Link>


          {/* Contact Me */}

          <Link
            to="/contact"
            className="secondary-btn">
            Contact Me
          </Link>

        </button>

      </div>


      {/* =========================
          RIGHT IMAGE
      ========================= */}

      <div className="home-image">

        <div className="image-glow"></div>

        <div className="image-circle">

          <img
            src="/home.png"
            alt="Fizza Maab"
          />

        </div>

      </div>

    </section>
  );
};

export default Home;