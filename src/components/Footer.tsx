import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Sneha Kolimi</h4>
            <p>Blockchain Developer & Full Stack Developer</p>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:9392894739">9392894739</a></li>
              <li><a href="mailto:snehakolimi31012003@gmail.com">snehakolimi31012003@gmail.com</a></li>
              <li>1-54, Kamareddy, Telangana</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#skills">Skills</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-divider"></div>
        <div className="footer-bottom">
          <p>&copy; 2024 Sneha Kolimi. All rights reserved.</p>
          <p>Designed with care</p>
        </div>
      </div>
    </footer>
  );
}
