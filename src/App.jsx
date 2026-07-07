import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { lazy, Suspense } from 'react'
import Layout from './components/layout/Layout.jsx'
import LoadingScreen from './components/feedback/LoadingScreen.jsx'
import ScrollToTop from './components/feedback/ScrollToTop.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const Attractions = lazy(() => import('./pages/Attractions.jsx'))
const Dinosaurs = lazy(() => import('./pages/Dinosaurs.jsx'))
const Tours = lazy(() => import('./pages/Tours.jsx'))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const Tickets = lazy(() => import('./pages/Tickets.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

const pageTransition = {
  initial: { opacity: 0, y: 12, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -12, filter: 'blur(8px)' },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
}

function PageWrap({ children }) {
  return <motion.div {...pageTransition}>{children}</motion.div>
}

export default function App() {
  const location = useLocation()
  return (
    <Layout>
      <ScrollToTop />
      <Suspense fallback={<LoadingScreen label="Preparing habitat…" />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrap><Home /></PageWrap>} />
            <Route path="/attractions" element={<PageWrap><Attractions /></PageWrap>} />
            <Route path="/dinosaurs" element={<PageWrap><Dinosaurs /></PageWrap>} />
            <Route path="/tours" element={<PageWrap><Tours /></PageWrap>} />
            <Route path="/gallery" element={<PageWrap><Gallery /></PageWrap>} />
            <Route path="/tickets" element={<PageWrap><Tickets /></PageWrap>} />
            <Route path="/about" element={<PageWrap><About /></PageWrap>} />
            <Route path="/contact" element={<PageWrap><Contact /></PageWrap>} />
            <Route path="*" element={<PageWrap><NotFound /></PageWrap>} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </Layout>
  )
}
