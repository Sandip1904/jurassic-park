import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const sections = [
  {
    title: 'Explore',
    links: [
      { to: '/attractions', label: 'Attractions' },
      { to: '/dinosaurs', label: 'Dinosaurs' },
      { to: '/tours', label: 'Tours' },
      { to: '/gallery', label: 'Gallery' }
    ]
  },
  {
    title: 'Plan',
    links: [
      { to: '/tickets', label: 'Tickets' },
      { to: '/about', label: 'About' },
      { to: '/contact', label: 'Contact' }
    ]
  },
  {
    title: 'Connect',
    links: [
      { to: '/contact', label: 'Press' },
      { to: '/contact', label: 'Careers' },
      { to: '/contact', label: 'Investors' }
    ]
  }
]

export default function Footer() {
  return (
    <footer className="relative z-10 mt-20 border-t border-jungle-700/40 bg-jungle-950/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 grid place-items-center rounded-full bg-jungle-500/20">
                <svg viewBox="0 0 64 64" className="h-7 w-7">
                  <path
                    d="M14 44c2-6 6-10 12-12l4-6c2-4 6-6 10-6 6 0 10 4 10 10 0 4-2 6-4 8l4 4-4 4-4-2-2 4-6-2-4 4-6-2-2 4-8-2v-6z"
                    fill="#9ccc65"
                    stroke="#33691e"
                    strokeWidth="2"
                  />
                  <circle cx="42" cy="24" r="2" fill="#0a1f0a" />
                </svg>
              </div>
              <div className="font-display text-xl font-bold tracking-wider text-jungle-100">
                JURASSIC ADVENTURE
              </div>
            </div>
            <p className="mt-4 text-sm text-jungle-200/70 max-w-sm">
              A fully immersive 3D adventure into the late Cretaceous. Witness living
              dinosaurs in their restored habitats, crafted with cinematic fidelity.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex max-w-sm items-center gap-2"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 rounded-full bg-jungle-900/60 border border-jungle-700 px-4 py-2.5 text-sm text-jungle-100 placeholder-jungle-400/60 focus:outline-none focus:border-jungle-400"
              />
              <button className="btn-primary text-sm py-2.5">Subscribe</button>
            </form>
          </div>

          {sections.map((s) => (
            <div key={s.title}>
              <div className="text-xs font-mono uppercase tracking-[0.3em] text-jungle-400">
                {s.title}
              </div>
              <ul className="mt-4 space-y-2">
                {s.links.map((l, i) => (
                  <li key={i}>
                    <Link
                      to={l.to}
                      className="text-sm text-jungle-100/80 hover:text-jungle-50 transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-jungle-800/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-jungle-300/60 font-mono">
            © 2026 JURASSIC ADVENTURE PARK — A DEMO EXPERIENCE
          </div>
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            className="text-xs font-mono text-jungle-400 flex items-center gap-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            SYSTEMS NOMINAL
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
