import { useEffect, useMemo, useRef, useState } from 'react'

const projects = [
  {
    featured: true,
    type: 'Business Platform',
    title: 'Blue Matrix Connect',
    desc: 'A comprehensive BPO business development platform helping international companies streamline operations through outsourcing customer support, digital marketing, backend processes, and IT services.',
    tags: ['React', 'Node.js', 'MongoDB', 'Business Strategy', 'CRM'],
    marker: 'BM',
    image: '/images/project-blue-matrix.svg',
    links: { live: 'https://bluematrixconnect.io/' },
  },
  {
    type: 'Web Application',
    title: 'Bendakaluru Housing Platform',
    desc: 'Technical lead for a real estate technology platform providing digital solutions for housing services in Bengaluru, enhancing user experience and operational efficiency.',
    tags: ['Full Stack', 'React', 'Database Design', 'UI/UX'],
    marker: 'BH',
    image: '/images/project-housing.svg',
    links: {},
  },
  {
    type: 'EdTech Platform',
    title: 'Results Education Portal',
    desc: 'Led technical development of an educational platform, implementing scalable architecture and modern web technologies to improve learning outcomes and student engagement.',
    tags: ['Next.js', 'TypeScript', 'Firebase', 'Agile'],
    marker: 'ED',
    image: '/images/project-edtech.svg',
    links: {},
  },
  {
    type: 'AI-Powered Portfolio',
    title: 'Scrollytelling Portfolio',
    desc: 'A high-end personal portfolio using scroll-linked animations, image sequence scrubbing via HTML5 Canvas, and cinematic AI-generated visuals with Google Whisk.',
    tags: ['Next.js', 'Framer Motion', 'Canvas API', 'Google Whisk', 'AI'],
    marker: 'AI',
    image: '/images/project-scrollytelling.svg',
    links: {},
  },
  {
    type: 'Freelance Projects',
    title: 'Client Web Solutions',
    desc: 'Delivered 15+ bespoke web development projects for international clients since 2023, ranging from landing pages to full-stack applications with integrated payment systems.',
    tags: ['React', 'Node.js', 'Stripe', 'Responsive Design'],
    marker: 'CW',
    image: '/images/project-client-web.svg',
    links: {},
  },
  {
    type: 'AI Integration',
    title: 'AI Workflow Automation Suite',
    desc: 'Built custom automation workflows leveraging 20+ AI tools including GPT-4, Gemini, Claude, and Midjourney to streamline content creation, marketing, and development pipelines.',
    tags: ['ChatGPT API', 'Gemini', 'Automation', 'Python', 'AI'],
    marker: 'ML',
    image: '/images/project-ai-suite.svg',
    links: {},
  },
]

const filters = ['All', 'Business', 'Web', 'AI', 'EdTech']

export default function Projects() {
  const ref = useRef()
  const [activeFilter, setActiveFilter] = useState('All')

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible') },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((project) => {
      const haystack = `${project.type} ${project.title} ${project.tags.join(' ')}`.toLowerCase()
      return haystack.includes(activeFilter.toLowerCase())
    })
  }, [activeFilter])

  const handleTilt = (event) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    card.style.setProperty('--tilt-x', `${(0.5 - y) * 10}deg`)
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 12}deg`)
    card.style.setProperty('--spot-x', `${x * 100}%`)
    card.style.setProperty('--spot-y', `${y * 100}%`)
  }

  const clearTilt = (event) => {
    const card = event.currentTarget
    card.style.setProperty('--tilt-x', '0deg')
    card.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <section className="section" id="projects">
      <div className="reveal" ref={ref}>
        <span className="section-label">Projects</span>
        <div className="section-heading-row">
          <h2 className="section-title">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <div className="project-filters" aria-label="Project filters">
            {filters.map((filter) => (
              <button
                className={activeFilter === filter ? 'filter-chip active' : 'filter-chip'}
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article
              className={project.featured ? 'project-card-featured tilt-card' : 'project-card tilt-card'}
              key={project.title}
              onPointerMove={handleTilt}
              onPointerLeave={clearTilt}
            >
              <div className="project-card-image-placeholder project-card-visual">
                <img src={project.image} alt={`${project.title} project preview`} />
                <span>{project.marker}</span>
              </div>
              <div className="project-card-body">
                <div className="project-card-type">{project.type}</div>
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.desc}</p>
                <div className="project-card-tags">
                  {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
                <div className="project-card-links">
                  {project.links.live && (
                    <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                      Live Site {'\u2197'}
                    </a>
                  )}
                  {project.links.code && (
                    <a href={project.links.code} target="_blank" rel="noopener noreferrer">
                      Source Code {'\u2197'}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
