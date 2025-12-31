import './Experience.css';

const experiences = [
  {
    id: 1,
    company: 'Smartfalcon LLP',
    position: 'Blockchain Developer / Full Stack Developer',
    period: '2024 September - Present',
    duties: [
      'Worked on Decentralized Identity (DID) solutions for the IonLedger project, implementing secure identity workflows using W3C DID standards and ACA-Py',
      'Developed scalable frontend applications with React and high-performance backend services in Golang, integrating Keycloak for authentication and user management',
      'Currently contributing to the BSNL Mobile App (SIM Issuance Platform) using Flutter for mobile development and Golang for backend services',
      'Utilized PostgreSQL (pgAdmin), Apache Kafka, and Nginx with SSL/TLS to ensure secure, scalable, and production-ready deployments'
    ]
  }
];

const devopsSkills = [
  'Docker & Kubernetes (containerization and orchestration)',
  'Nginx (Reverse Proxy, SSL/TLS configuration)'
];

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Work Experience</h2>
        <div className="experience-items">
          {experiences.map((exp, idx) => (
            <div key={exp.id} className="experience-item">
              <div className="experience-header">
                <div>
                  <h3>{exp.position}</h3>
                  <p className="company-name">{exp.company}</p>
                </div>
                <span className="period">{exp.period}</span>
              </div>
              <ul className="duties-list">
                {exp.duties.map((duty, idx) => (
                  <li key={idx}>{duty}</li>
                ))}
              </ul>
              <div className="devops-section">
                <h4>DevOps & Deployment Skills</h4>
                <ul className="devops-list">
                  {devopsSkills.map((skill, idx) => (
                    <li key={idx}>{skill}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
