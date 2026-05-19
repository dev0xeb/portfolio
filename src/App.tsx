import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { TechStack } from './components/TechStack'
import { About } from './components/About'
import { Notes } from './components/Notes'
import { NoteDetail } from './components/NoteDetail'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { LoadingScreen } from './components/LoadingScreen'
import { ScrollToTop } from './components/ScrollToTop'
import { Route, Routes, Navigate } from 'react-router-dom'
import './App.css'

function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <TechStack />
      <About />
      <Notes />
    </>
  )
}

function App() {
  const [isLoaded, setIsLoaded] = useState(() => {
    if (typeof window === 'undefined') {
      return false
    }
    return sessionStorage.getItem('siteLoaded') === 'true'
  })

  const handleLoadComplete = () => {
    sessionStorage.setItem('siteLoaded', 'true')
    setIsLoaded(true)
  }

  return (
    <ThemeProvider>
      <AnimatePresence>
        {!isLoaded && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{ pointerEvents: isLoaded ? 'auto' : 'none' }}
      >
        <ScrollToTop />
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/notes/:slug" element={<NoteDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </motion.div>
    </ThemeProvider>
  )
}

export default App
