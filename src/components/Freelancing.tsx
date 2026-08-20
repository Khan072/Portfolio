import { useInView } from 'react-intersection-observer'

const clientProjects = [
  {
    id: 'worthprime',
    title: 'WorthPrime UAE',
    image: '/worthprime-preview.jpg',
    url: 'https://www.worthprime.ae/',
    displayUrl: 'worthprime.ae',
    category: 'Business / Consultancy Website',
    categoryIcon: '🏢',
    description:
      'Developed a professional and responsive website for a UAE-based business consultancy. Focused on modern UI, responsive design, service presentation, user experience, and production deployment.',
    tech: ['React.js', 'Responsive Design', 'REST API', 'Hostinger'],
  },
  {
    id: 'emkan',
    title: 'Emkan Accounting',
    image: '/emkan-preview.jpg',
    url: 'https://www.emkanaccounting.com/',
    displayUrl: 'emkanaccounting.com',
    category: 'Accounting / Financial Services Website',
    categoryIcon: '📊',
    description:
      'Developed a professional business website for an accounting and financial services company. Focused on responsive layouts, service presentation, clean UI, user experience, and production-ready deployment.',
    tech: ['React.js', 'Responsive Design', 'MongoDB', 'Node.js', 'Hostinger'],
  },
]

const freelanceSkills = [
  'Client Requirement Analysis',
  'Client Communication',
  'UI/UX Implementation',
  'Responsive Website Development',
  'React.js Development',
  'MERN Stack Development',
  'REST API Integration',
  'MongoDB Integration',
  'Website Deployment',
  'Domain & Hosting Setup',
  'Bug Fixing',
  'Website Maintenance',
  'Performance Optimization',
  'SEO Basics',
  'Third-Party API Integration',
]

export default function Freelancing() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="freelancing" className="section freelance-section" ref={ref}>
      <div className="container">
        <div
          className="section-header"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <div className="section-tag">🌍 Real-World Impact</div>
          <h2 className="section-title">Freelancing & Client Work</h2>
          <p className="section-subtitle">
            Production-deployed websites built for real businesses, crafted with attention to detail, UX, and performance.
          </p>
        </div>

        {/* Client Project Cards */}
        <div className="freelance-top">
          {clientProjects.map((project, i) => (
            <div
              key={project.id}
              className="client-project-card"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(40px)',
                transition: `opacity 0.6s ease ${0.2 + i * 0.15}s, transform 0.6s ease ${0.2 + i * 0.15}s`,
              }}
            >
              {/* Website Screenshot Preview */}
              <div style={{
                width: '100%',
                height: '180px',
                borderRadius: '10px',
                overflow: 'hidden',
                marginBottom: '0',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 4px 24px rgba(99,102,241,0.15)',
              }}>
                <img
                  src={project.image}
                  alt={project.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                />
              </div>
              <div className="client-card-header">
                <div className="client-card-category">
                  <span>{project.categoryIcon}</span>
                  {project.category}
                </div>
                <div className="client-card-title">{project.title}</div>
                <div className="client-card-url">🌐 {project.displayUrl}</div>
              </div>

              <div className="client-card-body">
                <p className="client-card-desc">{project.description}</p>

                <div className="client-card-footer">
                  <div className="client-tech-tags">
                    {project.tech.map(t => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                    id={`client-${project.id}-live-btn`}
                  >
                    <span>🔗</span> Live Website
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Freelance skills header */}
        <div
          style={{
            marginBottom: '24px',
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.6s ease 0.5s',
          }}
        >
          <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
            Freelance Service Capabilities
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            End-to-end service delivery for clients — from requirement analysis to live deployment.
          </p>
        </div>

        {/* Freelance skills grid */}
        <div
          className="freelance-skills-grid"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease 0.6s, transform 0.6s ease 0.6s',
          }}
        >
          {freelanceSkills.map(skill => (
            <div key={skill} className="freelance-skill-item">
              <span className="freelance-skill-dot" />
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
