import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const achievements = [
  {
    icon: '🥇',
    title: '1st Position',
    sub: 'LeetCode Weekly Contest',
    color: '#f59e0b',
    big: true,
  },
  {
    icon: '⚡',
    title: '500+',
    sub: 'DSA Problems Solved',
    color: '#6c63ff',
    big: true,
  },
  {
    icon: '🏅',
    title: '150+',
    sub: 'Google Cloud Badges',
    color: '#43e97b',
    big: true,
  },
]

const platforms = [
  { label: 'LeetCode', value: '500+ problems', href: 'https://leetcode.com/u/ZahikAbas', color: '#f59e0b' },
  { label: 'GeeksforGeeks', value: 'Active contributor', href: 'https://www.geeksforgeeks.org/profile/user_f3f23u0irh7', color: '#43e97b' },
  { label: 'Google Cloud', value: '150+ badges', href: '#', color: '#06b6d4' },
  { label: 'Medium', value: 'Technical writer', href: 'https://medium.com/@zahikabas.btec', color: '#e8e8f0' },
]

export default function Achievements() {
  const { ref, visible } = useReveal(0.1)

  return (
    <section id="achievements" className="py-32 relative">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(108,99,255,0.05) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          <p className="section-label mb-4">05 — Achievements</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-16">
            Milestones &amp; <span className="gradient-text">wins.</span>
          </h2>

          {/* Big stat cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={visible ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="glass rounded-sm p-8 border border-border flex flex-col items-center text-center group hover:border-opacity-50 transition-all duration-500"
                style={{ cursor: 'default' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = a.color + '50'
                  ;(e.currentTarget as HTMLElement).style.boxShadow = `0 0 40px ${a.color}10`
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                  ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
                }}
                data-hover
              >
                <span className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 block">
                  {a.icon}
                </span>
                <p
                  className="font-display font-black text-5xl md:text-6xl mb-2"
                  style={{ color: a.color }}
                >
                  {a.title}
                </p>
                <p className="font-mono text-sm text-text-dim tracking-wide">{a.sub}</p>

                {/* Animated underline */}
                <div className="mt-6 h-px w-12 rounded-full transition-all duration-500 group-hover:w-24"
                  style={{ background: a.color }}
                />
              </motion.div>
            ))}
          </div>

          {/* Platform activity row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {platforms.map((p, i) => (
              <motion.a
                key={p.label}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="glass rounded-sm p-4 border border-border flex flex-col gap-2 hover:border-opacity-50 transition-all duration-300 group"
                style={{ cursor: 'none', textDecoration: 'none' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = p.color + '50'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                }}
                data-hover
              >
                <div className="flex items-center justify-between">
                  <p className="font-display font-semibold text-sm text-text">{p.label}</p>
                  <span className="text-text-dim group-hover:text-accent transition-colors text-xs">↗</span>
                </div>
                <p className="font-mono text-xs" style={{ color: p.color }}>{p.value}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
