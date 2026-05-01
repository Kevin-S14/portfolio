import { useEffect, useRef } from 'react'

const experiences = [
  {
    date: 'Aug 2025 — Present',
    role: 'Business Development Manager',
    company: 'Blue Matrix Connect',
    location: 'Hubli, Karnataka',
    desc: 'Spearheading international business development for BPO services. Driving growth through strategic partnerships, outsourcing strategy, and AI-powered solutions for customer support, digital marketing, and IT services.'
  },
  {
    date: 'Aug 2024 — Present',
    role: 'Technical Lead',
    company: 'Results Education Pvt Ltd',
    location: 'Bengaluru, Karnataka',
    desc: 'Leading technical development of the educational platform. Implementing scalable architecture using modern web technologies, championing Agile methodologies, and fostering cross-functional collaboration.'
  },
  {
    date: '2024 — Present',
    role: 'Technical Lead',
    company: 'Bendakaluru Housing Pvt Ltd',
    location: 'Bengaluru, Karnataka',
    desc: 'Designing and implementing scalable digital solutions for real estate technology. Improving operational efficiency and user experience through Full Stack Development expertise.'
  },
  {
    date: 'May 2023 — Present',
    role: 'Freelance Web Developer',
    company: 'Freelance',
    location: 'Remote',
    desc: 'Delivering bespoke web development solutions for international clients. Building responsive, performance-optimized applications ranging from landing pages to complex full-stack systems.'
  }
]

const education = [
  {
    date: '2024',
    role: 'B.Tech — Computer Science',
    company: 'Delhi University',
    location: '',
    desc: ''
  },
  {
    date: '2019 — 2023',
    role: 'Diploma — Computer Science',
    company: "St John's Polytechnic",
    location: '',
    desc: ''
  }
]

export default function Experience() {
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible') },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" id="experience">
      <div className="reveal" ref={ref}>
        <span className="section-label">Experience</span>
        <h2 className="section-title">
          Where I've <span className="gradient-text">Worked</span>
        </h2>
        <div className="timeline">
          {experiences.map((item, i) => (
            <div className="timeline-item" key={i}>
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-role">{item.role}</div>
              <div className="timeline-company">{item.company}</div>
              {item.location && <div className="timeline-location">📍 {item.location}</div>}
              {item.desc && <p className="timeline-desc">{item.desc}</p>}
            </div>
          ))}
        </div>

        <div style={{ marginTop: '4rem' }}>
          <span className="section-label">Education</span>
          <h2 className="section-title" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>
            Academic <span className="gradient-text">Background</span>
          </h2>
          <div className="timeline">
            {education.map((item, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-date">{item.date}</div>
                <div className="timeline-role">{item.role}</div>
                <div className="timeline-company">{item.company}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
