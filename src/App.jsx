import { AnimatePresence } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Cursor from './components/Cursor'
import Dock from './components/Dock'
import Hero from './components/Hero'
import PageTransition from './components/PageTransition'
import ComingSoon from './pages/ComingSoon'
import Education from './pages/Education'
import ProjectDetail from './pages/ProjectDetail'
import Projects from './pages/Projects'
import Whoami from './pages/Whoami'

function App() {
  const location = useLocation()

  return (
    <>
      <Cursor />
      <main className="overflow-x-clip">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <PageTransition key={location.pathname} origin={location.state?.origin}>
            <Routes location={location}>
              <Route path="/" element={<Hero />} />
              <Route path="/whoami" element={<Whoami />} />
              <Route path="/education" element={<Education />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="*" element={<ComingSoon title="Page not found" />} />
            </Routes>
          </PageTransition>
        </AnimatePresence>
      </main>
      {/* Outside the transition so it stays still and fixed on every page */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center px-1 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <Dock />
      </div>
    </>
  )
}

export default App
