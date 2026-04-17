export default function Footer() {
  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} Zahik Abas. Built with React + Three.js
        </p>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-3 animate-pulse" />
          <p className="font-mono text-xs text-muted">Sopore, J&K, India</p>
        </div>
      </div>
    </footer>
  )
}
