import { useInView } from 'react-intersection-observer'
import CodingAnimation from './CodingAnimation'

const highlights = [
  { icon: '🎓', label: 'Education', text: 'B.Tech CSE – Lovely Professional University (Completed)' },
  { icon: '💻', label: 'Stack', text: 'MERN Stack (MongoDB, Express, React, Node)' },
  { icon: '🌍', label: 'Freelancing', text: 'Real-world Client Websites (UAE, India)' },
  { icon: '🤖', label: 'AI/ML', text: 'Python, LangChain, RAG, Generative AI' },
  { icon: '🚀', label: 'Deployment', text: 'Vercel, Render, Netlify, Hostinger' },
  { icon: '🎯', label: 'Goal', text: 'Solving Real-world Problems with Technology' },
]

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <div
          className="about-grid"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(40px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          {/* Visual side */}
          <div className="about-visual">
            <div className="about-img-wrap">
              <div className="about-img-frame" style={{ overflow: 'hidden', padding: 0, position: 'relative' }}>
                <CodingAnimation />
                {/* Overlay glow */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 60%, rgba(99,102,241,0.25) 100%)',
                  borderRadius: 'inherit',
                  pointerEvents: 'none',
                }} />
              </div>

              <div className="about-badge-card about-badge-card-1">
                <div className="about-badge-title">University</div>
                <div className="about-badge-value">LPU</div>
              </div>

              <div className="about-badge-card about-badge-card-2">
                <div className="about-badge-title">Degree</div>
                <div className="about-badge-value">B.Tech CSE</div>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className="about-content">
            <div className="section-tag">About Me</div>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '20px' }}>
              Passionate Developer &<br />Problem Solver
            </h2>

            <p className="about-intro">
              I'm <strong style={{ color: 'var(--text-accent)' }}>Md Aabid Khan</strong>, a Full-Stack Developer who completed B.Tech in Computer Science & Engineering at <strong style={{ color: 'var(--text-accent)' }}>Lovely Professional University</strong>. I specialize in building production-ready web applications using the <strong style={{ color: 'var(--text-accent)' }}>MERN stack</strong> — creating seamless digital experiences from database design to user interface.
            </p>

            <p className="about-intro">
              Beyond academics, I've delivered <strong style={{ color: 'var(--text-accent)' }}>real-world freelance projects</strong> for clients in the UAE and India — including business consultancy and accounting firm websites that are live in production. I'm deeply interested in <strong style={{ color: 'var(--text-accent)' }}>Generative AI, RAG pipelines, and LangChain</strong>, and I actively work on AI/ML projects that bridge research and real-world application.
            </p>

            <div className="about-highlights">
              {highlights.map((h) => (
                <div key={h.label} className="about-highlight-item">
                  <span className="about-highlight-icon">{h.icon}</span>
                  <div>
                    <div className="about-highlight-label">{h.label}</div>
                    <div className="about-highlight-text">{h.text}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn btn-primary" id="about-view-projects-btn">View Projects</a>
              <a href="#contact" className="btn btn-outline" id="about-contact-btn">Get In Touch</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
