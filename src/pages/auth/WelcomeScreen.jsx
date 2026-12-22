import { motion } from 'framer-motion'
import { ArrowRight, LogIn } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/common/Button'
import { AuthLayout } from '../../components/layout/AuthLayout'

/**
 * Onboarding welcome screen introducing Trigenics Academy.
 */
export function WelcomeScreen() {
  const navigate = useNavigate()

  return (
    <AuthLayout className="bg-gradient-soft sm:bg-white">
      <div className="flex h-full min-h-[calc(100svh-3rem)] sm:min-h-0 flex-col justify-between gap-6 py-2">
        {/* Top Brand Mark */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-brand text-white shadow-xs">
              <span className="text-sm font-extrabold">T</span>
            </div>
            <span className="text-sm font-extrabold tracking-wide text-navy">
              TRIGENICS<sup className="text-[9px]">®</sup>
            </span>
          </div>
          <span className="rounded-full bg-light-blue px-3 py-1 text-[11px] font-semibold text-primary">
            Pro Education
          </span>
        </div>

        {/* Sports Science Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-brand p-6 text-white shadow-card"
        >
          <svg
            viewBox="0 0 320 200"
            className="mx-auto h-44 w-full max-w-[280px]"
            fill="none"
            aria-label="Sports science neuromuscular illustration"
          >
            {/* Background grid arcs */}
            <circle
              cx="160"
              cy="100"
              r="78"
              stroke="white"
              strokeOpacity="0.14"
              strokeDasharray="4 4"
            />
            <circle
              cx="160"
              cy="100"
              r="54"
              stroke="#20B9B5"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />

            {/* Athletic torso & shoulder neuromuscular silhouette */}
            <path
              d="M160 38C171 38 179 46 179 56C179 66 171 74 160 74C149 74 141 66 141 56C141 46 149 38 160 38Z"
              fill="white"
              fillOpacity="0.92"
            />
            <path
              d="M110 96C116 82 133 78 160 78C187 78 204 82 210 96L224 134C226 140 220 146 214 144L194 137L189 172H131L126 137L106 144C100 146 94 140 96 134L110 96Z"
              fill="white"
              fillOpacity="0.2"
              stroke="white"
              strokeWidth="2"
            />

            {/* Spine & nerve pathways */}
            <path
              d="M160 78V166"
              stroke="#7CE7E4"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M160 94C145 94 132 100 121 112"
              stroke="#7CE7E4"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M160 94C175 94 188 100 199 112"
              stroke="#7CE7E4"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Neural activation nodes */}
            <circle cx="160" cy="94" r="5" fill="#20B9B5" stroke="white" strokeWidth="2" />
            <circle cx="121" cy="112" r="4.5" fill="#258BC9" stroke="white" strokeWidth="1.8" />
            <circle cx="199" cy="112" r="4.5" fill="#258BC9" stroke="white" strokeWidth="1.8" />
            <circle cx="160" cy="130" r="4" fill="#20B9B5" stroke="white" strokeWidth="1.5" />

            {/* Telemetry wave */}
            <path
              d="M36 162H88L98 144L110 174L122 152L130 162H144"
              stroke="white"
              strokeOpacity="0.6"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M176 162H208L218 146L228 172L238 154L246 162H284"
              stroke="#7CE7E4"
              strokeOpacity="0.85"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        {/* Copy */}
        <div className="space-y-2.5 text-center sm:text-left">
          <h1 className="text-2xl font-extrabold tracking-tight text-navy sm:text-[26px]">
            Welcome to Trigenics Academy.
          </h1>
          <p className="text-sm font-semibold text-primary">
            Learn. Certify. Transform Performance.
          </p>
          <p className="text-xs leading-relaxed text-secondary sm:text-sm">
            Access evidence-based neuromuscular courses, earn practitioner
            certifications, and connect with Centers of Excellence worldwide.
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-2.5 pt-1">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate('/register')}
          >
            Get Started
          </Button>
          <Button
            variant="secondary"
            size="lg"
            fullWidth
            leftIcon={<LogIn className="h-4 w-4" />}
            onClick={() => navigate('/login')}
          >
            Sign In
          </Button>
        </div>
      </div>
    </AuthLayout>
  )
}
