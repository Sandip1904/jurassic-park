import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PageHeader, Section } from '../components/ui/Primitives.jsx'
import DinosaurScene from '../components/three/DinosaurScene.jsx'
import { dinosaurs } from '../data/index.js'

const filters = ['All', 'Carnivore', 'Herbivore', 'Piscivore']

export default function Dinosaurs() {
  const [active, setActive] = useState(dinosaurs[0].id)
  const [dietFilter, setDietFilter] = useState('All')
  const current = dinosaurs.find((d) => d.id === active)

  const list = dinosaurs.filter(
    (d) => dietFilter === 'All' || d.diet === dietFilter
  )

  return (
    <>
      <PageHeader
        eyebrow="Six featured species"
        title="Meet the dinosaurs"
        subtitle="Click any specimen to load a 3D model. Drag to rotate — every creature is rendered live in your browser."
      />

      <Section className="py-4">
        <div className="flex flex-wrap gap-2 mb-8">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setDietFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                dietFilter === f
                  ? 'bg-jungle-500/20 border-jungle-400 text-jungle-50'
                  : 'border-jungle-700/40 text-jungle-200/70 hover:border-jungle-500/60'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden glass-strong">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0"
                >
                  <DinosaurScene species={current} />
                </motion.div>
              </AnimatePresence>
              <div className="absolute top-4 left-4 chip">{current.threat}</div>
              <div className="absolute bottom-4 right-4 text-xs font-mono text-jungle-300/80 tracking-widest">
                Drag to rotate · scroll to zoom
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="mt-6"
              >
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-jungle-400">
                      {current.species} · {current.period}
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-jungle-50 mt-1">
                      {current.name}
                    </h2>
                    <p className="mt-3 text-jungle-100/70 max-w-2xl">{current.summary}</p>
                  </div>
                </div>

                <div className="mt-6 grid sm:grid-cols-2 gap-3">
                  <FactRow label="Length" value={current.length} />
                  <FactRow label="Weight" value={current.weight} />
                  <FactRow label="Diet" value={current.diet} />
                  <FactRow label="Habitat" value={current.location} />
                </div>

                <div className="mt-6">
                  <div className="text-xs font-mono uppercase tracking-widest text-jungle-400 mb-3">
                    Key facts
                  </div>
                  <ul className="space-y-2">
                    {current.facts.map((f, i) => (
                      <motion.li
                        key={f}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-start gap-3 text-sm text-jungle-100/80"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-jungle-400 flex-shrink-0" />
                        {f}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-jungle-400 mb-2">
              Specimens
            </div>
            {list.map((d) => (
              <button
                key={d.id}
                onClick={() => setActive(d.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all ${
                  d.id === active
                    ? 'bg-jungle-500/15 border-jungle-400/70 shadow-lg shadow-jungle-500/10'
                    : 'border-jungle-700/40 hover:border-jungle-500/60 hover:bg-jungle-900/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-display text-lg font-bold text-jungle-50">
                      {d.name}
                    </div>
                    <div className="text-xs text-jungle-200/60 font-mono">
                      {d.species}
                    </div>
                  </div>
                  <div className="text-xs text-jungle-300/80 text-right">
                    <div>{d.diet}</div>
                    <div>{d.length}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}

function FactRow({ label, value }) {
  return (
    <div className="stat-card !p-4">
      <div className="text-[10px] font-mono uppercase tracking-widest text-jungle-400">
        {label}
      </div>
      <div className="mt-1 text-jungle-50 font-semibold">{value}</div>
    </div>
  )
}
