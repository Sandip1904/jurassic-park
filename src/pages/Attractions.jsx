import { motion } from 'framer-motion'
import { PageHeader, Section } from '../components/ui/Primitives.jsx'
import { attractions } from '../data/index.js'

export default function Attractions() {
  return (
    <>
      <PageHeader
        eyebrow="Six signature experiences"
        title="Attractions"
        subtitle="From gentle canopy flyovers to high-thrill night watches — pick the pace, pick the peril."
      />
      <Section className="py-8">
        <div className="grid lg:grid-cols-2 gap-6">
          {attractions.map((a, i) => (
            <motion.article
              key={a.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="dino-card overflow-hidden"
            >
              <div className="grid sm:grid-cols-5">
                <div
                  className="sm:col-span-2 aspect-square sm:aspect-auto relative grid place-items-center"
                  style={{ background: a.image }}
                >
                  <div className="text-7xl">🦖</div>
                  <div className="absolute top-3 left-3 chip">{a.level}</div>
                </div>
                <div className="sm:col-span-3 p-6">
                  <div className="text-xs font-mono uppercase tracking-widest text-jungle-400">
                    {a.duration}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-jungle-50">
                    {a.name}
                  </h3>
                  <p className="mt-2 text-sm text-jungle-100/70 leading-relaxed">
                    {a.summary}
                  </p>
                  <ul className="mt-4 grid grid-cols-2 gap-2">
                    {a.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-jungle-200/80">
                        <span className="mt-1 h-1 w-1 rounded-full bg-jungle-400 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>
    </>
  )
}
