import { useState } from 'react'
import { Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../components/common/Button'
import { Input } from '../../components/common/Input'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { useAuth } from '../../hooks/useAuth'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Practitioner registration screen with validation and password visibility toggles.
 */
export function RegisterScreen() {
  const navigate = useNavigate()
  const { startRegistration } = useAuth()

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false,
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
    setSubmitError('')
  }

  const validate = () => {
    const nextErrors = {}

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.'
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    const digitsOnly = form.phone.replace(/\D/g, '')
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.'
    }
    if (form.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.'
    }
    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }
    if (!form.termsAccepted) {
      nextErrors.termsAccepted = 'You must accept the terms and conditions.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const result = startRegistration(form)
    if (!result.ok) {
      setSubmitError(result.error)
      return
    }

    navigate('/onboarding/profile-setup')
  }

  return (
    <AuthLayout
      showBack
      title="Create Account"
      subtitle="Step 1 of 2 — Practitioner registration"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {submitError && (
          <div
            role="alert"
            className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#B91C1C]"
          >
            {submitError}
          </div>
        )}

        <Input
          label="Full Name"
          type="text"
          value={form.fullName}
          onChange={(e) => updateField('fullName', e.target.value)}
          placeholder="Dr. Alex Morgan"
          leftIcon={<User className="h-4 w-4" />}
          error={errors.fullName}
          autoComplete="name"
        />

        <Input
          label="Email Address"
          type="email"
          value={form.email}
          onChange={(e) => updateField('email', e.target.value)}
          placeholder="alex.morgan@clinic.org"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email}
          autoComplete="email"
        />

        <Input
          label="Phone Number"
          type="tel"
          value={form.phone}
          onChange={(e) => updateField('phone', e.target.value)}
          placeholder="+1 (555) 234-5678"
          leftIcon={<Phone className="h-4 w-4" />}
          error={errors.phone}
          autoComplete="tel"
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          value={form.password}
          onChange={(e) => updateField('password', e.target.value)}
          placeholder="Minimum 8 characters"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.password}
          autoComplete="new-password"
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

        <Input
          label="Confirm Password"
          type={showConfirmPassword ? 'text' : 'password'}
          value={form.confirmPassword}
          onChange={(e) => updateField('confirmPassword', e.target.value)}
          placeholder="Re-enter your password"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.confirmPassword}
          autoComplete="new-password"
          rightIcon={
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
              }
              className="text-secondary hover:text-main cursor-pointer"
            >
              {showConfirmPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          }
        />

        <div className="space-y-1 pt-1">
          <label className="flex items-start gap-2.5 text-xs text-secondary cursor-pointer">
            <input
              type="checkbox"
              checked={form.termsAccepted}
              onChange={(e) => updateField('termsAccepted', e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] accent-primary cursor-pointer"
            />
            <span className="leading-relaxed">
              I agree to the{' '}
              <span className="font-semibold text-primary">
                Terms &amp; Conditions
              </span>{' '}
              and{' '}
              <span className="font-semibold text-primary">Privacy Policy</span>{' '}
              of Trigenics® Academy.
            </span>
          </label>
          {errors.termsAccepted && (
            <p className="text-xs font-medium text-[#DC2626]">
              {errors.termsAccepted}
            </p>
          )}
        </div>

        <Button type="submit" variant="primary" size="lg" fullWidth>
          Continue to Profile Setup
        </Button>

        <p className="pt-1 text-center text-xs text-secondary">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-primary hover:text-navy"
          >
            Sign In
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
