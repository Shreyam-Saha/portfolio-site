import { FiExternalLink } from "react-icons/fi";
import { projects } from "@/constants/projects";
import "./Projects.css";

function Projects() {
  return (
    <main className="projects-page-container" id="main-content">
      <div className="projects-content">
        <header className="projects-header">
          <h1 className="projects-title">Featured Projects</h1>
          <p className="projects-subtitle">
            Showcasing my work in Kubernetes monitoring, cloud-native applications, and full-stack web development
          </p>
        </header>

        <section className="projects-list" aria-label="Featured projects">
          {projects.map((project) => (
            <article
              className="project-card"
              key={project.id}
              aria-labelledby={`project-title-${project.id}`}
            >
              <div className="project-card-heading">
                <h2
                  className="project-card-title"
                  id={`project-title-${project.id}`}
                >
                  {project.title}
                </h2>
                {project.featured && (
                  <span className="featured-badge">Featured</span>
                )}
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-card-footer">
                <ul
                  className="project-technologies"
                  aria-label={`${project.title} technologies`}
                >
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                <a
                  className="project-demo-link"
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View demo
                  <FiExternalLink aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

export default Projects;
