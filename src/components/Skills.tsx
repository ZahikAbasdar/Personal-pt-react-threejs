import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const skillGroups = [
  {
    category: 'Languages',
    icon: '{ }',
    color: '#6c63ff',
    skills: ['Python', 'Java', 'SQL', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Data & AI',
    icon: '⚡',
    color: '#ff6584',
    skills: ['Machine Learning', 'NLP', 'Predictive Modeling', 'Deep Learning', 'Data Mining'],
  },
  {
    category: 'BI Tools',
    icon: '◈',
    color: '#43e97b',
    skills: ['Power BI', 'Tableau', 'Excel', 'Pandas', 'NumPy'],
  },
  {
    category: 'Frameworks',
    icon: '⬡',
    color: '#f59e0b',
    skills: ['React', 'Node.js', 'Flask', 'FastAPI', 'Streamlit'],
  },
  {
    category: 'Databases',
    icon: '▣',
    color: '#06b6d4',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL', 'SQLite'],
  },
]

export default function Skills() {
  const { ref, visible } = useReveal(0.1)

  return (
    <section id="skills" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          <p className="section-label mb-4">04 — Skills</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-16">
            Tools of the <span className="gradient-text">trade.</span>
          </h2>

          <div className="flex flex-col gap-6">
            {skillGroups.map((group, i) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, x: -20 }}
                animate={visible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="glass rounded-sm p-6 border border-border"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-mono text-lg" style={{ color: group.color }}>
                    {group.icon}
                  </span>
                  <h3 className="font-display font-semibold text-sm tracking-wide text-text-dim uppercase">
                    {group.category}
                  </h3>
                  <div className="flex-1 h-px" style={{ background: `${group.color}20` }} />
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="skill-pill font-mono text-sm px-4 py-2 rounded-sm border border-border text-text-dim"
                      style={{ cursor: 'default' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
