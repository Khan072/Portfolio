import { useInView } from 'react-intersection-observer'

const projects = [
  {
    icon: '🏥',
    name: 'Hospital Management System',
    image: '/hospital-preview.jpg',
    desc: 'A comprehensive hospital management platform for managing doctors, appointments, patients, and all healthcare-related operations — from registration to scheduling.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    features: ['Doctor & Patient Management', 'Appointment Scheduling', 'Admin Dashboard', 'Authentication'],
    github: 'https://github.com/Khan072',
    demo: null,
  },
  {
    icon: '💰',
    name: 'Expense Management System',
    image: '/expense-preview.jpg',
    desc: 'A full-stack expense tracking application with secure authentication, category-based expense tracking, and financial management features with Redux state management.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'Redux'],
    features: ['JWT Authentication', 'Expense Tracking', 'Redux State Mgmt', 'Financial Reports'],
    github: 'https://github.com/Khan072',
    demo: null,
  },
  {
    icon: '🤖',
    name: 'Fake News Detection',
    image: '/fakenews-preview.jpg',
    desc: 'An AI/ML application that uses Natural Language Processing to analyze news content and predict whether the information is likely to be real or fake with high accuracy.',
    tech: ['Python', 'Machine Learning', 'NLP', 'Scikit-learn', 'Pandas'],
    features: ['NLP Text Analysis', 'ML Classification', 'Accuracy Metrics', 'Real-time Prediction'],
    github: 'https://github.com/Khan072',
    demo: null,
  },
  {
    icon: '🎓',
    name: 'University Event Management System',
    image: '/university-preview.jpg',
    desc: 'A system for managing university events, registrations, and participants with QR-based check-in functionality for events.',
    tech: ['Node.js', 'Express.js', 'MongoDB'],
    features: ['Event Management', 'QR Code Check-in', 'Registration Portal', 'Participant Tracking'],
    github: 'https://github.com/Khan072',
    demo: null,
  },
  {
    icon: '🌱',
    name: 'NGO Website',
    image: '/ngo-preview.jpg',
    desc: 'A responsive NGO website with an administrative interface, real-time data management with Firebase, and a public-facing section for donations and awareness.',
    tech: ['React.js', 'Firebase'],
    features: ['Admin Dashboard', 'Firebase Integration', 'Responsive Design', 'Real-time Data'],
    github: 'https://github.com/Khan072',
    demo: null,
  },
  {
    icon: '✍️',
    name: 'Blog Website',
    image: '/blog-preview.jpg',
    desc: 'A full-stack blogging platform where users can create, manage, and interact with blog content. Includes rich text editing, comments, and user profiles.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    features: ['Rich Text Editor', 'User Profiles', 'Comments System', 'CRUD Operations'],
    github: 'https://github.com/Khan072',
    demo: null,
  },
  
]

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="projects" className="section" ref={ref}>
      <div className="container">
        <div
          className="section-header"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <div className="section-tag">Academic & Personal</div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Full-stack applications, AI/ML models, and real-world solutions built with modern technologies.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div
              key={project.name}
              className="project-card"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(40px)',
                transition: `opacity 0.5s ease ${0.1 + i * 0.1}s, transform 0.5s ease ${0.1 + i * 0.1}s`,
              }}
            >
              {/* Project Image Preview */}
              <div style={{
                width: '100%',
                height: '160px',
                borderRadius: '10px',
                overflow: 'hidden',
                marginBottom: '16px',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 4px 24px rgba(99,102,241,0.18)',
              }}>
                <img
                  src={project.image}
                  alt={project.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                />
              </div>
              <div className="project-card-top">
                <div className="project-icon">{project.icon}</div>
                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                      title="GitHub"
                      id={`proj-${i}-github-btn`}
                    >
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                      title="Live Demo"
                      id={`proj-${i}-demo-btn`}
                    >
                      🔗
                    </a>
                  )}
                </div>
              </div>

              <div className="project-name">{project.name}</div>
              <p className="project-desc">{project.desc}</p>

              {/* Features */}
              <div style={{ marginBottom: '16px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {project.features.map(f => (
                  <span
                    key={f}
                    style={{
                      padding: '3px 10px',
                      borderRadius: '6px',
                      fontSize: '0.78rem',
                      fontWeight: 500,
                      background: 'rgba(255,255,255,0.04)',
                      color: 'var(--text-muted)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    ✓ {f}
                  </span>
                ))}
              </div>

              <div className="project-tech-row">
                {project.tech.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
