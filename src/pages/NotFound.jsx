import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PageHeader, Section } from '../components/ui/Primitives.jsx'

export default function NotFound() {
  return (
    <>
      <PageHeader
        eyebrow="404 — specimen not catalogued"
        title="Lost in the Cretaceous"
        subtitle="The page you're looking for wandered off into Sector 9. Let's get you back to the entrance."
      />
      <Section>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-strong rounded-3xl p-10 text-center max-w-2xl mx-auto"
        >
          <div className="text-7xl">🦖</div>
          <p className="mt-4 text-jungle-100/70">
            A raptor probably took it. Check the trails or return to base camp.
          </p>
          <div className="mt-6 flex justify-center gap-3 flex-wrap">
            <Link to="/" className="btn-primary">Back to home</Link>
            <Link to="/dinosaurs" className="btn-secondary">View dinosaurs</Link>
          </div>
        </motion.div>
      </Section>
    </>
  )
}
