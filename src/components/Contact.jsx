import { useEffect, useRef, useState } from 'react'

export default function Contact() {
  const ref = useRef()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible') },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`)
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)
    window.open(`mailto:kevin@bluematrixconnect.io?subject=${subject}&body=${body}`)
  }

  return (
    <section className="section" id="contact">
      <div className="reveal" ref={ref}>
        <span className="section-label">Contact</span>
        <h2 className="section-title">
          Let's <span className="gradient-text">Work Together</span>
        </h2>
        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <p>
              Whether you're looking to outsource operations, need a full-stack developer,
              or want to explore AI-powered solutions — I'd love to hear from you.
            </p>
            <div className="contact-links">
              <a href="mailto:kevin@bluematrixconnect.io" className="contact-link">
                <span className="c-icon">✉️</span>
                <div>
                  <div className="c-label">Email</div>
                  <div className="c-value">kevin@bluematrixconnect.io</div>
                </div>
              </a>
              <a href="tel:+916366350054" className="contact-link">
                <span className="c-icon">📞</span>
                <div>
                  <div className="c-label">Phone</div>
                  <div className="c-value">+91 6366350054</div>
                </div>
              </a>
              <a href="https://www.linkedin.com/in/kevin-s0704" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="c-icon">💼</span>
                <div>
                  <div className="c-label">LinkedIn</div>
                  <div className="c-value">kevin-s0704</div>
                </div>
              </a>
              <a href="https://bluematrixconnect.io/" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="c-icon">🌐</span>
                <div>
                  <div className="c-label">Company</div>
                  <div className="c-value">bluematrixconnect.io</div>
                </div>
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input type="email" id="email" name="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" placeholder="Tell me about your project..." value={formData.message} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Send Message →
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
