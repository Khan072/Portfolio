import { useInView } from 'react-intersection-observer'

const experiences = [
  {
    period: '2024 – Present',
    title: 'Freelance Full-Stack Developer',
    org: 'Self-Employed (Remote)',
    desc: [
      'Developed and deployed production-ready websites for UAE-based business consultancy (WorthPrime) and accounting firm (Emkan Accounting)',
      'Handled client communication, requirement gathering, UI/UX design, and full-stack development end-to-end',
      'Integrated REST APIs, MongoDB databases, and third-party services for client projects',
      'Managed deployment via Hostinger, Vercel, and Netlify with domain configuration',
    ],
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Hostinger'],
  },
  {
    period: '2022 – Present',
    title: 'B.Tech Computer Science Student',
    org: 'Lovely Professional University',
    desc: [
      'Pursuing B.Tech in Computer Science & Engineering with focus on Full-Stack Development and AI/ML',
      'Built multiple full-stack projects including Hospital Management System, Expense Tracker, and NGO Website',
      'Developed AI/ML projects: Fake News Detection using NLP and Machine Learning',
      'Actively participating in coding challenges, hackathons, and developer communities',
    ],
    tech: ['MERN Stack', 'Python', 'Machine Learning', 'Data Structures'],
  },
]

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="experience" className="section experience-section" ref={ref}>
      <div className="container">
        <div
          className="section-header"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <div className="section-tag">Journey</div>
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">
            Professional freelance work and academic journey in tech.
          </p>
        </div>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="timeline-item"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateX(0)' : 'translateX(-30px)',
                transition: `opacity 0.6s ease ${0.2 + i * 0.2}s, transform 0.6s ease ${0.2 + i * 0.2}s`,
              }}
            >
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-period">📅 {exp.period}</div>
                <div className="timeline-title">{exp.title}</div>
                <div className="timeline-org">{exp.org}</div>
                <ul className="timeline-desc">
                  {exp.desc.map((d, j) => (
                    <li key={j}>{d}</li>
                  ))}
                </ul>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '16px' }}>
                  {exp.tech.map(t => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
