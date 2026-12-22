import { useRef, useState } from 'react'
import { Award, Briefcase, Camera, Globe, Stethoscope, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/common/Button'
import { Input } from '../../components/common/Input'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { useAuth } from '../../hooks/useAuth'
import { cn } from '../../utils/cn'

const SPECIALIZATIONS = [
  'Sports Neurology & Shoulder Rehab',
  'Spine & Neuromuscular Biomechanics',
  'Orthopedic & Athletic Rehabilitation',
  'Olympic & High-Performance Conditioning',
  'Chronic Pain & Myofascial Therapy',
]

const EXPERIENCE_LEVELS = [
  'Less than 2 years',
  '2–5 years',
  '5–10 years',
  '10+ years',
]

const COUNTRIES = [
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'Germany',
  'Estonia',
  'India',
  'Other',
]

const QUALIFICATION_OPTIONS = ['DC', 'DPT', 'PT', 'MD', 'DO', 'CAT(C)', 'CSCS', 'RMT']

/**
 * Step 2 of onboarding: practitioner profile & credentials setup.
 */
export function TrainerProfileSetupScreen() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const { registrationDraft, user, completeProfileSetup } = useAuth()

  const initialName = registrationDraft?.fullName || user?.fullName || ''

  const [avatarUrl, setAvatarUrl] = useState('')
  const [fullName, setFullName] = useState(initialName)
  const [professionalTitle, setProfessionalTitle] = useState('')
  const [specialization, setSpecialization] = useState(SPECIALIZATIONS[0])
  const [experience, setExperience] = useState(EXPERIENCE_LEVELS[1])
  const [country, setCountry] = useState(COUNTRIES[0])
  const [qualifications, setQualifications] = useState(['PT'])
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarUrl(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const toggleQualification = (qual) => {
    setQualifications((prev) =>
      prev.includes(qual) ? prev.filter((q) => q !== qual) : [...prev, qual],
    )
    setErrors((prev) => ({ ...prev, qualifications: '' }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.'
    }
    if (!professionalTitle.trim()) {
      nextErrors.professionalTitle = 'Please enter your professional title.'
    }
    if (qualifications.length === 0) {
      nextErrors.qualifications = 'Select at least one existing qualification.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const result = completeProfileSetup({
      avatarUrl,
      fullName,
      professionalTitle,
      specialization,
      experience,
      country,
      qualifications,
    })

    if (!result.ok) {
      setSubmitError(result.error)
      return
    }

    navigate('/onboarding/success', { replace: true })
  }

  const initials =
    fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') || 'TR'

  return (
    <AuthLayout
      showBack
      title="Trainer Profile Setup"
      subtitle="Step 2 of 2 — Professional credentials"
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

        {/* Profile Image Picker */}
        <div className="flex flex-col items-center gap-2 py-1">
          <div className="relative">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="Practitioner profile"
                className="h-20 w-20 rounded-full object-cover ring-4 ring-light-blue shadow-card"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-navy text-xl font-bold text-white ring-4 ring-light-blue shadow-card">
                {initials}
              </div>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Upload profile photo"
              className="absolute -right-1 -bottom-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow-card ring-2 ring-white hover:bg-primary-hover cursor-pointer"
            >
              <Camera className="h-4 w-4" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>
          <span className="text-[11px] font-medium text-secondary">
            Tap camera icon to upload profile photo (optional)
          </span>
        </div>

        <Input
          label="Full Name"
          type="text"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value)
            setErrors((prev) => ({ ...prev, fullName: '' }))
          }}
          placeholder="Dr. Alex Morgan"
          leftIcon={<User className="h-4 w-4" />}
          error={errors.fullName}
        />

        <Input
          label="Professional Title"
          type="text"
          value={professionalTitle}
          onChange={(e) => {
            setProfessionalTitle(e.target.value)
            setErrors((prev) => ({ ...prev, professionalTitle: '' }))
          }}
          placeholder="e.g., Sports Physiotherapist, Chiropractor"
          leftIcon={<Briefcase className="h-4 w-4" />}
          error={errors.professionalTitle}
        />

        {/* Specialization */}
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-main">
            <Stethoscope className="h-3.5 w-3.5 text-primary" />
            <span>Specialization</span>
          </label>
          <select
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-main focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            {SPECIALIZATIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Experience */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-main">
              Experience
            </label>
            <select
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm text-main focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              {EXPERIENCE_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          {/* Country */}
          <div>
            <label className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-main">
              <Globe className="h-3.5 w-3.5 text-primary" />
              <span>Country</span>
            </label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm text-main focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Existing Qualifications */}
        <div className="space-y-2">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-main">
            <Award className="h-3.5 w-3.5 text-teal" />
            <span>Existing Qualifications</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {QUALIFICATION_OPTIONS.map((qual) => {
              const selected = qualifications.includes(qual)
              return (
                <button
                  key={qual}
                  type="button"
                  onClick={() => toggleQualification(qual)}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    selected
                      ? 'bg-primary text-white shadow-xs'
                      : 'bg-surface-muted text-secondary hover:text-main',
                  )}
                >
                  {qual}
                </button>
              )
            })}
          </div>
          {errors.qualifications && (
            <p className="text-xs font-medium text-[#DC2626]">
              {errors.qualifications}
            </p>
          )}
        </div>

        <Button type="submit" variant="primary" size="lg" fullWidth>
          Complete Registration
        </Button>
      </form>
    </AuthLayout>
  )
}
