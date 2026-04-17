import { Suspense, useRef, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import Scene from './Scene'

const WORDS = ['Data Analyst', 'ML Engineer', 'Full Stack Dev', 'Problem Solver']

export default function Hero() {
  const [scrollY, setScrollY] = useState(0)
  const [wordIdx, setWordIdx] = useState(0)
  const rafRef = useRef<number>(0)
  const scrollRef = useRef(0)

  useEffect(() => {
    const onScroll = () => { scrollRef.current = window.scrollY }
    window.addEventListener('scroll', onScroll, { passive: true })

    const updateScroll = () => {
      setScrollY(prev => {
        const next = scrollRef.current
        if (Math.abs(next - prev) > 1) return next
        return prev
      })
      rafRef.current = requestAnimationFrame(updateScroll)
    }
    rafRef.current = requestAnimationFrame(updateScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx(i => (i + 1) % WORDS.length)
    }, 2800)
    return () => clearInterval(id)
  }, [])

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } }
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center" id="hero">
      {/* 3D Canvas */}
      <div
        className="absolute inset-0 z-0"
        style={{ opacity: Math.max(0, 1 - scrollY / 500) }}
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.5], fov: 50 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ background: 'transparent' }}
        >
          <Suspense fallback={null}>
            <Scene scrollY={scrollY} />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 70% 50%, transparent 30%, #050508 100%)' }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-40 z-0 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #050508)' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.p variants={itemVariants} className="section-label mb-6">
            ◈ Portfolio 2025
          </motion.p>

          <motion.h1 variants={itemVariants} className="font-display font-black leading-none mb-4"
            style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)' }}
          >
            Zahik
            <br />
            <span className="gradient-text">Abas</span>
          </motion.h1>

          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6 h-9">
            <div className="w-1 h-full bg-accent rounded-full" />
            <div className="overflow-hidden h-full flex items-center">
              <motion.p
                key={wordIdx}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-semibold text-xl text-text-dim"
              >
                {WORDS[wordIdx]}
              </motion.p>
            </div>
          </motion.div>

          <motion.p variants={itemVariants}
            className="font-body text-text-dim leading-relaxed max-w-lg mb-10"
            style={{ fontSize: '1rem' }}
          >
            Data Analyst & Software Engineer. Built 40+ real-world projects across
            ML, analytics, and full-stack. 500+ DSA problems solved.
          </motion.p>

          <motion.div variants={itemVariants} className="flex items-center gap-4 flex-wrap">
            <button
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-3 bg-accent text-white font-display font-semibold text-sm rounded-sm hover:bg-opacity-90 transition-all duration-300 hover:scale-105"
              style={{ cursor: 'none' }}
            >
              View Projects
            </button>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-3 border border-border text-text-dim font-display font-semibold text-sm rounded-sm hover:border-accent hover:text-accent transition-all duration-300"
              style={{ cursor: 'none' }}
            >
              Get in Touch ↗
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div variants={itemVariants} className="flex items-center gap-8 mt-12 pt-8 border-t border-border">
            {[
              { val: '40+', label: 'Projects' },
              { val: '500+', label: 'DSA Solved' },
              { val: '150+', label: 'GCloud Badges' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display font-bold text-2xl gradient-text">{s.val}</p>
                <p className="font-mono text-xs text-muted mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <p className="font-mono text-xs text-muted tracking-widest">SCROLL</p>
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent animate-pulse-slow" />
      </motion.div>
    </section>
  )
}
