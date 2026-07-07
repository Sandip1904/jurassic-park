import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { to: '/', label: 'Home' },
  { to: '/attractions', label: 'Attractions' },
  { to: '/dinosaurs', label: 'Dinosaurs' },
  { to: '/tours', label: 'Tours' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/tickets', label: 'Tickets' },
  { to: '/about', label: 'About' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-jungle-950/80 backdrop-blur-xl border-b border-jungle-700/40 shadow-2xl shadow-jungle-950/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative h-10 w-10 grid place-items-center">
              <div className="absolute inset-0 rounded-full bg-jungle-500/20 group-hover:bg-jungle-400/30 transition" />
              <svg viewBox="0 0 64 64" className="relative h-8 w-8" fill="none">
                <path
                  d="M14 44c2-6 6-10 12-12l4-6c2-4 6-6 10-6 6 0 10 4 10 10 0 4-2 6-4 8l4 4-4 4-4-2-2 4-6-2-4 4-6-2-2 4-8-2v-6z"
                  fill="#9ccc65"
                  stroke="#33691e"
                  strokeWidth="2"
                />
                <circle cx="42" cy="24" r="2" fill="#0a1f0a" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg font-bold text-jungle-100 tracking-wider">
                JURASSIC
              </div>
              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-jungle-400">
                Adventure Park
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'nav-link-active' : ''}`
                }
              >
                {({ isActive }) => (
                  <span className="relative">
                    {l.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-jungle-400 rounded-full"
                      />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact" className="text-sm text-jungle-200/80 hover:text-jungle-100">
              Contact
            </Link>
            <Link to="/tickets" className="btn-primary text-sm py-2 px-5">
              Book Tickets
              <span aria-hidden>→</span>
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden h-10 w-10 grid place-items-center rounded-full glass"
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={`block h-0.5 w-5 bg-jungle-200 transition-transform ${
                  open ? 'translate-y-2 rotate-45' : ''
                }`}
              />
              <span className={`block h-0.5 w-5 bg-jungle-200 ${open ? 'opacity-0' : ''}`} />
              <span
                className={`block h-0.5 w-5 bg-jungle-200 transition-transform ${
                  open ? '-translate-y-2 -rotate-45' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden glass-strong border-t border-jungle-700/40"
          >
            <div className="px-6 py-4 grid gap-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-sm font-medium ${
                      isActive
                        ? 'bg-jungle-500/15 text-jungle-50'
                        : 'text-jungle-100/80 hover:bg-jungle-800/40'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link to="/tickets" className="btn-primary mt-2 w-full justify-center">
                Book Tickets →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
