import { useState } from 'react'
import { CheckCircle2, Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../components/common/Button'
import { Input } from '../../components/common/Input'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { useAuth } from '../../hooks/useAuth'
import { DEMO_USER } from '../../utils/authStorage'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Practitioner sign-in screen with local mock authentication.
 */
export function LoginScreen() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [authError, setAuthError] = useState('')
  const [resetNotice, setResetNotice] = useState('')

  const validate = () => {
    const nextErrors = {}
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!password) {
      nextErrors.password = 'Please enter your password.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setAuthError('')
    setResetNotice('')
    if (!validate()) return

    const result = login({ email, password, rememberMe })
    if (!result.ok) {
      setAuthError(result.error)
      return
    }

    navigate('/home', { replace: true })
  }

  const handleForgotPassword = () => {
    setAuthError('')
    if (!EMAIL_REGEX.test(email.trim())) {
      setResetNotice(
        'Enter your email above first, then tap Forgot password to simulate a reset link.',
      )
      return
    }
    setResetNotice(
      `Demo mode: A password reset link would be sent to ${email.trim()}.`,
    )
  }

  const fillDemoAccount = () => {
    setEmail(DEMO_USER.email)
    setPassword(DEMO_USER.password)
    setErrors({})
    setAuthError('')
  }

  return (
    <AuthLayout
      showBack
      title="Welcome Back"
      subtitle="Sign in to Trigenics® Academy"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Demo helper banner */}
        <div className="flex items-center justify-between gap-2 rounded-2xl bg-light-blue/80 px-3.5 py-2.5 border border-[#D4E9FA]">
          <div className="min-w-0">
            <p className="flex items-center gap-1 text-[11px] font-bold text-navy">
              <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
              Demo Account
            </p>
            <p className="truncate text-[11px] text-secondary">
              {DEMO_USER.email} · {DEMO_USER.password}
            </p>
          </div>
          <button
            type="button"
            onClick={fillDemoAccount}
            className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-primary shadow-xs hover:text-navy cursor-pointer"
          >
            Use Demo
          </button>
        </div>

        {authError && (
          <div
            role="alert"
            className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#B91C1C]"
          >
            {authError}
          </div>
        )}

        {resetNotice && (
          <div className="flex items-start gap-2 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2.5 text-xs font-medium text-[#0F766E]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{resetNotice}</span>
          </div>
        )}

        <Input
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setErrors((prev) => ({ ...prev, email: '' }))
            setAuthError('')
          }}
          placeholder="demo@trigenics.org"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email}
          autoComplete="email"
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            setErrors((prev) => ({ ...prev, password: '' }))
            setAuthError('')
          }}
          placeholder="Enter your password"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.password}
          autoComplete="current-password"
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="text-secondary hover:text-main cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          }
        />

        <div className="flex items-center justify-between pt-0.5">
          <label className="flex items-center gap-2 text-xs text-secondary cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-[#CBD5E1] accent-primary cursor-pointer"
            />
            <span>Remember me</span>
          </label>

          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-xs font-semibold text-primary hover:text-navy cursor-pointer"
          >
            Forgot password?
          </button>
        </div>

        <Button type="submit" variant="primary" size="lg" fullWidth>
          Login
        </Button>

        <p className="pt-2 text-center text-xs text-secondary">
          New to Trigenics® Academy?{' '}
          <Link
            to="/register"
            className="font-semibold text-primary hover:text-navy"
          >
            Create an Account
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
