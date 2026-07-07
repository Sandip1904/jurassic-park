import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import AmbientBackdrop from '../three/AmbientBackdrop.jsx'

export default function Layout({ children }) {
  return (
    <div className="relative min-h-screen flex flex-col">
      <AmbientBackdrop />
      <Navbar />
      <main className="relative z-10 flex-1 pt-20">{children}</main>
      <Footer />
    </div>
  )
}
