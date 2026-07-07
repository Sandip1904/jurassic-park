import { motion } from 'framer-motion'

export function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <div className="chip mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-jungle-300" />
              {eyebrow}
            </div>
          )}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-balance">
            <span className="bg-gradient-to-br from-jungle-50 via-jungle-200 to-jungle-400 bg-clip-text text-transparent">
              {title}
            </span>
          </h1>
          {subtitle && (
            <p className="mt-6 text-lg text-jungle-100/70 text-balance max-w-2xl">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  )
}

export function Section({ children, className = '' }) {
  return (
    <section className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 ${className}`}>
      {children}
    </section>
  )
}

export function StatGrid({ items }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
          className="stat-card"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-jungle-400">
            {s.label}
          </div>
          <div className="mt-2 font-display text-4xl font-bold text-jungle-50">
            {s.value}
          </div>
          <div className="mt-1 text-sm text-jungle-200/60">{s.sub}</div>
        </motion.div>
      ))}
    </div>
  )
}

export function Pill({ children }) {
  return <span className="chip">{children}</span>
}
