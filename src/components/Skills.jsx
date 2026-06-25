import './Skills.css'

export default function Skills() {
  const skillCategories = [
    {
      category: 'Frontend Development',
      skills: [
        { name: 'React', level: 90 },
        { name: 'HTML/CSS', level: 85 },
        { name: 'JavaScript', level: 96 },
        { name: 'Responsive Design', level: 80 },
        { name: 'Web Performance', level: 90 }
      ]
    },
    {
      category: 'Backend Development',
      skills: [
        { name: 'Node.js', level: 80 },
        { name: 'Express.js', level: 91 },
        { name: 'RESTful APIs', level: 78 },
        { name: 'Database Design', level: 88 },
        { name: 'Authentication', level: 89 }
      ]
    },
    {
      category: 'Databases & Tools',
      skills: [
        { name: 'MySQL', level: 90 },
        { name: 'Git/GitHub', level: 75 },
        { name: 'VS Code', level: 99 },
        { name: 'Deployment', level: 87 },
        { name: 'Testing', level: 85 }
      ]
    }
  ]

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="section-description">
          A comprehensive overview of my technical skills and proficiencies
        </p>

        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category">
              <h3 className="category-title">{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, i) => (
                  <div key={i} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="additional-skills">
          <h3 className="section-subtitle">Additional Competencies</h3>
          <div className="skills-badges">
            <span className="badge badge-primary">Problem Solving</span>
             <span className="badge badge-primary">Critical Thinking</span>
            <span className="badge badge-primary">Team Collaboration</span>
            <span className="badge badge-primary">Code Review</span>
            <span className="badge badge-primary">Software Architecture</span>
            <span className="badge badge-primary">System Design</span>
          </div>
        </div>
      </div>
    </section>
  )
}
