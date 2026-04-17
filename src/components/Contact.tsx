import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const socials = [
  {
    label: 'LinkedIn',
    handle: 'zahik-abas',
    href: 'https://www.linkedin.com/in/zahik-abas-2646572a4/',
    color: '#0A66C2',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'GitHub',
    handle: 'ZahikAbasdar',
    href: 'https://github.com/ZahikAbasdar',
    color: '#e8e8f0',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
  },
  {
    label: 'LeetCode',
    handle: 'ZahikAbas',
    href: 'https://leetcode.com/u/ZahikAbas',
    color: '#FFA116',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
      </svg>
    ),
  },
  {
    label: 'GeeksforGeeks',
    handle: 'user_f3f23u0irh7',
    href: 'https://www.geeksforgeeks.org/profile/user_f3f23u0irh7',
    color: '#2F8D46',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.45 14.315c-.143.28-.334.532-.565.745a3.691 3.691 0 0 1-1.104.695 4.51 4.51 0 0 1-1.551.261 4.54 4.54 0 0 1-1.234-.158 3.01 3.01 0 0 1-.944-.432 3.034 3.034 0 0 1-.648-.663l.005 1.01H13.42V8.218h1.985v4.012l-.005.125a3.19 3.19 0 0 1 .632-.727 3.0 3.0 0 0 1 .96-.532 3.977 3.977 0 0 1 1.252-.183c.556 0 1.07.097 1.538.31.469.214.876.514 1.217.905.34.39.605.855.79 1.38.186.524.279 1.1.279 1.713 0 .336-.036.68-.106 1.027a4.98 4.98 0 0 1-.311 1.067zM19.35 12.9a2.498 2.498 0 0 0-.45-1.569 1.576 1.576 0 0 0-1.329-.596c-.524 0-.958.176-1.295.527-.34.352-.51.84-.51 1.454 0 .626.175 1.117.527 1.467.353.352.8.527 1.343.527.524 0 .953-.184 1.295-.554.34-.37.51-.863.42-1.257zM2.55 14.315a4.975 4.975 0 0 0 .31 1.067c.186.524.45.99.79 1.38.341.39.748.69 1.217.905.469.213.982.31 1.538.31.448 0 .864-.06 1.252-.183a3.0 3.0 0 0 0 .96-.532 3.19 3.19 0 0 0 .632-.727l-.005.125v4.013h1.985V8.218h-1.985l.005 1.01a3.034 3.034 0 0 0-.648-.663 3.01 3.01 0 0 0-.944-.432 4.54 4.54 0 0 0-1.234-.158 4.51 4.51 0 0 0-1.551.261 3.691 3.691 0 0 0-1.104.695 3.39 3.39 0 0 0-.565.745A4.98 4.98 0 0 0 2.55 12.9c0 .336.036.68.106 1.027.07.348.185.676.311.967l-.417.421zM4.65 12.9c0-.614.17-1.102.51-1.454.337-.351.771-.527 1.295-.527.543 0 .99.175 1.343.527.352.35.527.841.527 1.467 0 .614-.17 1.107-.51 1.467-.34.37-.77.554-1.296.554-.524 0-.957-.175-1.305-.527a2.004 2.004 0 0 1-.564-1.507z"/>
      </svg>
    ),
  },
  {
    label: 'Medium',
    handle: '@zahikabas.btec',
    href: 'https://medium.com/@zahikabas.btec',
    color: '#e8e8f0',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
      </svg>
    ),
  },
]

export default function Contact() {
  const { ref, visible } = useReveal(0.1)

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(108,99,255,0.06) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          <p className="section-label mb-4">07 — Contact</p>

          {/* CTA banner */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-sm p-10 md:p-16 border border-border text-center mb-12 relative overflow-hidden"
          >
            {/* Corner decoration */}
            <div className="absolute top-0 left-0 w-24 h-24 border-l border-t border-accent opacity-20 rounded-tl-sm" />
            <div className="absolute bottom-0 right-0 w-24 h-24 border-r border-b border-accent-2 opacity-20 rounded-br-sm" />

            <h2 className="font-display font-black text-4xl md:text-6xl mb-4 leading-tight">
              Let's build
              <br />
              <span className="gradient-text">something great.</span>
            </h2>
            <p className="font-body text-text-dim max-w-xl mx-auto mb-10 leading-relaxed">
              Open to internships, collaborations, and freelance projects in
              data analytics, machine learning, and full-stack development.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:zahikabas.btec@gmail.com"
                className="px-8 py-3.5 bg-accent text-white font-display font-semibold text-sm rounded-sm hover:bg-opacity-90 transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
                style={{ cursor: 'none' }}
              >
                Send Email ↗
              </a>
              <a
                href="https://www.linkedin.com/in/zahik-abas-2646572a4/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 border border-border text-text-dim font-display font-semibold text-sm rounded-sm hover:border-accent hover:text-accent transition-all duration-300 inline-flex items-center gap-2"
                style={{ cursor: 'none' }}
              >
                LinkedIn ↗
              </a>
            </div>
          </motion.div>

          {/* Social links grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {socials.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="glass rounded-sm p-4 border border-border flex flex-col gap-3 hover:scale-105 transition-all duration-300 group"
                style={{ cursor: 'none', textDecoration: 'none' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = s.color + '50'
                  ;(e.currentTarget as HTMLElement).style.boxShadow = `0 0 24px ${s.color}15`
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                  ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
                }}
                data-hover
              >
                <div style={{ color: s.color }} className="opacity-80 group-hover:opacity-100 transition-opacity">
                  {s.icon}
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-text">{s.label}</p>
                  <p className="font-mono text-xs text-muted mt-0.5 truncate">{s.handle}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
