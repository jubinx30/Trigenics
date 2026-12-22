import { useRef, useState } from 'react'
import { Briefcase, Camera, CheckCircle2, Globe, Stethoscope, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { Input } from '../../components/common/Input'
import { PageHeader } from '../../components/layout/PageHeader'
import { useAuth } from '../../hooks/useAuth'

const SPECIALIZATIONS = [
  'Sports Neurology & Shoulder Rehab',
  'Spine & Neuromuscular Biomechanics',
  'Orthopedic & Athletic Rehabilitation',
  'Olympic & High-Performance Conditioning',
  'Chronic Pain & Myofascial Therapy',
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

/**
 * Edit practitioner profile details and photo.
 */
export function EditProfilePage() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const { user, updateProfile } = useAuth()

  const profile = user?.profile || {}
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl || '')
  const [fullName, setFullName] = useState(
    profile.fullName || user?.fullName || '',
  )
  const [professionalTitle, setProfessionalTitle] = useState(
    profile.professionalTitle || '',
  )
  const [specialization, setSpecialization] = useState(
    profile.specialization || SPECIALIZATIONS[0],
  )
  const [country, setCountry] = useState(profile.country || COUNTRIES[0])
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)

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

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!fullName.trim()) next.fullName = 'Full name is required.'
    if (!professionalTitle.trim()) {
      next.professionalTitle = 'Professional title is required.'
    }
    setErrors(next)
    if (Object.keys(next).length > 0) return

    updateProfile({
      avatarUrl,
      fullName,
      professionalTitle,
      specialization,
      country,
    })
    setSaved(true)
    setTimeout(() => navigate('/profile'), 600)
  }

  const initials =
    fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('') || 'TR'

  return (
    <div className="min-h-full">
      <PageHeader title="Edit Profile" showBack />

      <main className="mx-auto max-w-2xl px-4 py-5 sm:px-6 sm:py-7">
        <Card>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {saved && (
              <div className="flex items-center gap-2 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2.5 text-xs font-medium text-[#0F766E]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Profile updated successfully.</span>
              </div>
            )}

            <div className="flex flex-col items-center gap-2 py-2">
              <div className="relative">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={fullName}
                    className="h-20 w-20 rounded-full object-cover ring-4 ring-light-blue shadow-card"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-navy text-xl font-bold text-white ring-4 ring-light-blue shadow-card">
                    {initials}
                  </div>
                )}
                <button
                  type="button"
                  aria-label="Change profile photo"
                  onClick={() => fileInputRef.current?.click()}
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
            </div>

            <Input
              label="Full Name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value)
                setErrors((p) => ({ ...p, fullName: '' }))
              }}
              leftIcon={<User className="h-4 w-4" />}
              error={errors.fullName}
            />

            <Input
              label="Professional Title"
              value={professionalTitle}
              onChange={(e) => {
                setProfessionalTitle(e.target.value)
                setErrors((p) => ({ ...p, professionalTitle: '' }))
              }}
              leftIcon={<Briefcase className="h-4 w-4" />}
              error={errors.professionalTitle}
            />

            <div>
              <label
                htmlFor="edit-specialization"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-main"
              >
                <Stethoscope className="h-3.5 w-3.5 text-primary" />
                <span>Specialization</span>
              </label>
              <select
                id="edit-specialization"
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

            <div>
              <label
                htmlFor="edit-country"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-main"
              >
                <Globe className="h-3.5 w-3.5 text-primary" />
                <span>Country</span>
              </label>
              <select
                id="edit-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-main focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                size="md"
                fullWidth
                onClick={() => navigate('/profile')}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="md" fullWidth>
                Save Changes
              </Button>
            </div>
          </form>
        </Card>
      </main>
    </div>
  )
}
