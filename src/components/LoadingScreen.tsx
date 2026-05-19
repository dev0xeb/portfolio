import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import './LoadingScreen.css'

const statusMessages = [
  'Initializing',
  'Loading assets',
  'Compiling',
  'Almost there',
  'Complete',
]

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState(statusMessages[0])

  const roundedProgress = useMemo(() => Math.min(100, Math.round(progress)), [progress])

  useEffect(() => {
    const duration = 3800
    const start = performance.now()
    const step = () => {
      const now = performance.now()
      const elapsed = now - start
      const next = Math.min(100, (elapsed / duration) * 100)
      setProgress(next)

      if (next >= 100) {
        setStatus(statusMessages[4])
        window.setTimeout(() => {
          onComplete()
        }, 400)
        return
      }

      if (next >= 75) {
        setStatus(statusMessages[3])
      } else if (next >= 50) {
        setStatus(statusMessages[2])
      } else if (next >= 25) {
        setStatus(statusMessages[1])
      } else {
        setStatus(statusMessages[0])
      }

      requestAnimationFrame(step)
    }

    const raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [onComplete])

  return (
    <AnimatePresence>
      <motion.div
        className="loading-shell"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, y: -24, transition: { duration: 0.6 } }}
      >
        <motion.div
          className="loading-terminal"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0, transition: { duration: 0.6 } }}
          transition={{ type: 'spring', stiffness: 100, damping: 18 }}
        >
          <div className="terminal-header">
            <div className="terminal-buttons">
              <span className="button red" />
              <span className="button yellow" />
              <span className="button green" />
            </div>
            <div className="terminal-title">Clinton.exe</div>
          </div>

          <div className="terminal-body">
            <div className="progress-bar-shell">
              <motion.div
                className="progress-bar-fill"
                initial={{ width: '0%' }}
                animate={{ width: `${roundedProgress}%` }}
                transition={{ ease: 'easeOut', duration: 0.35 }}
              />
            </div>
            <div className="terminal-status">
              <span>{roundedProgress}% — {status}</span>
              <span className="cursor">|</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
