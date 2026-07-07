import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { PageHeader, Section } from '../components/ui/Primitives.jsx'
import { tours } from '../data/index.js'

export default function Tours() {
  return (
    <>
      <PageHeader
        eyebrow="Three ways in"
        title="Tours & packages"
        subtitle="From a single day in the family pass to a two-day researcher expedition — choose your commitment."
      />
      <Section className="py-8">
        <div className="grid md:grid-cols-3 gap-6">
          {tours.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative glass-strong rounded-3xl p-8 ${
                t.id === 'vip' ? 'border-jungle-400/60 shadow-xl shadow-jungle-500/10' : ''
              }`}
            >
              {t.badge && (
                <div className="absolute -top-3 left-8 px-3 py-1 rounded-full bg-gradient-to-r from-lava-500 to-amber-glow text-[10px] font-mono tracking-widest text-jungle-950 font-bold">
                  {t.badge}
                </div>
              )}
              <div className="text-xs font-mono uppercase tracking-widest text-jungle-400">
                {t.duration}
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-jungle-50">
                {t.name}
              </h3>
              <p className="mt-2 text-sm text-jungle-100/70">{t.summary}</p>
              <div className="mt-6 flex items-end gap-1">
                <span className="text-xs text-jungle-300 font-mono">$</span>
                <span className="font-display text-5xl font-bold text-jungle-50">
                  {t.price}
                </span>
                <span className="text-sm text-jungle-300/70 mb-1.5">/guest</span>
              </div>
              <ul className="mt-6 space-y-2">
                {t.perks.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-jungle-100/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-jungle-400" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                to="/tickets"
                className={`mt-8 w-full justify-center ${
                  t.id === 'vip' ? 'btn-lava' : 'btn-primary'
                }`}
              >
                Select {t.name}
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  )
}
