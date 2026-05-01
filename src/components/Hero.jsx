import HeroScene from './HeroScene'

export default function Hero() {
  return (
    <section className="hero terminal-hero" id="hero">
      <div className="hero-bg">
        <div className="hero-grid"></div>
      </div>
      <HeroScene />
      <div className="hero-shell">
        <div className="terminal-panel hero-terminal">
          <div className="terminal-topbar">
            <span></span>
            <span></span>
            <span></span>
            <code>kevin-s.dev</code>
          </div>
          <div className="terminal-body">
            <div className="terminal-line muted">$ whoami</div>
            <h1 className="hero-name">
              <span className="line">Kevin S</span>
            </h1>
            <p className="hero-subtitle">
              Business Development Manager and Technical Lead building full-stack products,
              AI workflows, and scalable outsourcing systems.
            </p>
            <div className="terminal-code-block" aria-label="Professional summary">
              <div><span className="code-key">const</span> profile = &#123;</div>
              <div>&nbsp;&nbsp;role: <span className="code-string">'Business Development + Technical Lead'</span>,</div>
              <div>&nbsp;&nbsp;stack: <span className="code-string">'React, Node, AI Automation, CRM'</span>,</div>
              <div>&nbsp;&nbsp;focus: <span className="code-string">'growth systems that ship'</span></div>
              <div>&#125;</div>
            </div>
            <div className="hero-cta">
              <a href="#projects" className="btn-primary">View Work {'\u2192'}</a>
              <a href="#contact" className="btn-secondary">Contact Kevin</a>
            </div>
          </div>
        </div>

        <aside className="hero-profile-card" aria-label="Kevin S profile photo">
          <div className="profile-scanline"></div>
          <img src="/images/kevin-s.jpg" alt="Kevin S" />
          <div className="profile-caption">
            <span className="status-dot"></span>
            <span>Kevin S / Full-stack + Growth</span>
          </div>
        </aside>

        <div className="hero-stats terminal-stats">
          <div className="hero-stat">
            <div className="number">3+</div>
            <div className="label">Years Experience</div>
          </div>
          <div className="hero-stat">
            <div className="number">15+</div>
            <div className="label">Projects Delivered</div>
          </div>
          <div className="hero-stat">
            <div className="number">20+</div>
            <div className="label">AI Tools Mastered</div>
          </div>
        </div>
      </div>
    </section>
  )
}
