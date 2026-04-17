import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const experiences = [
  {
    company: 'Accenture',
    role: 'Data Analyst Intern',
    period: 'Mar 2026 – Present',
    color: '#6c63ff',
    points: [
      'Built interactive dashboards using Power BI, SQL, and Python',
      'Conducted data analysis and automated reporting workflows',
      'Contributed to an AI-based analytics platform project',
    ],
  },
  {
    company: 'Sure Trust',
    role: 'Data Science Intern',
    period: 'Jan 2026 – Present',
    color: '#ff6584',
    points: [
      'Developed ML models and end-to-end pipelines',
      'Built and deployed AI systems for real-world use cases',
      'Core contributor to AI Career Growth Engine project',
    ],
  },
  {
    company: 'Ducat Education',
    role: 'Java & Python Trainee',
    period: 'Jun 2025 – Jul 2025',
    color: '#43e97b',
    points: [
      'Intensive training in Java and Python fundamentals',
      'Hands-on projects and algorithm implementation',
    ],
  },
]

export default function Experience() {
  const { ref, visible } = useReveal(0.1)

  return (
    <section id="experience" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          <p className="section-label mb-4">02 — Experience</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-16">
            Where I've <span className="gradient-text">worked.</span>
          </h2>

          <div className="relative">
            {/* Timeline spine */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px"
              style={{ background: 'linear-gradient(to bottom, #6c63ff, #ff6584, #43e97b, transparent)', opacity: 0.3 }}
            />

            <div className="flex flex-col gap-12">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -30 }}
                  animate={visible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pl-16 md:pl-20"
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute left-4 md:left-6 top-3 w-5 h-5 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: exp.color, background: '#050508' }}
                  >
                    <div className="w-2 h-2 rounded-full" style={{ background: exp.color }} />
                  </div>

                  <div className="glass rounded-sm p-6 border border-border hover:border-opacity-40 transition-all duration-300 group"
                    style={{ borderColor: 'var(--border)' }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = exp.color + '40'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="font-display font-bold text-xl text-text">{exp.role}</h3>
                        <p className="font-mono text-sm mt-0.5" style={{ color: exp.color }}>
                          {exp.company}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-muted px-3 py-1 border border-border rounded-full">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="flex flex-col gap-2">
                      {exp.points.map((p, j) => (
                        <li key={j} className="flex items-start gap-3 text-text-dim font-body text-sm leading-relaxed">
                          <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: exp.color }} />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
