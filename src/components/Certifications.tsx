import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const certs = [
  {
    title: 'Google Data Analytics',
    issuer: 'Google',
    icon: 'G',
    color: '#4285F4',
    tags: ['SQL', 'R', 'Tableau', 'Data Viz'],
  },
  {
    title: 'Microsoft Power BI',
    issuer: 'Microsoft',
    icon: 'M',
    color: '#F25022',
    tags: ['DAX', 'Power Query', 'Dashboards'],
  },
  {
    title: 'Tableau Desktop Specialist',
    issuer: 'Tableau',
    icon: 'T',
    color: '#E97627',
    tags: ['Viz', 'Calculated Fields', 'LOD'],
  },
  {
    title: 'IBM Data Visualization',
    issuer: 'IBM / Coursera',
    icon: 'I',
    color: '#006699',
    tags: ['Python', 'Matplotlib', 'Seaborn'],
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'Andrew Ng / DeepLearning.AI',
    icon: 'A',
    color: '#6c63ff',
    tags: ['Regression', 'Neural Nets', 'Clustering'],
  },
  {
    title: 'Cybersecurity Foundations',
    issuer: 'Google',
    icon: 'G',
    color: '#34A853',
    tags: ['Security', 'Networks', 'Risk'],
  },
  {
    title: 'Full Stack Development',
    issuer: 'Meta / Coursera',
    icon: 'F',
    color: '#1877F2',
    tags: ['React', 'Node.js', 'APIs', 'DB'],
  },
]

export default function Certifications() {
  const { ref, visible } = useReveal(0.08)

  return (
    <section id="certifications" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          <p className="section-label mb-4">06 — Certifications</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-16">
            Verified <span className="gradient-text">credentials.</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {certs.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={visible ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="cert-card glass rounded-sm p-5 border border-border flex flex-col gap-4"
                data-hover
                style={{ cursor: 'default' }}
              >
                {/* Icon + issuer */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-sm flex items-center justify-center font-display font-black text-sm flex-shrink-0"
                    style={{ background: cert.color + '20', color: cert.color }}
                  >
                    {cert.icon}
                  </div>
                  <p className="font-mono text-xs text-muted leading-tight">{cert.issuer}</p>
                </div>

                {/* Title */}
                <p className="font-display font-semibold text-sm text-text leading-snug flex-1">
                  {cert.title}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {cert.tags.map(tag => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2 py-0.5 rounded-sm"
                      style={{ background: cert.color + '15', color: cert.color + 'cc' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bottom bar */}
                <div className="h-0.5 w-8 rounded-full" style={{ background: cert.color }} />
              </motion.div>
            ))}

            {/* "More coming" placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={visible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: certs.length * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="glass rounded-sm p-5 border border-dashed border-border flex flex-col items-center justify-center gap-2 min-h-[160px]"
            >
              <span className="text-2xl text-muted">+</span>
              <p className="font-mono text-xs text-muted text-center">More in progress...</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
