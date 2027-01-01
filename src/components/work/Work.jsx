import "./Work.css";

function Work() {
  const experiences = [
    {
      period: "Aug 2021 - Present",
      role: "Software Developer",
      company: "Amdocs",
      location: "Pune",
      type: "current",
      highlights: [
        "Leveraged Kibana, ElasticSearchDB, Grafana, and Kubernetes in a cloud environment using Azure to manage and monitor microservices.",
        "Developed a Volumetric Alerting Module using Python, SQL, and Elastic DB. This innovative solution provided the client with a new alerting software to efficiently monitor their Microservices architecture.",
        "Demonstrated strong problem-solving skills and the ability to deliver practical and efficient solutions in a modern tech environment.",
        "Achieved 2x Azure Certifications, and working towards more..."
      ],
      tags: ["Kubernetes", "Azure", "Python", "Kibana", "Grafana", "ElasticSearch"]
    },
    {
      period: "Nov 2020 - Jul 2021",
      role: "Intern",
      company: "Telaverge Communications",
      location: "Bangalore",
      type: "completed",
      highlights: [
        "Honed skills in React.js and various front-end tools.",
        "Contributed to developing dynamic user interfaces, enhancing user experience, and collaborating with a talented team.",
        "Significantly boosted proficiency in modern web development technologies and teamwork."
      ],
      tags: ["React.js", "Frontend", "UI/UX", "Team Collaboration"]
    },
    {
      period: "Aug 2017 - Jul 2021",
      role: "Bachelor's Degree in Computer Science & Engineering",
      company: "Siliguri Institute of Technology",
      location: "Siliguri",
      type: "education",
      highlights: [
        "Actively participated in tech sessions and workshops.",
        "Competed in software competitions and hackathons, which honed my skills and fostered a collaborative spirit."
      ],
      tags: ["Computer Science", "Hackathons", "Workshops"]
    }
  ];

  return (
    <main className="work-page" id="main-content">
      <div className="work-content">
        <header className="work-intro">
          <h1 className="work-title">Experience &amp; education</h1>
          <p className="work-subtitle">
            A path through frontend development, cloud platforms and computer science.
          </p>
        </header>

        <ol className="timeline" aria-label="Career and education timeline">
          {experiences.map((exp) => {
            return (
              <li
                key={`${exp.company}-${exp.role}`}
                className={`timeline-item ${exp.type}`}
              >
                <p className="timeline-period">{exp.period}</p>
                <div className="timeline-marker" aria-hidden="true">
                  <span className={`timeline-dot ${exp.type}`} />
                  <span className="timeline-line" />
                </div>

                <article className="experience-card">
                  <header className="experience-header">
                    {exp.type === "current" && (
                      <p className="current-role-label">
                        <span className="current-role-indicator" aria-hidden="true" />
                        Current role
                      </p>
                    )}
                    <h2 className="role-title">{exp.role}</h2>
                    <p className="company-info">
                      {exp.company}, {exp.location}
                    </p>
                  </header>

                  <ul className="highlights-list">
                    {exp.highlights.map((highlight) => (
                      <li key={highlight} className="highlight-item">
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <ul className="tags-container" aria-label={`${exp.role} skills`}>
                    {exp.tags.map((tag) => (
                      <li key={tag} className="tag-badge">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>

      </div>
    </main>
  );
}

export default Work;
