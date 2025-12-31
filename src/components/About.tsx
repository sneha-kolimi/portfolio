import './About.css';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I am a passionate Blockchain Developer with a strong foundation in building scalable
              web and mobile applications. With expertise in modern frameworks like React and React Native,
              combined with robust backend development using Go and Python, I create end-to-end solutions
              that solve real-world problems.
            </p>
            <p>
              My journey in tech has equipped me with deep knowledge of database design (PostgreSQL, MongoDB),
              API development, and secure deployment practices. I'm particularly interested in Decentralized Identity
              (DID) solutions and blockchain frameworks, where I actively work on innovative projects.
            </p>
            <p>
              Currently at Smartfalcon LLP, I contribute to cutting-edge projects including the IonLedger
              Decentralized Identity platform and the BSNL Mobile App for SIM Issuance. I'm driven by the
              opportunity to build technology that makes an impact.
            </p>
          </div>
          <div className="about-highlight">
            <div className="highlight-item">
              <h4>Development Stack</h4>
              <p>React, React Native, Flutter, Golang, Python, TypeScript</p>
            </div>
            <div className="highlight-item">
              <h4>Backend & Database</h4>
              <p>PostgreSQL, MongoDB, Golang, Python, Apache Kafka</p>
            </div>
            <div className="highlight-item">
              <h4>DevOps & Infrastructure</h4>
              <p>Docker, Kubernetes, Nginx, SSL/TLS, Keycloak</p>
            </div>
            <div className="highlight-item">
              <h4>Specialization</h4>
              <p>Blockchain, DID Solutions, Full Stack Development</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
