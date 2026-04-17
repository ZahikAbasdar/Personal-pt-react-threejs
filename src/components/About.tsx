import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const traits = [
  { icon: '⬡', label: 'Python', sub: 'Primary language' },
  { icon: '⬡', label: 'SQL / BI', sub: 'Power BI · Tableau' },
  { icon: '⬡', label: 'ML / AI', sub: 'Sklearn · TensorFlow' },
  { icon: '⬡', label: 'Full Stack', sub: 'React · Node · Flask' },
]

export default function About() {
  const { ref, visible } = useReveal()

  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`reveal stagger ${visible ? 'visible' : ''}`}>
          {/* Section label */}
          <p className="section-label mb-4">01 — About</p>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <h2 className="font-display font-bold text-4xl md:text-5xl leading-tight mb-6">
                Building with data,
                <br />
                <span className="gradient-text">thinking in systems.</span>
              </h2>
              <p className="font-body text-text-dim leading-relaxed mb-4">
                I'm Zahik Abas — a Data Analyst and Software Engineer based in Sopore,
                Jammu & Kashmir, India. I bridge the gap between raw data and meaningful
                outcomes, specializing in Python, SQL, Power BI, and AI-driven systems.
              </p>
              <p className="font-body text-text-dim leading-relaxed mb-8">
                With 40+ real-world projects spanning data analytics, machine learning,
                and full-stack development, I approach every problem with curiosity and
                rigor. 500+ DSA problems solved — problem solving is a lifestyle.
              </p>

              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent-3 rounded-full animate-pulse" />
                <p className="font-mono text-sm text-accent-3">Available for opportunities</p>
              </div>
            </div>

            {/* Trait cards */}
            <div className="grid grid-cols-2 gap-3">
              {traits.map((t, i) => (
                <motion.div
                  key={t.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={visible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="glass rounded-sm p-5 border border-border hover:border-accent transition-colors duration-300 group"
                  data-hover
                >
                  <span className="text-accent text-2xl mb-3 block group-hover:scale-110 transition-transform duration-300">
                    {t.icon}
                  </span>
                  <p className="font-display font-semibold text-text mb-1">{t.label}</p>
                  <p className="font-mono text-xs text-muted">{t.sub}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Location badge */}
          <div className="mt-12 inline-flex items-center gap-3 px-5 py-3 border border-border rounded-full">
            <span className="w-2 h-2 bg-accent-2 rounded-full" />
            <span className="font-mono text-sm text-text-dim">Sopore, Jammu & Kashmir, India</span>
          </div>
        </div>
      </div>
    </section>
  )
}
