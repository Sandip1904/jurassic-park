import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PageHeader, Section } from '../components/ui/Primitives.jsx'
import { tours } from '../data/index.js'

export default function Tickets() {
  const [selected, setSelected] = useState(tours[1].id)
  const [step, setStep] = useState(1)
  const [guests, setGuests] = useState(2)
  const [date, setDate] = useState('2026-09-12')
  const [confirmed, setConfirmed] = useState(false)

  const tour = tours.find((t) => t.id === selected)
  const total = tour.price * guests

  return (
    <>
      <PageHeader
        eyebrow="Secure your expedition"
        title="Book tickets"
        subtitle="Reserve any of our three packages. Pay a 15% deposit to hold your sector passes."
      />
      <Section className="py-8">
        <AnimatePresence mode="wait">
          {confirmed ? (
            <motion.div
              key="ok"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-strong rounded-3xl p-10 text-center max-w-2xl mx-auto"
            >
              <div className="text-6xl">🦖</div>
              <h2 className="mt-4 font-display text-3xl font-bold text-jungle-50">
                Reservation confirmed
              </h2>
              <p className="mt-3 text-jungle-100/70">
                We've sent a field manual to your inbox. See you on {date}.
              </p>
              <button
                onClick={() => {
                  setConfirmed(false)
                  setStep(1)
                }}
                className="btn-primary mt-8"
              >
                Book another
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid lg:grid-cols-3 gap-6"
            >
              <div className="lg:col-span-2 space-y-6">
                {/* Step 1: Tour */}
                <div className="stat-card">
                  <div className="text-xs font-mono uppercase tracking-widest text-jungle-400">
                    Step 1 of 3 — Tour
                  </div>
                  <div className="mt-4 grid sm:grid-cols-3 gap-3">
                    {tours.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => {
                          setSelected(t.id)
                          setStep(2)
                        }}
                        className={`text-left p-4 rounded-2xl border transition-all ${
                          selected === t.id
                            ? 'bg-jungle-500/15 border-jungle-400'
                            : 'border-jungle-700/40 hover:border-jungle-500/60'
                        }`}
                      >
                        <div className="text-xs font-mono uppercase tracking-widest text-jungle-400">
                          {t.badge || t.duration}
                        </div>
                        <div className="mt-1 font-display text-lg font-bold text-jungle-50">
                          {t.name}
                        </div>
                        <div className="mt-2 text-jungle-300 text-sm">
                          ${t.price}/guest
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Date + guests */}
                {step >= 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="stat-card"
                  >
                    <div className="text-xs font-mono uppercase tracking-widest text-jungle-400">
                      Step 2 of 3 — Details
                    </div>
                    <div className="mt-4 grid sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="text-xs font-mono uppercase tracking-widest text-jungle-300">
                          Date
                        </span>
                        <input
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="mt-1 w-full rounded-xl bg-jungle-900/60 border border-jungle-700 px-4 py-2.5 text-jungle-50 focus:outline-none focus:border-jungle-400"
                        />
                      </label>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-widest text-jungle-300">
                          Guests
                        </span>
                        <div className="mt-1 flex items-center gap-3">
                          <button
                            onClick={() => setGuests((g) => Math.max(1, g - 1))}
                            className="h-10 w-10 rounded-full border border-jungle-700 hover:border-jungle-400 text-jungle-100"
                          >
                            −
                          </button>
                          <div className="font-display text-2xl text-jungle-50 w-10 text-center">
                            {guests}
                          </div>
                          <button
                            onClick={() => setGuests((g) => Math.min(12, g + 1))}
                            className="h-10 w-10 rounded-full border border-jungle-700 hover:border-jungle-400 text-jungle-100"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => setStep(3)} className="btn-primary mt-6">
                      Continue
                    </button>
                  </motion.div>
                )}

                {/* Step 3: payment (mock) */}
                {step >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="stat-card"
                  >
                    <div className="text-xs font-mono uppercase tracking-widest text-jungle-400">
                      Step 3 of 3 — Payment
                    </div>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        setConfirmed(true)
                      }}
                      className="mt-4 space-y-3"
                    >
                      <input
                        required
                        placeholder="Full name"
                        className="w-full rounded-xl bg-jungle-900/60 border border-jungle-700 px-4 py-2.5 text-jungle-50 placeholder-jungle-300/40 focus:outline-none focus:border-jungle-400"
                      />
                      <input
                        required
                        type="email"
                        placeholder="Email"
                        className="w-full rounded-xl bg-jungle-900/60 border border-jungle-700 px-4 py-2.5 text-jungle-50 placeholder-jungle-300/40 focus:outline-none focus:border-jungle-400"
                      />
                      <input
                        required
                        placeholder="Card number"
                        className="w-full rounded-xl bg-jungle-900/60 border border-jungle-700 px-4 py-2.5 text-jungle-50 placeholder-jungle-300/40 focus:outline-none focus:border-jungle-400 font-mono"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          required
                          placeholder="MM / YY"
                          className="w-full rounded-xl bg-jungle-900/60 border border-jungle-700 px-4 py-2.5 text-jungle-50 placeholder-jungle-300/40 focus:outline-none focus:border-jungle-400 font-mono"
                        />
                        <input
                          required
                          placeholder="CVC"
                          className="w-full rounded-xl bg-jungle-900/60 border border-jungle-700 px-4 py-2.5 text-jungle-50 placeholder-jungle-300/40 focus:outline-none focus:border-jungle-400 font-mono"
                        />
                      </div>
                      <button type="submit" className="btn-lava w-full justify-center mt-2">
                        Pay ${(total * 0.15).toFixed(0)} deposit (15%)
                      </button>
                    </form>
                  </motion.div>
                )}
              </div>

              <aside className="stat-card h-fit sticky top-24">
                <div className="text-xs font-mono uppercase tracking-widest text-jungle-400">
                  Order summary
                </div>
                <div className="mt-4 font-display text-2xl font-bold text-jungle-50">
                  {tour.name}
                </div>
                <div className="text-sm text-jungle-200/60">{tour.duration}</div>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-jungle-100/80">
                    <span>${tour.price} × {guests} guests</span>
                    <span>${total}</span>
                  </div>
                  <div className="flex justify-between text-jungle-100/80">
                    <span>Park fee</span>
                    <span>Included</span>
                  </div>
                  <div className="flex justify-between text-jungle-100/80">
                    <span>Field guide</span>
                    <span>Included</span>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-jungle-700/50 flex items-baseline justify-between">
                  <span className="text-xs font-mono uppercase tracking-widest text-jungle-300">
                    Total
                  </span>
                  <span className="font-display text-3xl font-bold text-jungle-50">
                    ${total}
                  </span>
                </div>
                <div className="mt-2 text-xs text-jungle-200/50">
                  Pay 15% (${(total * 0.15).toFixed(0)}) to secure the booking.
                </div>
              </aside>
            </motion.div>
          )}
        </AnimatePresence>
      </Section>
    </>
  )
}
