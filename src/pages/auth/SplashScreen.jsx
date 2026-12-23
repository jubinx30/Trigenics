import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import trigenicsSplashLogo from '../../assets/trigenics-splash-logo.png'
import { useAuth } from '../../hooks/useAuth'

/**
 * Branded splash screen with animated Trigenics® emblem.
 */
export function SplashScreen() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(isAuthenticated ? '/home' : '/welcome', { replace: true })
    }, 1800)

    return () => clearTimeout(timer)
  }, [isAuthenticated, navigate])

  return (
    <div className="relative flex min-h-full flex-1 flex-col items-center justify-between overflow-hidden bg-gradient-brand px-6 py-12 text-white">
      {/* Subtle radial glow accents */}
      <div className="pointer-events-none absolute -top-28 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-28 h-80 w-80 rounded-full bg-teal/25 blur-3xl" />

      <div />

      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="relative flex flex-col items-center text-center"
      >
        <div className="relative mb-5 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.06, 1], opacity: [0.45, 0.15, 0.45] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -inset-2 rounded-3xl border-2 border-white/40"
          />
          <div className="relative flex items-center justify-center rounded-3xl bg-white/95 px-6 py-4 shadow-card backdrop-blur-md border border-white/80">
            <img
              src={trigenicsSplashLogo}
              alt="Trigenics Myoneural Medicine — Functional Muscle Neurology"
              className="h-20 w-auto max-w-[260px] object-contain"
            />
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mt-1 text-xs font-semibold tracking-[0.22em] text-white/85 uppercase"
        >
          Sports Science Academy
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col items-center gap-3"
      >
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                delay: dot * 0.2,
              }}
              className="h-2 w-2 rounded-full bg-white"
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            navigate(isAuthenticated ? '/home' : '/welcome', { replace: true })
          }
          className="text-xs font-medium text-white/75 underline-offset-4 hover:text-white hover:underline cursor-pointer"
        >
          Continue
        </button>
      </motion.div>
    </div>
  )
}
