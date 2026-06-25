import './Journey.css'

export default function Journey() {
  const experiences = [
    {
      id: 1,
      role: 'Bachelor of Science in Information Technology',
      company: 'Central Luzon College of Science and Technology',
      period: '2021 – 2026',
      description: 'Completed my degree with a focus on web development, databases, and software engineering.',
      achievements: [
        'Built academic projects using HTML, CSS, JavaScript, PHP, and MySQL',
        'Learned fundamentals of frontend and backend development',
        'Collaborated with classmates on system design and testing'
      ]
    },
    {
      id: 2,
      role: 'Skill Development',
      company: 'Self-Learning & Online Courses',
      period: '2023 – Present',
      description: 'Continuously learning modern frameworks and tools to strengthen my full-stack skills.',
      achievements: [
        'Explored React and Node.js for dynamic web applications',
        'Practiced Git/GitHub for version control',
        'Studied responsive design and accessibility best practices'
      ]
    },
    {
      id: 3,
      role: 'Future Collaborations',
      company: 'To Be Written Together',
      period: 'Upcoming',
      description: 'This space is reserved for the experiences we will create together in my professional journey.',
      achievements: [
        'Contribute to impactful projects',
        'Gain hands-on industry experience',
        'Grow as a software engineer through collaboration'
      ]
    }
  ]

  return (
    <section className="experience-section" id="journey">
      <div className="container">
        <h2 className="section-title">Journey & Growth</h2>
        <p className="section-description">
          A timeline of my academic path, skill development, and the experiences we'll fulfill together in the future
        </p>

        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div key={exp.id} className={`timeline-item ${idx % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-marker">
                <div className="timeline-dot"></div>
                <div className="timeline-date">{exp.period}</div>
              </div>

              <div className="timeline-content card">
                <h3 className="job-title">{exp.role}</h3>
                <p className="company-name">{exp.company}</p>
                <p className="job-description">{exp.description}</p>

                <div className="achievements">
                  <p className="achievements-title">Key Highlights:</p>
                  <ul className="achievements-list">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
