import { Route, Routes } from 'react-router-dom'
import Hero from './components/Hero'
import ComingSoon from './pages/ComingSoon'
import Whoami from './pages/Whoami'

function App() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/whoami" element={<Whoami />} />
        <Route path="/education" element={<ComingSoon title="Education" />} />
        <Route path="/projects" element={<ComingSoon title="Projects" />} />
        <Route path="*" element={<ComingSoon title="Page not found" />} />
      </Routes>
    </main>
  )
}

export default App
