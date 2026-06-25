import './About.css'

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              Aspiring full‑stack developer with a strong foundation in building modern web applications. 
              Skilled in both frontend and backend development, I aim to create seamless user experiences supported by efficient server‑side logic
              , while continuously learning and growing in the field of software engineering.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <span className="highlight-icon">🎯</span>
                <div>
                  <h3>Problem Solving</h3>
                  <p>Approach complex challenges with creative, efficient solutions</p>
                </div>
              </div>

              

              <div className="highlight-item">
                <span className="highlight-icon">⚡</span>
                <div>
                  <h3>Performance</h3>
                  <p>Optimize applications for speed, scalability, and user experience</p>
                </div>
              </div>

              <div className="highlight-item">
                <span className="highlight-icon">🛠️</span>
                <div>
                  <h3>Clean Code</h3>
                  <p>Write maintainable, well-documented code following best practices</p>
                </div>
              </div>

              <div className="highlight-item">
                <span className="highlight-icon">🚀</span>
                <div>
                  <h3>Innovation</h3>
                  <p>Stay updated with latest technologies and industry trends</p>
                </div>
              </div>
            </div>

            <p className="about-closing">
              I'm always excited to collaborate on projects that challenge me to learn and grow. 
              Whether it's a small feature or a complete application, I bring dedication and 
              attention to detail to every project.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-number">7+</div>
              <div className="stat-label">Languages</div>
            </div>

            <div className="stat-card">
              <div className="stat-number">2</div>
              <div className="stat-label">Projects Completed</div>
            </div>

            <div className="stat-card">
              <div className="stat-number">∞</div>
              <div className="stat-label">Growth Mindset</div>
            </div>

            <div className="stat-card">
              <div className="stat-number">100%</div>
              <div className="stat-label">Dedication</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
