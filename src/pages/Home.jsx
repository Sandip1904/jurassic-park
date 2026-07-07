import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { PageHeader, Section, StatGrid } from '../components/ui/Primitives.jsx'
import { dinosaurs, attractions, stats, timeline } from '../data/index.js'

const features = [
  {
    title: 'Living Habitats',
    desc: '12 sectors spanning Cretaceous plains to Jurassic canopy, each with climate-controlled enclosures.',
    icon: '🌿'
  },
  {
    title: 'Genetic Integrity',
    desc: 'Multi-layered DNA verification and embryo backup. Every animal is logged on the blockchain ledger.',
    icon: '🧬'
  },
  {
    title: 'Field-Grade Safety',
    desc: 'Pressure fences, motion sensors, drone escort, and a 24/7 ranger squadron — all redundant.',
    icon: '🛡'
  },
  {
    title: 'Real-time Telemetry',
    desc: 'Health, location, and behavior of every specimen is streamed to our guest app.',
    icon: '📡'
  }
]

export default function Home() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <>
      {/* HERO */}
      <section ref={ref} className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-32 pb-20">
          <motion.div style={{ y, opacity }} className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="chip mb-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Park is OPEN — Sector 7 unlocked
                </div>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] tracking-tight text-balance">
                  <span className="block text-jungle-50">Step into</span>
                  <span className="block bg-gradient-to-r from-jungle-200 via-jungle-400 to-amber-glow bg-clip-text text-transparent">
                    a world that
                  </span>
                  <span className="block text-jungle-50">never went extinct.</span>
                </h1>
                <p className="mt-8 text-lg sm:text-xl text-jungle-100/70 max-w-2xl text-balance">
                  A 2,400-hectare immersive park where 23 species of prehistoric life roam in
                  re-created habitats — guided by science, secured by technology.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link to="/tickets" className="btn-primary">
                    Book your expedition
                    <span aria-hidden>→</span>
                  </Link>
                  <Link to="/dinosaurs" className="btn-secondary">
                    Meet the dinosaurs
                  </Link>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="lg:col-span-5"
            >
              <HeroVisual />
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative scan line */}
        <div className="pointer-events-none absolute inset-0 scan-line" />
      </section>

      {/* STATS */}
      <Section>
        <StatGrid items={stats} />
      </Section>

      {/* FEATURED DINOSAURS */}
      <Section>
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="chip mb-3">Featured specimens</div>
            <h2 className="section-title">Iconic dinosaurs</h2>
          </div>
          <Link to="/dinosaurs" className="text-jungle-300 hover:text-jungle-200 text-sm font-mono uppercase tracking-widest">
            All species →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dinosaurs.slice(0, 3).map((d, i) => (
            <motion.article
              key={d.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="dino-card p-1"
            >
              <div
                className="aspect-[4/3] rounded-2xl relative overflow-hidden"
                style={{
                  background: `radial-gradient(ellipse at 30% 20%, ${d.color}55, transparent 60%), linear-gradient(135deg, #0a1f0a, #050a05)`
                }}
              >
                <DinoSilhouette seed={d.id} />
                <div className="absolute top-3 left-3 chip">
                  {d.threat}
                </div>
                <div className="absolute bottom-3 right-3 text-[10px] font-mono text-jungle-200/70">
                  {d.period}
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs font-mono uppercase tracking-widest text-jungle-400">
                  {d.species}
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-jungle-50">
                  {d.name}
                </h3>
                <p className="mt-2 text-sm text-jungle-100/70 line-clamp-2">{d.summary}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-jungle-200/60">
                  <span>Length: <span className="text-jungle-100">{d.length}</span></span>
                  <span>Diet: <span className="text-jungle-100">{d.diet}</span></span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* FEATURES GRID */}
      <Section className="py-20">
        <div className="text-center mb-14">
          <div className="chip mb-3 mx-auto">Why Jurassic Adventure</div>
          <h2 className="section-title">A park built on science</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="stat-card"
            >
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-4 font-display text-xl font-bold text-jungle-50">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-jungle-100/70 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ATTRACTIONS PREVIEW */}
      <Section>
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="chip mb-3">Six signature experiences</div>
            <h2 className="section-title">Pick your adventure</h2>
          </div>
          <Link to="/attractions" className="text-jungle-300 hover:text-jungle-200 text-sm font-mono uppercase tracking-widest">
            See all →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {attractions.slice(0, 3).map((a, i) => (
            <motion.article
              key={a.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="dino-card"
            >
              <div className="aspect-[16/9]" style={{ background: a.image }}>
                <div className="w-full h-full grid place-items-center">
                  <div className="text-5xl">🦖</div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-xs text-jungle-200/60 font-mono uppercase tracking-widest">
                  <span>{a.duration}</span>
                  <span>{a.level}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-jungle-50">
                  {a.name}
                </h3>
                <p className="mt-2 text-sm text-jungle-100/70 line-clamp-2">{a.summary}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* TIMELINE */}
      <Section>
        <div className="text-center mb-14">
          <div className="chip mb-3 mx-auto">The story</div>
          <h2 className="section-title">From genome to ground</h2>
        </div>
        <div className="relative pl-8 md:pl-0">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-jungle-500/40 via-jungle-700/40 to-transparent" />
          {timeline.map((t, i) => (
            <motion.div
              key={t.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative md:grid md:grid-cols-2 md:gap-10 mb-10 ${
                i % 2 ? 'md:[direction:rtl]' : ''
              }`}
            >
              <div className="md:[direction:ltr]">
                <div className={`flex items-start gap-4 ${i % 2 ? 'md:flex-row-reverse md:text-right' : ''}`}>
                  <div className="absolute -left-1 md:relative md:left-auto h-3 w-3 rounded-full bg-jungle-400 ring-4 ring-jungle-950 mt-1.5" />
                  <div>
                    <div className="font-mono text-sm text-jungle-400 tracking-widest">
                      {t.year}
                    </div>
                    <p className="mt-1 text-jungle-100/80 max-w-md">{t.event}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="py-20">
        <div className="relative overflow-hidden glass-strong rounded-3xl p-10 sm:p-16 text-center">
          <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-amber-glow opacity-20 pointer-events-none" />
          <div className="relative">
            <div className="chip mx-auto mb-4">Limited 2026 expeditions</div>
            <h2 className="section-title text-balance">The gates open in 90 days</h2>
            <p className="mt-6 text-jungle-100/70 max-w-2xl mx-auto text-balance">
              Pre-booking secures your sector passes, lab tour slots, and a digital field guide
              for the year.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/tickets" className="btn-lava">
                Reserve your expedition
                <span aria-hidden>→</span>
              </Link>
              <Link to="/tours" className="btn-secondary">Compare tour packages</Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}

// Inline SVG silhouettes — fully procedural, zero asset cost
function DinoSilhouette({ seed }) {
  // tiny variations
  const variants = {
    trex: 'M14 60c0-8 6-14 14-14l8-12c4-8 12-12 20-10 8 2 12 10 8 18-2 4-4 6-8 8l8 6-8 4-6-2-4 6-12-4-8 6-12-2z',
    tricera: 'M14 64l8-22 8-12 14 4 12-2 8 12 6 18-10 4-6-8-8 4-8-2-6 4-8-2z',
    raptor: 'M14 60c4-6 8-10 14-12l8-10c4-6 12-6 16 0 4 4 4 12 0 16l8 4-6 4-4-2-4 4-8-2-6 4-10-2z',
    bronto: 'M10 70c4-2 8-2 12-2l4-18 8-22 12 4 6 24 6 12 8 2-2 4-8-2-6 4-12-2-10 4-12-2z',
    stego: 'M14 64c2-4 6-6 10-6l6-14 6 4 4-8 6 4 4-4 6 8 4 12 6 4-4 4-8-2-6 4-10-2-8 4-10-2z',
    spino: 'M14 62c0-6 4-12 12-14l6-8c4-6 10-8 16-4 6 4 6 12 2 16l-4 4 4 4-4 4-6-2-4 4-10-2-6 4z'
  }
  const path = variants[seed] || variants.trex
  return (
    <svg
      viewBox="0 0 100 80"
      className="absolute inset-0 w-full h-full opacity-90"
      preserveAspectRatio="xMidYMax meet"
    >
      <defs>
        <linearGradient id={`g-${seed}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#9ccc65" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#33691e" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <path d={path} fill={`url(#g-${seed})`} stroke="#0a1f0a" strokeWidth="0.5" />
    </svg>
  )
}

function HeroVisual() {
  return (
    <div className="relative aspect-square max-w-md mx-auto">
      <div className="absolute inset-0 rounded-full bg-amber-glow opacity-30 blur-3xl animate-pulse-slow" />
      <div className="absolute inset-4 rounded-full glass-strong grid place-items-center overflow-hidden">
        <svg viewBox="0 0 200 200" className="w-3/4 h-3/4 animate-float">
          <defs>
            <radialGradient id="heroG" cx="50%" cy="40%">
              <stop offset="0%" stopColor="#9ccc65" />
              <stop offset="100%" stopColor="#1b5e20" />
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="80" fill="url(#heroG)" />
          <path
            d="M30 130c0-20 16-34 36-34l16-26c8-16 24-22 38-18 14 4 22 18 18 30-2 6-6 10-12 12l12 10-12 6-8-4-6 8-18-4-12 6-18-2z"
            fill="#0a1f0a"
            opacity="0.7"
          />
          <circle cx="120" cy="60" r="3" fill="#ffc107" />
          <text
            x="100"
            y="180"
            textAnchor="middle"
            fontFamily="Cinzel, serif"
            fontSize="10"
            fill="#9ccc65"
            opacity="0.6"
          >
            EST. 1990
          </text>
        </svg>
      </div>
      <div className="absolute -bottom-2 -right-2 chip">Live: Sector 7</div>
      <div className="absolute -top-2 -left-2 chip">Apex present</div>
    </div>
  )
}
