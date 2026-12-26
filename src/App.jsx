import { AnimatePresence } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Dock from './components/Dock'
import Hero from './components/Hero'
import ScrollToTop from './components/ScrollToTop'
import ComingSoon from './pages/ComingSoon'
import Education from './pages/Education'
import Whoami from './pages/Whoami'

function App() {
  const location = useLocation()

  return (
    <main>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/whoami" element={<Whoami />} />
        <Route path="/education" element={<Education />} />
        <Route path="/projects" element={<ComingSoon title="Projects" />} />
        <Route path="*" element={<ComingSoon title="Page not found" />} />
      </Routes>
    </main>
  )
}

export default App
