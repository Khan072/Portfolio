import { useInView } from 'react-intersection-observer'

const skillCategories = [
  {
    name: 'Frontend',
    icon: '🎨',
    color: 'rgba(99,102,241,0.15)',
    border: 'rgba(99,102,241,0.3)',
    tagBg: 'rgba(99,102,241,0.12)',
    tagColor: '#a5b4fc',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Redux', 'Bootstrap', 'Responsive Web Design'],
  },
  {
    name: 'Backend',
    icon: '⚙️',
    color: 'rgba(16,185,129,0.15)',
    border: 'rgba(16,185,129,0.3)',
    tagBg: 'rgba(16,185,129,0.12)',
    tagColor: '#6ee7b7',
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    name: 'Database',
    icon: '🗄️',
    color: 'rgba(6,182,212,0.15)',
    border: 'rgba(6,182,212,0.3)',
    tagBg: 'rgba(6,182,212,0.12)',
    tagColor: '#67e8f9',
    skills: ['MongoDB', 'Mongoose', 'MySQL'],
  },
  {
    name: 'Programming Languages',
    icon: '💻',
    color: 'rgba(245,158,11,0.15)',
    border: 'rgba(245,158,11,0.3)',
    tagBg: 'rgba(245,158,11,0.12)',
    tagColor: '#fcd34d',
    skills: ['JavaScript', 'Python', 'C', 'C++', 'Java'],
  },
  {
    name: 'AI / ML',
    icon: '🤖',
    color: 'rgba(139,92,246,0.15)',
    border: 'rgba(139,92,246,0.3)',
    tagBg: 'rgba(139,92,246,0.12)',
    tagColor: '#c4b5fd',
    skills: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'Machine Learning', 'Deep Learning', 'Generative AI', 'RAG', 'LangChain'],
  },
  {
    name: 'Tools & Deployment',
    icon: '🛠️',
    color: 'rgba(244,63,94,0.15)',
    border: 'rgba(244,63,94,0.3)',
    tagBg: 'rgba(244,63,94,0.12)',
    tagColor: '#fda4af',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'Render', 'Netlify', 'Hostinger'],
  },
]

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-secondary)' }} ref={ref}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Technical Arsenal</div>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            A comprehensive toolkit built through real-world projects, freelance work, and continuous learning.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.name}
              className="skill-category-card"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(30px)',
                transition: `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`,
              }}
            >
              <div className="skill-cat-header">
                <div
                  className="skill-cat-icon"
                  style={{ background: cat.color, border: `1px solid ${cat.border}` }}
                >
                  {cat.icon}
                </div>
                <div className="skill-cat-name">{cat.name}</div>
              </div>
              <div className="skill-tags">
                {cat.skills.map(skill => (
                  <span
                    key={skill}
                    className="skill-tag"
                    style={{ background: cat.tagBg, color: cat.tagColor, border: `1px solid ${cat.border}` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
