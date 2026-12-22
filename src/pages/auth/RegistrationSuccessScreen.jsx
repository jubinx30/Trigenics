import { motion } from 'framer-motion'
import { ArrowRight, Check, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { useAuth } from '../../hooks/useAuth'

/**
 * Confirmation screen displayed after completing registration and profile setup.
 */
export function RegistrationSuccessScreen() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const profile = user?.profile

  return (
    <AuthLayout>
      <div className="flex min-h-[calc(100svh-3rem)] sm:min-h-0 flex-col items-center justify-center gap-6 py-6 text-center">
        {/* Animated Success Check */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 240, damping: 18 }}
          className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#E6F8F7]"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal text-white shadow-card">
            <Check className="h-9 w-9" strokeWidth={3} />
          </div>
          <span className="absolute -top-1 -right-2 h-3 w-3 rounded-full bg-primary" />
          <span className="absolute bottom-1 -left-2 h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
          <span className="absolute -bottom-2 right-4 h-2 w-2 rounded-full bg-navy" />
        </motion.div>

        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-navy">
            Registration Successful!
          </h1>
          <p className="mx-auto max-w-xs text-sm text-secondary">
            Welcome to Trigenics® Academy. Your practitioner profile has been
            created and saved.
          </p>
        </div>

        {/* Summary Card */}
        <Card variant="tinted" className="w-full space-y-3 text-left">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-teal" />
              <span className="text-xs font-bold text-navy">
                Practitioner Profile Ready
              </span>
            </div>
            <Badge variant="success" size="sm" dot>
              Active
            </Badge>
          </div>

          <div className="space-y-1 text-xs">
            <p className="text-sm font-bold text-main">
              {profile?.fullName || user?.fullName || 'Trigenics Practitioner'}
            </p>
            {profile?.professionalTitle && (
              <p className="text-secondary">{profile.professionalTitle}</p>
            )}
            {profile?.specialization && (
              <p className="font-medium text-primary">
                {profile.specialization}
              </p>
            )}
            {profile?.country && (
              <p className="text-secondary">
                {profile.country} · {profile.experience}
              </p>
            )}
          </div>

          {profile?.qualifications?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {profile.qualifications.map((qual) => (
                <Badge key={qual} variant="primary" size="sm">
                  {qual}
                </Badge>
              ))}
            </div>
          )}
        </Card>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          rightIcon={<ArrowRight className="h-4 w-4" />}
          onClick={() => navigate('/home', { replace: true })}
        >
          Continue to Academy
        </Button>
      </div>
    </AuthLayout>
  )
}
