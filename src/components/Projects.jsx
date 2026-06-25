import './Projects.css';
import TaskManagementAppImage from './taskmanagement.png'; // Import the image

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Task Management App',
      description: 'A simple task management application built with React and Node.js.',
      image: TaskManagementAppImage, // Use the imported image
      technologies: ['React', 'Node.js', 'Express', 'MySQL'],
      link: '#',
      github: 'https://github.com/XianP25/Task-Management-Project'
    },
    {
      id: 2,
      title: '',
      description: '',
      image: '',
      technologies: [],
      link: '#',
      github: '#'
    },
    // ...other projects
  ]

  return (
   <section className="projects-section" id="projects">
  <div className="container">
    <h2 className="section-title">Featured Projects</h2>
    <p className="section-description">
      Aspiring Software Engineer — passionate about crafting future‑ready projects with clean, efficient code and innovative problem‑solving using modern technologies.
    </p>

    <div className="projects-grid">
      {projects.map((project) =>
        project.title ? (
          <div key={project.id} className="project-card card">
            {project.image && (
              <img src={project.image} alt={project.title} className="project-image" />
            )}
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>

            {project.technologies.length > 0 && (
              <div className="project-tech">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="tech-badge">{tech}</span>
                ))}
              </div>
            )}

            <div className="project-links">
              {project.link !== '#' && (
                <a href={project.link} target="_blank" rel="noopener noreferrer">Live Demo</a>
              )}
              {project.github !== '#' && (
                <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              )}
            </div>
          </div>
        ) : null
      )}

      {/* Coming Soon card */}
      <div className="coming-soon card">
        <div className="coming-soon-content">
          <h3>🚀 Coming Soon</h3>
          <p>Exciting projects are on the way! Stay tuned as I build and share my work experience and portfolio projects.</p>
        </div>
      </div>
    </div>
  </div>
</section>

  )
}
