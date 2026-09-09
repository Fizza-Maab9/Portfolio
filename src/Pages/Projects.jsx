import projectsData from "../api/projectsData.json";
import "./Projects.css";

const Projects = () => {
  return (
    <section className="projects-section" id="projects">

      {/* HEADER */}
      <div className="projects-header">
        <p className="projects-label">
          MY WORK
        </p>

        <h1>
          My <span>Projects</span>
        </h1>

        <div className="projects-line"></div>

        <p className="projects-intro">
          Here are some of the projects I've created while
          learning and building modern web experiences...
        </p>
      </div> 


      {/* PROJECT CARDS */}
      <div className="projects-grid">

        {projectsData.map((project) => (

          <article
            className="project-card"
            key={project.id}
          >

            {/* IMAGE */}
            <div className="project-image">

              <img
                src={project.image}
                alt={project.title}
              />

              <div className="project-overlay">

                <a
                  href={project.liveUrl}
                  className="project-view"
                >
                  View Project →
                </a>

              </div>

              <span className="project-number">
                0{project.id}
              </span>

            </div>


            {/* CONTENT */}
            <div className="project-content">

              <p className="project-category">
                {project.category}
              </p>

              <h2>
                {project.title}
              </h2>

              <p className="project-description">
                {project.description}
              </p>


              {/* TECHNOLOGIES */}
              <div className="project-tech">

                {(project.technologies || []).map((tech) => (
                  <span key={tech}>
                    {tech}
                  </span>
                ))}

              </div>


              {/* FOOTER */}
              <div className="project-footer">

                <a
                  href={project.liveUrl}
                  className="project-link"
                >
                  Explore Project
                  <span>↗</span>
                </a>

              </div>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
};

export default Projects;