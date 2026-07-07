import { motion } from 'framer-motion'
import { PageHeader, Section, StatGrid } from '../components/ui/Primitives.jsx'
import { stats, team } from '../data/index.js'

const principles = [
  {
    title: 'Conservation first',
    desc: 'Every habitat is monitored 24/7. Animals are never extracted from the park.'
  },
  {
    title: 'Open research',
    desc: 'We publish quarterly findings to peer-reviewed journals.'
  },
  {
    title: 'Guest safety',
    desc: 'Triple-redundant containment, ranger escort, and live evacuation routes.'
  }
]

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="About the park"
        subtitle="Founded on a question: what if we could witness the past, and protect the future at the same time?"
      />
      <Section>
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <p className="text-lg text-jungle-100/80 leading-relaxed">
              Jurassic Adventure Park is a 2,400-hectare reserve and research facility in
              northern Costa Rica. Our team of 180+ scientists, engineers, and rangers works
              to maintain twelve climate-controlled sectors where de-extinct species live as
              close to their natural behaviors as possible.
            </p>
            <p className="mt-4 text-jungle-100/70 leading-relaxed">
              We are a privately funded organization, partnered with universities across four
              continents. We do not sell animals. We do not release them. The park is the
              sanctuary.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {principles.map((p) => (
              <div key={p.title} className="stat-card">
                <div className="font-display text-lg font-bold text-jungle-50">
                  {p.title}
                </div>
                <p className="mt-2 text-sm text-jungle-100/70">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <StatGrid items={stats} />
      </Section>

      <Section>
        <div className="mb-10">
          <div className="chip mb-3">The team</div>
          <h2 className="section-title">Who runs the park</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="stat-card text-center"
            >
              <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-jungle-500 to-jungle-800 grid place-items-center font-display text-xl text-jungle-50 font-bold">
                {m.initials}
              </div>
              <div className="mt-3 font-display text-lg font-bold text-jungle-50">
                {m.name}
              </div>
              <div className="text-sm text-jungle-300">{m.role}</div>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  )
}
