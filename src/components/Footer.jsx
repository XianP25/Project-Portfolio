import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#about">About Me</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#experience">Experience</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Resources</h4>
            <ul className="footer-links">
              <li><a href="#">Resume</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="https://github.com/XianP25">GitHub</a></li>
              <li><a href="#">LinkedIn</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul className="footer-links">
              <li><a href="#">Web Development</a></li>
              <li><a href="#">API Development</a></li>
              <li><a href="#">Consultation</a></li>
              <li><a href="#">Code Review</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; {currentYear} All rights reserved. Designed & Built with <span className="heart">❤️</span> by Me
          </p>
          <p className="footer-credit">
            Built with React, Vite, and modern web technologies
          </p>
        </div>
      </div>
    </footer>
  )
}
