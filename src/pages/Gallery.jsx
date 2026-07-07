import { useState } from 'react'
import { motion } from 'framer-motion'
import { PageHeader, Section } from '../components/ui/Primitives.jsx'
import { gallery } from '../data/index.js'

const tones = {
  dawn: 'linear-gradient(135deg, #1b5e20, #558b2f, #ffc107)',
  danger: 'linear-gradient(135deg, #1a0a0a, #bf360c, #ff6f00)',
  water: 'linear-gradient(135deg, #0a1f0a, #1b5e20, #33691e)',
  forest: 'linear-gradient(135deg, #0a1f0a, #1b5e20, #689f38)',
  lava: 'linear-gradient(135deg, #1a0a0a, #ff6f00, #ffc107)',
  dusk: 'linear-gradient(135deg, #0a1f0a, #33691e, #bf360c)',
  plains: 'linear-gradient(135deg, #558b2f, #9ccc65, #c5e1a5)',
  lab: 'linear-gradient(135deg, #050a05, #1b5e20, #9ccc65)',
  night: 'linear-gradient(135deg, #050a05, #0a1f0a, #1b5e20)'
}

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const tags = ['All', ...new Set(gallery.map((g) => g.tag))]
  const list = filter === 'All' ? gallery : gallery.filter((g) => g.tag === filter)

  return (
    <>
      <PageHeader
        eyebrow="Park in frames"
        title="Gallery"
        subtitle="A field journal from across the sectors — collected by rangers, researchers, and guests."
      />
      <Section className="py-8">
        <div className="flex flex-wrap gap-2 mb-8">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                filter === t
                  ? 'bg-jungle-500/20 border-jungle-400 text-jungle-50'
                  : 'border-jungle-700/40 text-jungle-200/70 hover:border-jungle-500/60'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {list.map((g, i) => (
            <motion.figure
              key={g.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="dino-card group cursor-pointer"
            >
              <div
                className="aspect-[4/5] relative grid place-items-center"
                style={{ background: tones[g.tone] || tones.forest }}
              >
                <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity bg-jungle-950/40">
                  <span className="text-jungle-100 text-sm font-mono uppercase tracking-widest">
                    View →
                  </span>
                </div>
                <div className="text-6xl opacity-80">📷</div>
                <div className="absolute top-3 left-3 chip">{g.tag}</div>
              </div>
              <figcaption className="p-4 text-sm text-jungle-100 font-medium">
                {g.title}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Section>
    </>
  )
}
