import { useInView } from 'react-intersection-observer'

const educationItems = [
  {
    icon: '🎓',
    degree: 'B.Tech – Computer Science & Engineering',
    institution: 'Lovely Professional University',
    field: 'Phagwara, Punjab, India',
    period: '2022 – 2026',
    status: 'Completed',
    statusColor: '#6366f1',
  },
  {
    icon: '📚',
    degree: 'Higher Secondary (12th)',
    institution: 'Bihar State Board',
    field: 'Science – Physics, Chemistry, Mathematics',
    period: '2020 – 2022',
    status: 'Completed',
    statusColor: '#6366f1',
  },
]

export default function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="education" className="section" ref={ref}>
      <div className="container">
        <div
          className="section-header"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <div className="section-tag">Academic Background</div>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Building a strong technical foundation through formal education and hands-on learning.
          </p>
        </div>

        <div className="education-grid">
          {educationItems.map((item, i) => (
            <div
              key={i}
              className="edu-card"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(40px)',
                transition: `opacity 0.6s ease ${0.2 + i * 0.15}s, transform 0.6s ease ${0.2 + i * 0.15}s`,
              }}
            >
              <div className="edu-icon">{item.icon}</div>
              <div className="edu-degree">{item.degree}</div>
              <div className="edu-institution">{item.institution}</div>
              <div className="edu-field">{item.field}</div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span className="edu-period">📅 {item.period}</span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '4px 14px',
                    background: `${item.statusColor}20`,
                    border: `1px solid ${item.statusColor}50`,
                    borderRadius: '9999px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: item.statusColor,
                  }}
                >
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
