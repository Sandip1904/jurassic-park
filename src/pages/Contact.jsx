import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PageHeader, Section } from '../components/ui/Primitives.jsx'

const offices = [
  { city: 'San José, CR', addr: 'Sector 1 Main Gate', phone: '+506 4000 1990' },
  { city: 'Tokyo, JP', addr: 'Shibuya Field Office', phone: '+81 3 1234 5678' },
  { city: 'Berlin, DE', addr: 'Lab Partner HQ', phone: '+49 30 1234 5678' }
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact"
        subtitle="Press, partnerships, or just curious — drop us a line. We respond within one business day."
      />
      <Section>
        <div className="grid lg:grid-cols-3 gap-6">
          <aside className="lg:col-span-1 space-y-3">
            {offices.map((o) => (
              <div key={o.city} className="stat-card">
                <div className="text-xs font-mono uppercase tracking-widest text-jungle-400">
                  {o.city}
                </div>
                <div className="mt-2 text-jungle-100">{o.addr}</div>
                <div className="text-sm text-jungle-200/60 font-mono mt-1">{o.phone}</div>
              </div>
            ))}
          </aside>

          <div className="lg:col-span-2 stat-card">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="text-5xl">✉️</div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-jungle-50">
                    Message received
                  </h3>
                  <p className="mt-2 text-jungle-100/70">
                    A ranger will respond shortly.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="btn-secondary mt-6"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSent(true)
                  }}
                  className="grid sm:grid-cols-2 gap-3"
                >
                  <input
                    required
                    placeholder="Name"
                    className="rounded-xl bg-jungle-900/60 border border-jungle-700 px-4 py-2.5 text-jungle-50 placeholder-jungle-300/40 focus:outline-none focus:border-jungle-400"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email"
                    className="rounded-xl bg-jungle-900/60 border border-jungle-700 px-4 py-2.5 text-jungle-50 placeholder-jungle-300/40 focus:outline-none focus:border-jungle-400"
                  />
                  <input
                    placeholder="Subject"
                    className="sm:col-span-2 rounded-xl bg-jungle-900/60 border border-jungle-700 px-4 py-2.5 text-jungle-50 placeholder-jungle-300/40 focus:outline-none focus:border-jungle-400"
                  />
                  <textarea
                    required
                    rows={5}
                    placeholder="Message"
                    className="sm:col-span-2 rounded-xl bg-jungle-900/60 border border-jungle-700 px-4 py-2.5 text-jungle-50 placeholder-jungle-300/40 focus:outline-none focus:border-jungle-400 resize-none"
                  />
                  <button type="submit" className="btn-primary sm:col-span-2 justify-center mt-2">
                    Send message
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Section>
    </>
  )
}
