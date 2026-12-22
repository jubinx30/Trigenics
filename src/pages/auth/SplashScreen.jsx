import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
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
        <div className="relative mb-6 flex h-24 w-24 items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.15, 0.45] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full border-2 border-white/40"
          />
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15 shadow-card backdrop-blur-md border border-white/25">
            <svg
              viewBox="0 0 48 48"
              className="h-11 w-11 text-white"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r="19"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeOpacity="0.45"
              />
              <path
                d="M14 17H34M24 17V34"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <circle cx="24" cy="17" r="3" fill="#20B9B5" />
            </svg>
          </div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-3xl font-extrabold tracking-wider"
        >
          TRIGENICS<sup className="text-sm font-bold">®</sup>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-2 text-xs font-semibold tracking-[0.22em] text-white/80 uppercase"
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
