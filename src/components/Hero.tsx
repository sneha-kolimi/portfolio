import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Sneha Kolimi</h1>
        <p className="hero-subtitle">Blockchain Developer / Full Stack Developer</p>
        <p className="hero-description">
          Building scalable web and mobile applications with expertise in React, TypeScript, Golang,
          and blockchain technologies
        </p>
        <div className="hero-contact">
          <a href="tel:9392894739" className="contact-link">
            <span className="contact-icon">📱</span> 9392894739
          </a>
          <a href="mailto:snehakolimi31012003@gmail.com" className="contact-link">
            <span className="contact-icon">📧</span> snehakolimi31012003@gmail.com
          </a>
          <a href="#" className="contact-link">
            <span className="contact-icon">📍</span> 1-54, Kamareddy, Telangana
          </a>
        </div>
        <div className="hero-cta">
          <a href="#experience" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-secondary">Get In Touch</a>
        </div>
      </div>
      <div className="hero-decoration">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
      </div>
    </section>
  );
}
