import { Link } from "react-router-dom";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import profileImage from "../../assets/profile.jpg";
import { projects } from "@/constants/projects";
import "./Home.css";

function Home() {
  const techStack = [
    "React",
    "Kubernetes",
    "Terraform",
    "Docker",
    "Azure",
    "Python",
    "ELK Stack",
    "Grafana",
    "Elastic"
  ];

  const socialLinks = [
    {
      name: "GitHub",
      icon: SiGithub,
      url: "https://github.com/Shreyam-Saha"
    },
    {
      name: "LinkedIn",
      icon: SiLinkedin,
      url: "https://www.linkedin.com/in/shreyam-saha/"
    },
    {
      name: "X (Twitter)",
      icon: SiX,
      url: "https://x.com/coder_panda_"
    }
  ];

  return (
    <main className="home-container" id="main-content">
      <div className="home-content">
        <section className="hero-grid" aria-labelledby="profile-name">
          <div className="hero-copy">
            <h1 className="profile-name" id="profile-name">
              Shreyam Saha
            </h1>
            <p className="profile-title">
              Software developer building cloud and platform tools.
            </p>
            <p className="bio-text">
              I work across cloud infrastructure, observability and developer
              tooling—turning complex systems into tools people can use.
            </p>

            <div className="hero-actions">
              <a className="primary-action" href="#selected-work">
                See selected projects
                <FiArrowDownRight aria-hidden="true" />
              </a>
              <Link className="secondary-action" to="/contact">
                Get in touch
              </Link>
            </div>

          </div>

          <div className="hero-portrait">
            <img
              src={profileImage}
              alt="Shreyam Saha"
              className="profile-image"
            />
          </div>
        </section>

        <div className="profile-details">
          <section className="tech-stack-section" aria-labelledby="tech-stack-heading">
            <h2 className="section-title" id="tech-stack-heading">
              Tools I work with
            </h2>
            <ul className="tech-stack">
              {techStack.map((tech) => (
                <li className="tech-item" key={tech}>
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          <nav className="social-links" aria-labelledby="socials-heading">
            <h2 className="section-title" id="socials-heading">
              Socials
            </h2>
            <div className="social-link-list">
              {socialLinks.map((link) => (
                <a
                  className="social-link"
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <link.icon aria-hidden="true" />
                  {link.name}
                </a>
              ))}
            </div>
          </nav>
        </div>

        <section className="selected-work" id="selected-work" aria-labelledby="work-heading">
          <div className="work-heading-row">
            <h2 className="work-heading" id="work-heading">
              Selected projects
            </h2>
            <Link className="all-projects-link" to="/projects">
              All projects
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          <div className="project-list">
            {projects.filter((project) => project.featured).map((project) => (
              <article className="project-preview" key={project.id}>
                <div className="project-preview-heading">
                  <h3 className="project-title">{project.title}</h3>
                  <a
                    className="project-demo-link"
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open demo
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                </div>
                <p className="project-summary">{project.description}</p>
                <ul className="project-tech-list" aria-label={`${project.title} technologies`}>
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Home;
