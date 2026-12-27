import { Award, CheckCircle, Clock, ExternalLink } from "lucide-react";
import certificationCardData from "../../constants/certification";
import "./Certifications.css";

function Certifications() {
  return (
    <main className="certifications-page">
      <div className="certifications-content">
        <header className="certifications-header">
          <Award className="certifications-award-icon" aria-hidden="true" />
          <div>
            <h1 className="certifications-title">Certifications &amp; Achievements</h1>
            <p className="certifications-subtitle">
              Professional certifications and continuous learning journey
            </p>
          </div>
        </header>

        <section className="certifications-section" aria-labelledby="credentials-heading">
          <h2 className="certifications-section-title" id="credentials-heading">
            Credentials
          </h2>

          <div className="certifications-grid">
            {certificationCardData.map((cert) => {
              const isCompleted = cert.status === "Completed";
              const StatusIcon = isCompleted ? CheckCircle : Clock;

              return (
                <article className="certification-card" key={cert.title}>
                  <div className="certification-details">
                    <div className="cert-image-container">
                      <img src={cert.img} alt="" className="cert-image" />
                    </div>

                    <div className="cert-content">
                      <h3 className="cert-title">{cert.title}</h3>
                      <span
                        className={`status-badge ${isCompleted ? "completed" : "in-progress"}`}
                      >
                        <StatusIcon className="status-icon" aria-hidden="true" />
                        {cert.status}
                      </span>
                    </div>
                  </div>

                  <div className="cert-footer">
                    {cert.link ? (
                      <a
                        className="view-credential-link"
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${cert.title} credential`}
                      >
                        View credential
                        <ExternalLink className="link-icon" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="no-link-text">Credential pending</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <footer className="certifications-footer">
          <p className="footer-text">More certifications in progress...</p>
        </footer>
      </div>
    </main>
  );
}

export default Certifications;
