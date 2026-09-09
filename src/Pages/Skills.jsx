import skillsData from "../api/skillsData.json";
import "./Skills.css";

const Skills = () => {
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
            I continuously improve my technical skills by learning,
            practicing and building real-world projects...
          </p>

        </div>


        {/* Skills Cards */}
        <div className="skills-grid">

          {skillsData.map((skill, index) => (

            <div
              className="skill-card"
              key={skill.id}
              style={{
                animationDelay: `${index * 0.12}s`,
              }}
            >

              {/* Top */}
              <div className="skill-top">

                <div className="skill-icon">
                  {skill.icon}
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