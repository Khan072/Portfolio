import { useInView } from 'react-intersection-observer'

const certifications = [
  { icon: '⚛️', name: 'React.js – Complete Guide', issuer: 'Udemy / Coursera' },
  { icon: '🟩', name: 'Node.js & Express.js', issuer: 'Online Certification' },
  { icon: '🗄️', name: 'MongoDB for Developers', issuer: 'MongoDB University' },
  { icon: '🤖', name: 'Machine Learning Fundamentals', issuer: 'Coursera / Andrew Ng' },
  { icon: '🐍', name: 'Python for Data Science', issuer: 'IBM / Coursera' },
  { icon: '🌐', name: 'Full-Stack Web Development', issuer: 'Online Certification' },
  { icon: '🔗', name: 'REST API Development', issuer: 'Online Certification' },
  { icon: '🚀', name: 'Git & GitHub Mastery', issuer: 'Online Certification' },
]

export default function Certifications() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="certifications" className="section" style={{ background: 'var(--bg-secondary)' }} ref={ref}>
      <div className="container">
        <div
          className="section-header"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <div className="section-tag">🏆 Achievements</div>
          <h2 className="section-title">Certifications & Learning</h2>
          <p className="section-subtitle">
            Continuous learning through online courses, certifications, and hands-on practice.
          </p>
        </div>

        <div className="cert-grid">
          {certifications.map((cert, i) => (
            <div
              key={cert.name}
              className="cert-card"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateX(0)' : 'translateX(-20px)',
                transition: `opacity 0.5s ease ${0.05 * i}s, transform 0.5s ease ${0.05 * i}s`,
              }}
            >
              <div className="cert-icon-wrap">{cert.icon}</div>
              <div>
                <div className="cert-name">{cert.name}</div>
                <div className="cert-issuer">{cert.issuer}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div
          style={{
            marginTop: '32px',
            padding: '20px 24px',
            background: 'rgba(99,102,241,0.05)',
            border: '1px solid rgba(99,102,241,0.15)',
            borderRadius: '14px',
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            textAlign: 'center',
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.6s ease 0.5s',
          }}
        >
          {/* 📌 Add your actual certificates here — update this section with specific certificate links and completion dates. */}
        </div>
      </div>
    </section>
  )
}
