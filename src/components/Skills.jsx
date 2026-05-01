import { useEffect, useRef } from 'react'

const skillsData = {
  'Frontend Development': [
    'HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'TypeScript',
    'Tailwind CSS', 'Bootstrap', 'Framer Motion', 'Responsive Design'
  ],
  'Backend & Databases': [
    'Node.js', 'Express.js', 'Python', 'REST APIs', 'MongoDB',
    'MySQL', 'PostgreSQL', 'Firebase', 'Supabase'
  ],
  'Design & Creative': [
    'Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Canva Pro',
    'UI/UX Design', 'Graphic Design', 'Brand Identity', 'Video Editing'
  ],
  'AI Tools & Platforms ✨': [
    { name: 'ChatGPT / GPT-4o', ai: true },
    { name: 'Google Gemini', ai: true },
    { name: 'Claude AI', ai: true },
    { name: 'Midjourney', ai: true },
    { name: 'DALL·E 3', ai: true },
    { name: 'Stable Diffusion', ai: true },
    { name: 'Google Whisk', ai: true },
    { name: 'Runway ML', ai: true },
    { name: 'ElevenLabs', ai: true },
    { name: 'Cursor AI', ai: true },
    { name: 'GitHub Copilot', ai: true },
    { name: 'Google Antigravity', ai: true },
    { name: 'Perplexity AI', ai: true },
    { name: 'Jasper AI', ai: true },
    { name: 'Copy.ai', ai: true },
    { name: 'Suno AI', ai: true },
    { name: 'Kling AI', ai: true },
    { name: 'Pika Labs', ai: true },
    { name: 'Leonardo AI', ai: true },
    { name: 'Synthesia', ai: true },
    { name: 'HeyGen', ai: true },
    { name: 'Gamma AI', ai: true },
    { name: 'Notion AI', ai: true },
    { name: 'Grammarly AI', ai: true },
  ],
  'DevOps & Tools': [
    'Git & GitHub', 'VS Code', 'Vercel', 'Netlify', 'Docker',
    'npm / yarn', 'Postman', 'Jira', 'Agile / Scrum'
  ],
  'Business & Strategy': [
    'Business Development', 'Outsourcing Strategy', 'Digital Marketing',
    'Partnership Development', 'Data-Driven Decision Making', 'Cross-Functional Leadership'
  ]
}

export default function Skills() {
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
    <section className="section" id="skills">
      <div className="reveal" ref={ref}>
        <span className="section-label">Skills & Tools</span>
        <h2 className="section-title">
          My <span className="gradient-text">Tech Arsenal</span>
        </h2>
        <div className="skills-container">
          {Object.entries(skillsData).map(([category, skills]) => (
            <div className="skills-category" key={category}>
              <h3 className="skills-category-title">{category}</h3>
              <div className="skills-grid">
                {skills.map((skill) => {
                  const isAI = typeof skill === 'object'
                  const name = isAI ? skill.name : skill
                  return (
                    <span className={`skill-tag ${isAI ? 'ai' : ''}`} key={name}>
                      {isAI && '🤖 '}{name}
                    </span>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
