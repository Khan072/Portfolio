import { useState } from 'react'
import { useInView } from 'react-intersection-observer'

const contactInfo = [
  {
    icon: '✉️',
    label: 'Email',
    value: 'mdaabidkhan28@gmail.com',
    href: 'mailto:mdaabidkhan28@gmail.com',
  },
  {
    icon: '📱',
    label: 'Phone',
    value: '+91 7319661231',
    href: 'tel:+917319661231',
  },
  {
    icon: '💬',
    label: 'WhatsApp',
    value: '+91 7319661231',
    href: 'https://wa.me/917319661231',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/aabidkhan1',
    href: 'https://www.linkedin.com/in/aabidkhan1/',
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/Khan072',
    href: 'https://github.com/Khan072',
  },
]

const socialLinks = [
  { label: 'GitHub', icon: '🐙', href: 'https://github.com/Khan072', id: 'contact-github-btn' },
  { label: 'LinkedIn', icon: '💼', href: 'https://www.linkedin.com/in/aabidkhan1/', id: 'contact-linkedin-btn' },
  { label: 'WhatsApp', icon: '💬', href: 'https://wa.me/917319661231', id: 'contact-whatsapp-btn' },
  { label: 'Portfolio', icon: '🌐', href: '#', id: 'contact-portfolio-btn' },
]

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Opens user's email client with the form data
    const mailtoLink = `mailto:mdaabidkhan28@gmail.com?subject=${encodeURIComponent(form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
    window.location.href = mailtoLink
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" className="section contact-section" ref={ref}>
      <div className="container">
        <div
          className="section-header"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <div className="section-tag">Let's Connect</div>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Open to full-time roles, freelance projects, and collaboration. Let's build something amazing together!
          </p>
        </div>

        <div
          className="contact-grid"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(40px)',
            transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s',
          }}
        >
          {/* Contact Info */}
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '24px' }}>
              Contact Information
            </h3>

            <div className="contact-info-items">
              {contactInfo.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  className="contact-info-item"
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  id={`contact-info-${item.label.toLowerCase()}`}
                >
                  <div className="contact-info-icon">{item.icon}</div>
                  <div>
                    <div className="contact-info-label">{item.label}</div>
                    <div className="contact-info-value">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px' }}>
              Find Me Online
            </h3>

            <div className="social-links-row">
              {socialLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  className="social-link-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  id={link.id}
                >
                  <span>{link.icon}</span>
                  {link.label}
                </a>
              ))}
            </div>

            {/* Availability card */}
            <div
              style={{
                marginTop: '32px',
                padding: '20px',
                background: 'rgba(16,185,129,0.07)',
                border: '1px solid rgba(16,185,129,0.2)',
                borderRadius: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <div
                  style={{
                    width: '10px', height: '10px',
                    borderRadius: '50%',
                    background: '#10b981',
                    boxShadow: '0 0 10px #10b981',
                    animation: 'pulse-glow 2s ease-in-out infinite',
                  }}
                />
                <span style={{ fontWeight: 700, color: '#10b981', fontSize: '0.95rem' }}>
                  Available for Work
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Open to Full-Time Roles, Freelance Projects, and Remote Opportunities.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-title">Send Me a Message</div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  className="form-input"
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  className="form-input"
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                className="form-input"
                type="text"
                name="subject"
                placeholder="Project Inquiry / Job Opportunity / Collaboration"
                value={form.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                className="form-textarea"
                name="message"
                placeholder="Tell me about your project or opportunity..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              id="contact-submit-btn"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              {submitted ? '✅ Message Sent!' : '🚀 Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
