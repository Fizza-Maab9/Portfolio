import { useState } from "react";
import skillsData from "../api/skillsData.json";
import "./Skills.css";

const categories = ["All", "Development", "Design"];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <div>
      <section className="skills-section" id="skills">

        {/* Header */}
        <div className="skills-header">

          <p className="skills-label">
            MY EXPERTISE
          </p>

          <h1>
            My <span>Skills</span>
          </h1>

          <div className="skills-line"></div>

          <p className="skills-intro">
            From building React applications to designing logos,
            posters and user interfaces, I combine code and
            creativity in every project.
          </p>

        </div>


        {/* Category Tabs */}
        <div className="skills-tabs">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category
                  ? "skills-tab active"
                  : "skills-tab"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}

        </div>


        {/* Skills Cards */}
        <div className="skills-grid">

          {filteredSkills.map((skill, index) => (

            <div
              className="skill-card"
              key={`${activeCategory}-${skill.id}`}
              style={{
                animationDelay: `${index * 0.12}s`,
              }}
            >

              {/* Top */}
              <div className="skill-top">

                <div className="skill-icon">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="skill-img"
                  />
                </div>

                <div className="skill-title">

                  <h2>
                    {skill.name}
                  </h2>

                  <p>
                    {skill.level}
                  </p>

                </div>

                <span className="skill-percentage">
                  {skill.percentage}%
                </span>

              </div>


              {/* Progress */}
              <div className="skill-progress">

                <div
                  className="skill-progress-bar"
                  style={{
                    width: `${skill.percentage}%`,
                  }}
                ></div>
              </div>

            </div>

          ))}

        </div>


        {/* Bottom Text */}
        <div className="skills-bottom">

          <div className="skills-bottom-icon">
            *
          </div>

          <div>

            <h3>
              Always Learning
            </h3>

            <p>
              Technology keeps evolving and so do I.
              I'm always exploring new tools and techniques...
            </p>

          </div>

        </div>

      </section>
    </div>
  );
};

export default Skills;