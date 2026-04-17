import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const projects = [
  {
    title: 'AI Career Growth Engine',
    desc: 'AI-powered platform analyzing career trajectories, suggesting skill gaps, and recommending personalized learning paths using ML and NLP.',
    tags: ['Python', 'NLP', 'ML', 'FastAPI'],
    github: 'https://github.com/ZahikAbasdar',
    color: '#6c63ff',
    featured: true,
  },
  {
    title: 'Future Path Aid',
    desc: 'Smart decision-support system helping students choose optimal career paths based on skills, interests, and market demand analysis.',
    tags: ['Python', 'ML', 'React', 'SQL'],
    github: 'https://github.com/ZahikAbasdar',
    color: '#ff6584',
    featured: true,
  },
  {
    title: 'Movie Recommender',
    desc: 'Collaborative and content-based filtering engine with a clean web interface. Serves personalized recommendations in real time.',
    tags: ['Python', 'Scikit-learn', 'Streamlit'],
    github: 'https://github.com/ZahikAbasdar',
    color: '#43e97b',
    featured: false,
  },
  {
    title: 'Employee Insights Hub',
    desc: 'HR analytics dashboard built with Power BI and Python. Visualizes attrition, performance trends, and departmental KPIs.',
    tags: ['Power BI', 'Python', 'SQL'],
    github: 'https://github.com/ZahikAbasdar',
    color: '#f59e0b',
    featured: false,
  },
  {
    title: 'Retail Intelligence Engine',
    desc: 'End-to-end retail analytics platform tracking inventory, sales forecasting, and customer segmentation with predictive models.',
    tags: ['Python', 'ML', 'Tableau', 'MySQL'],
    github: 'https://github.com/ZahikAbasdar',
    color: '#06b6d4',
    featured: false,
  },
  {
    title: 'Medicalpedia',
    desc: 'Medical information system with symptom checker, drug interaction data, and NLP-based medical Q&A assistant.',
    tags: ['Python', 'NLP', 'Flask', 'MongoDB'],
    github: 'https://github.com/ZahikAbasdar',
    color: '#ec4899',
    featured: false,
  },
  {
    title: 'Smart Chatbot Zahik',
    desc: 'Context-aware conversational AI with memory, built on transformer-based models. Handles multi-turn conversations intelligently.',
    tags: ['Python', 'Transformers', 'LangChain'],
    github: 'https://github.com/ZahikAbasdar',
    color: '#8b5cf6',
    featured: false,
  },
  {
    title: 'Route Optimizer',
    desc: 'Graph-based route optimization engine using Dijkstra and A* algorithms. Built for logistics and delivery fleet management.',
    tags: ['Python', 'Algorithms', 'React', 'Maps API'],
    github: 'https://github.com/ZahikAbasdar',
    color: '#f97316',
    featured: false,
  },
]

export default function Projects() {
  const { ref, visible } = useReveal(0.05)
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="projects" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          <p className="section-label mb-4">03 — Projects</p>
          <div className="flex items-end justify-between mb-16 flex-wrap gap-4">
            <h2 className="font-display font-bold text-4xl md:text-5xl">
              Things I've <span className="gradient-text">built.</span>
            </h2>
            <a
              href="https://github.com/ZahikAbasdar"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-text-dim hover:text-accent transition-colors duration-300 flex items-center gap-2"
              style={{ cursor: 'none' }}
            >
              All projects ↗
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className={`project-card glass rounded-sm p-6 border border-border flex flex-col gap-4 ${
                  project.featured ? 'md:col-span-1' : ''
                }`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                data-hover
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div
                    className="w-10 h-10 rounded-sm flex items-center justify-center text-lg font-display font-bold transition-all duration-300"
                    style={{
                      background: `${project.color}20`,
                      color: project.color,
                      transform: hovered === i ? 'scale(1.1) rotate(5deg)' : 'scale(1)',
                    }}
                  >
                    {project.title[0]}
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 flex items-center justify-center border border-border rounded-sm hover:border-accent transition-all duration-300 text-text-dim hover:text-accent"
                    style={{ cursor: 'none' }}
                    aria-label="GitHub"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                </div>

                {/* Title + desc */}
                <div className="flex-1">
                  <h3 className="font-display font-bold text-lg text-text mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-body text-sm text-text-dim leading-relaxed">{project.desc}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2.5 py-1 rounded-sm border border-border text-muted"
                      style={{ borderColor: `${project.color}25`, color: project.color + 'cc' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bottom accent line */}
                <div
                  className="h-px w-0 transition-all duration-500 rounded-full"
                  style={{
                    background: project.color,
                    width: hovered === i ? '100%' : '0%',
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
