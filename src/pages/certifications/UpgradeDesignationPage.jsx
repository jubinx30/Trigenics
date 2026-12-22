import { useRef, useState } from 'react'
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Mail,
  Send,
  Sparkles,
  User,
} from 'lucide-react'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { Input } from '../../components/common/Input'
import { PageHeader } from '../../components/layout/PageHeader'
import { UPCOMING_IN_PERSON_COURSES } from '../../data/storeProducts'
import { useAuth } from '../../hooks/useAuth'
import { saveUpgradeEnquiry } from '../../utils/certificationStorage'

const UPGRADE_BENEFITS = [
  'Hands-on neuromuscular assessment and manual technique refinement with Trigenics® instructors.',
  'Live clinical case application building directly on your distance-learning foundation.',
  'Pathway to upgrade your practitioner designation beyond distance-learning completion.',
]

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * In-person designation upgrade information and functional candidate enquiry form.
 */
export function UpgradeDesignationPage() {
  const { user } = useAuth()
  const enquirySectionRef = useRef(null)

  const [showLearnMore, setShowLearnMore] = useState(false)
  const [fullName, setFullName] = useState(
    user?.profile?.fullName || user?.fullName || '',
  )
  const [email, setEmail] = useState(user?.email || '')
  const [preferredCourse, setPreferredCourse] = useState(
    UPCOMING_IN_PERSON_COURSES[0]?.name || 'Mid Body & Spine Course – Loews Hotel Kansas City',
  )
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null)

  const scrollToEnquiry = () => {
    enquirySectionRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const validate = () => {
    const next = {}
    if (!fullName.trim()) {
      next.fullName = 'Please enter your full name.'
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please include a brief note (at least 10 characters).'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const saved = saveUpgradeEnquiry({
      fullName: fullName.trim(),
      email: email.trim(),
      preferredCourse,
      message: message.trim(),
    })
    setSubmittedEnquiry(saved)
    setMessage('')
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title="Upgrade Your Designation"
        subtitle="In-person clinical advancement"
        showBack
      />

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Hero Banner */}
        <Card variant="gradient" padding="lg" className="space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5 text-[#FCD34D]" />
            <span>For Successful Distance-Learning Candidates</span>
          </div>

          <h1 className="text-xl font-extrabold sm:text-2xl">
            Upgrade Your Designation with In-Person Training
          </h1>
          <p className="text-xs leading-relaxed text-white/90 sm:text-sm">
            Successful distance-learning candidates can upgrade their
            designation by attending an in-person Trigenics® course at a steep
            discount.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <Button
              variant="secondary"
              size="md"
              rightIcon={
                showLearnMore ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )
              }
              onClick={() => setShowLearnMore((prev) => !prev)}
            >
              Learn More
            </Button>
            <Button
              variant="primary"
              size="md"
              className="bg-white/20 hover:bg-white/30 text-white border border-white/25"
              onClick={scrollToEnquiry}
            >
              Enquiry
            </Button>
          </div>
        </Card>

        {/* Expandable Learn More Section */}
        {showLearnMore && (
          <Card variant="tinted" className="space-y-2.5">
            <div className="flex items-center gap-2 text-navy">
              <Info className="h-4.5 w-4.5 text-primary" />
              <h2 className="text-sm font-bold">
                How the In-Person Upgrade Works
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-navy/85 sm:text-sm">
              After completing your distance-learning examination, you have
              already mastered the foundational theory at your own pace.
              Attending an in-person workshop focuses directly on hands-on
              clinical execution, live feedback, and practical designation
              advancement.
            </p>
          </Card>
        )}

        {/* Upgrade Benefits */}
        <Card className="space-y-3">
          <div className="flex items-center gap-2 text-navy">
            <Award className="h-5 w-5 text-[#D4AF37]" />
            <h2 className="text-base font-bold">Upgrade Benefits</h2>
          </div>
          <ul className="space-y-2.5">
            {UPGRADE_BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <span className="text-xs leading-relaxed text-secondary sm:text-sm">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Discount Placeholder & Available In-Person Courses */}
        <div className="grid gap-3.5">
          <Card className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-navy">
                Candidate Discount Information
              </h2>
              <Badge
                variant="warning"
                size="sm"
                className="bg-[#FEF3C7] text-[#92400E]"
              >
                Eligible Candidates
              </Badge>
            </div>
            <p className="text-xs leading-relaxed text-secondary sm:text-sm">
              Successful distance-learning candidates qualify for a steep
              discount toward in-person attendance. Specific discount details
              and regional workshop schedules are provided upon enquiry.
            </p>
          </Card>

          <Card className="space-y-3">
            <h2 className="text-sm font-bold text-navy">
              Upcoming In-Person Seminars
            </h2>
            <div className="space-y-2">
              {UPCOMING_IN_PERSON_COURSES.map((course) => (
                <div
                  key={course.id}
                  className="rounded-xl bg-app-bg p-2.5 text-xs space-y-0.5"
                >
                  <p className="font-bold text-main">{course.name}</p>
                  <p className="text-[11px] text-secondary">
                    {course.date} · {course.location}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Functional Enquiry Form */}
        <div ref={enquirySectionRef}>
          <Card className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-navy">
                Submit an Upgrade Enquiry
              </h2>
              <p className="text-xs text-secondary">
                Request in-person course dates and your candidate discount
                details.
              </p>
            </div>

            {submittedEnquiry && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-3 text-xs font-medium text-[#0F766E]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Thank you, {submittedEnquiry.fullName}! Your enquiry for{' '}
                  <strong>{submittedEnquiry.preferredCourse}</strong> has been
                  recorded. Our Academy team will follow up at{' '}
                  <strong>{submittedEnquiry.email}</strong>.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-3.5">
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
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setErrors((prev) => ({ ...prev, email: '' }))
                  }}
                  placeholder="alex@clinic.org"
                  leftIcon={<Mail className="h-4 w-4" />}
                  error={errors.email}
                />
              </div>

              <div>
                <label
                  htmlFor="upgrade-course"
                  className="mb-1.5 block text-xs font-semibold text-main"
                >
                  Preferred In-Person Course
                </label>
                <select
                  id="upgrade-course"
                  value={preferredCourse}
                  onChange={(e) => setPreferredCourse(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-main focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  {UPCOMING_IN_PERSON_COURSES.map((course) => (
                    <option key={course.id} value={course.name}>
                      {course.name} ({course.date})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="upgrade-message"
                  className="mb-1.5 block text-xs font-semibold text-main"
                >
                  Enquiry Message
                </label>
                <textarea
                  id="upgrade-message"
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value)
                    setErrors((prev) => ({ ...prev, message: '' }))
                  }}
                  placeholder="Share your preferred region, timeline, or questions about the candidate discount..."
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-sm text-main placeholder:text-[#94A3B8] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-[#DC2626]">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                rightIcon={<Send className="h-4 w-4" />}
              >
                Send Enquiry
              </Button>
            </form>
          </Card>
        </div>
      </main>
    </div>
  )
}
