import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SelectedWork from './components/SelectedWork'
import ProjectOverlay from './components/ProjectOverlay'
import About from './components/About'
import Services from './components/Services'
import Process from './components/Process'
import FinalCTA from './components/FinalCTA'
import CustomCursor from './components/CustomCursor'
import { useLenis } from './lib/useLenis'

function App() {
  const [activeProject, setActiveProject] = useState(null)
  useLenis()

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <SelectedWork onOpenProject={setActiveProject} />
        <About />
        <Services />
        <Process />
        <FinalCTA />
      </main>

      <AnimatePresence>
        {activeProject && (
          <ProjectOverlay
            key={activeProject.slug}
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}

export default App
