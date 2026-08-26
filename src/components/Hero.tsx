export default function Hero() {
  return (
    <section id="home" className="hero-section">
      {/* Background orbs */}
      <div className="hero-bg">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>

      <div className="container">
        <div className="hero-grid">
          {/* Content */}
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Available for Freelance & Full-Time Opportunities
            </div>

            <h1 className="hero-name">
              Md Aabid Khan
            </h1>

            <p className="hero-role">
              <span>Full-Stack Developer</span> &nbsp;|&nbsp; <span>Freelance Web Developer</span> &nbsp;|&nbsp; <span>AI/ML Enthusiast</span>
            </p>

            <p className="hero-desc">
              Building scalable web applications, real-world client websites, and AI-powered solutions using modern technologies. MERN Stack developer with a passion for clean code and great UX.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary" id="hero-view-work-btn">
                <span>🚀</span> View My Work
              </a>
              <a
                href="/Aabid_Resume.pdf"
                className="btn btn-outline"
                download
                id="hero-download-resume-btn"
              >
                <span>📄</span> Download Resume
              </a>
              <a href="#contact" className="btn btn-ghost" id="hero-contact-btn">
                <span>✉️</span> Contact Me
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">2+</div>
                <div className="hero-stat-label">Client Websites<br/>Deployed</div>
              </div>
              <div>
                <div className="hero-stat-num">6+</div>
                <div className="hero-stat-label">Academic &<br/>Personal Projects</div>
              </div>
              <div>
                <div className="hero-stat-num">10+</div>
                <div className="hero-stat-label">Technologies<br/>Mastered</div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="hero-visual">
            <div className="hero-avatar-wrap">
              <div className="hero-avatar-ring-2" />
              <div className="hero-avatar-ring" />
              <img src="/profile.jpg" alt="Md Aabid Khan" className="hero-avatar" />

              {/* Floating tech tags */}
              <div className="hero-floating-tags">
                <div className="hero-float-tag hero-float-tag-1">⚛️ React.js</div>
                <div className="hero-float-tag hero-float-tag-2">🟩 Node.js</div>
                
                <div className="hero-float-tag hero-float-tag-3">🤖 AI/ML</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>Scroll down</span>
      </div>
    </section>
  )
}
