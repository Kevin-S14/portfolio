import { useEffect, useRef } from 'react'

export default function About() {
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible') },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" id="about">
      <div className="reveal" ref={ref}>
        <span className="section-label">About Me</span>
        <h2 className="section-title">
          Turning Ideas Into <span className="gradient-text">Digital Reality</span>
        </h2>
        <div className="about-grid">
          <div className="about-image-wrapper about-photo-frame">
            <img src="/images/kevin-s.jpg" alt="Kevin S" className="about-photo" />
            <div className="about-terminal-label">
              <span>$ open profile.jpg</span>
              <strong>Kevin S</strong>
            </div>
          </div>
          <div className="about-text">
            <p>
              I'm <strong>Kevin S</strong>, a Global Business Development Lead with a powerful combination
              of <strong>Full Stack Development</strong>, <strong>Graphic Design</strong>, and outsourcing
              strategy based in <strong>Hubli-Dharwad, Karnataka</strong>.
            </p>
            <p>
              I specialize in helping international companies streamline operations by outsourcing
              customer support, digital marketing, backend processes, and IT services. With a technical
              and creative background, I excel at leveraging <strong>Agile methodologies</strong>,
              automation, and <strong>data-driven insights</strong> to deliver efficient, high-impact
              outsourcing solutions for businesses worldwide.
            </p>
            <p>
              Committed to innovation, operational excellence, and creating value for clients across
              industries - I bridge the gap between <strong>design, engineering, and business strategy</strong>.
            </p>
            <div className="about-highlights">
              <div className="highlight-card">
                <div className="icon">01</div>
                <div className="h-title">Strategic Growth</div>
                <div className="h-desc">Expanding market reach in energy efficiency</div>
              </div>
              <div className="highlight-card">
                <div className="icon">02</div>
                <div className="h-title">AI Innovation</div>
                <div className="h-desc">20+ AI tools mastered and integrated</div>
              </div>
              <div className="highlight-card">
                <div className="icon">03</div>
                <div className="h-title">Partnerships</div>
                <div className="h-desc">Strategic alliances with industry leaders</div>
              </div>
              <div className="highlight-card">
                <div className="icon">04</div>
                <div className="h-title">Agile Delivery</div>
                <div className="h-desc">Accelerated project delivery and CI/CD</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
