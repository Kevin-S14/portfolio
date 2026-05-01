import { useEffect, useRef, useState } from 'react'

const tracks = [
  {
    id: 'growth',
    label: 'Growth',
    metric: '+38%',
    title: 'Pipeline acceleration',
    detail: 'Positioning, outreach systems, and partner follow-ups tuned for international BPO opportunities.',
  },
  {
    id: 'build',
    label: 'Build',
    metric: '15+',
    title: 'Projects shipped',
    detail: 'Full-stack web delivery with responsive UX, CRM thinking, integrations, and measurable handoff quality.',
  },
  {
    id: 'ai',
    label: 'AI',
    metric: '20+',
    title: 'Tools integrated',
    detail: 'Practical AI workflows for content, research, automation, prototyping, and business operations.',
  },
]

export default function ImpactLab() {
  const ref = useRef()
  const [active, setActive] = useState(tracks[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible') },
      { threshold: 0.18 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section impact-section" id="impact">
      <div className="reveal" ref={ref}>
        <span className="section-label">Interactive Snapshot</span>
        <div className="impact-lab">
          <div className="impact-copy">
            <h2 className="section-title">
              Strategy, Code, and <span className="gradient-text">AI in Motion</span>
            </h2>
            <p>
              Explore how Kevin connects business development with hands-on technical delivery.
            </p>
            <div className="impact-tabs" role="tablist" aria-label="Impact focus">
              {tracks.map((track) => (
                <button
                  className={active.id === track.id ? 'impact-tab active' : 'impact-tab'}
                  key={track.id}
                  type="button"
                  onClick={() => setActive(track)}
                >
                  {track.label}
                </button>
              ))}
            </div>
          </div>
          <div className="impact-stage" data-active={active.id}>
            <div className="impact-orbit" aria-hidden="true">
              <span className="orbit-node node-one">CRM</span>
              <span className="orbit-node node-two">UX</span>
              <span className="orbit-node node-three">AI</span>
            </div>
            <div className="impact-card">
              <div className="impact-metric">{active.metric}</div>
              <h3>{active.title}</h3>
              <p>{active.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
