import { useMemo } from 'react'
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  ChevronRight,
  Edit3,
  Globe,
  LogOut,
  Mail,
  Settings,
  Stethoscope,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { ProgressBar } from '../../components/common/ProgressBar'
import { PageHeader } from '../../components/layout/PageHeader'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { useAuth } from '../../hooks/useAuth'
import { getEarnedCertifications } from '../../utils/certificationStorage'
import { getCoursesWithState } from '../../utils/courseStorage'

function getInitials(name) {
  if (!name) return 'TR'
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('') || 'TR'
  )
}

/**
 * Practitioner Profile screen displaying identity, My Learning, My Certifications, and Settings access.
 */
export function ProfilePage() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const profile = user?.profile || {}
  const fullName = profile.fullName || user?.fullName || 'Trigenics Practitioner'
  const email = user?.email || ''
  const professionalTitle =
    profile.professionalTitle || 'Certified Trigenics Practitioner'
  const specialization =
    profile.specialization || 'Sports Neurology & Rehabilitation'
  const country = profile.country || 'United States'
  const avatarUrl = profile.avatarUrl || ''
  const initials = getInitials(fullName)

  const courses = useMemo(() => getCoursesWithState(), [])
  const enrolledCourses = useMemo(
    () => courses.filter((c) => c.enrolled),
    [courses],
  )
  const completedCourses = useMemo(
    () => courses.filter((c) => c.status === 'Completed' || c.progress >= 100),
    [courses],
  )
  const certifications = useMemo(() => getEarnedCertifications(), [])

  const handleLogout = () => {
    logout()
    navigate('/welcome', { replace: true })
  }

  return (
    <div className="min-h-full">
      <PageHeader
        showBrand
        title="Profile"
        rightAction={
          <button
            type="button"
            aria-label="Open Settings"
            onClick={() => navigate('/profile/settings')}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-main transition-colors hover:bg-surface-muted cursor-pointer"
          >
            <Settings className="h-5 w-5" />
          </button>
        }
      />

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Profile Identity Card */}
        <Card className="space-y-4">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:text-left">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={fullName}
                className="h-20 w-20 shrink-0 rounded-full object-cover ring-4 ring-light-blue shadow-card"
              />
            ) : (
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-navy text-xl font-bold text-white ring-4 ring-light-blue shadow-card">
                {initials}
              </div>
            )}

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <h1 className="text-xl font-extrabold text-navy">{fullName}</h1>
                {certifications.length > 0 && (
                  <Badge
                    variant="warning"
                    size="sm"
                    className="bg-[#FEF3C7] text-[#92400E] border border-[#FCD34D]"
                  >
                    RTP®
                  </Badge>
                )}
              </div>

              <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-secondary sm:justify-start">
                <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
                <span className="truncate">{email}</span>
              </p>

              <p className="flex items-center justify-center gap-1.5 text-xs text-main sm:justify-start">
                <Briefcase className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{professionalTitle}</span>
              </p>

              <p className="flex items-center justify-center gap-1.5 text-xs text-secondary sm:justify-start">
                <Stethoscope className="h-3.5 w-3.5 text-teal shrink-0" />
                <span>{specialization}</span>
              </p>

              <p className="flex items-center justify-center gap-1.5 text-xs text-secondary sm:justify-start">
                <Globe className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{country}</span>
              </p>
            </div>
          </div>

          <Button
            variant="secondary"
            size="md"
            fullWidth
            leftIcon={<Edit3 className="h-4 w-4" />}
            onClick={() => navigate('/profile/edit')}
          >
            Edit Profile
          </Button>
        </Card>

        {/* My Learning */}
        <section className="space-y-3">
          <SectionHeader
            title="My Learning"
            subtitle={`${enrolledCourses.length} enrolled · ${completedCourses.length} completed`}
            actionLabel="Explore Courses"
            onAction={() => navigate('/learning')}
          />

          {enrolledCourses.length > 0 ? (
            <div className="space-y-2.5">
              {enrolledCourses.map((course) => (
                <Card
                  key={course.id}
                  hoverable
                  padding="sm"
                  onClick={() => navigate(`/learning/${course.id}/study`)}
                  className="space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
                        <BookOpen className="h-4.5 w-4.5" />
                      </div>
                      <h2 className="truncate text-sm font-bold text-main">
                        {course.title}
                      </h2>
                    </div>
                    <Badge
                      variant={course.progress >= 100 ? 'success' : 'teal'}
                      size="sm"
                      dot
                    >
                      {course.status}
                    </Badge>
                  </div>
                  <ProgressBar
                    value={course.progress}
                    label="Study Progress"
                    showValue
                    size="sm"
                  />
                </Card>
              ))}
            </div>
          ) : (
            <Card className="py-6 text-center space-y-3">
              <p className="text-xs text-secondary">
                You have not enrolled in any distance-learning courses yet.
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate('/learning')}
              >
                Browse Courses
              </Button>
            </Card>
          )}
        </section>

        {/* My Certifications */}
        <section className="space-y-3">
          <SectionHeader
            title="My Certifications"
            subtitle="RTP® designation & awarded courses"
            actionLabel="View All"
            onAction={() => navigate('/certifications')}
          />

          {certifications.length > 0 ? (
            <div className="space-y-2.5">
              {certifications.map((cert) => (
                <Card
                  key={cert.courseId}
                  hoverable
                  padding="sm"
                  onClick={() => navigate(`/certifications/${cert.courseId}`)}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-[#FCD34D]">
                      <Award className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="warning"
                          size="sm"
                          className="bg-[#FEF3C7] text-[#92400E]"
                        >
                          {cert.designation}
                        </Badge>
                        <span className="truncate text-sm font-bold text-main">
                          {cert.courseName}
                        </span>
                      </div>
                      <p className="text-xs text-secondary">
                        {cert.designationFull}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-secondary" />
                </Card>
              ))}
            </div>
          ) : (
            <Card className="py-6 text-center space-y-2">
              <p className="text-xs text-secondary">
                Pass a course examination to earn your RTP® certification.
              </p>
            </Card>
          )}
        </section>

        {/* Settings & Logout Actions */}
        <section className="space-y-2.5">
          <Card
            hoverable
            padding="sm"
            onClick={() => navigate('/profile/settings')}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-blue text-primary">
                <Settings className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-main">Settings</h2>
                <p className="text-xs text-secondary">
                  Personal info, password, notifications &amp; privacy
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-secondary" />
          </Card>

          <Button
            variant="outline"
            size="md"
            fullWidth
            leftIcon={<LogOut className="h-4 w-4 text-[#DC2626]" />}
            onClick={handleLogout}
            className="text-[#DC2626] border-[#FECACA] hover:bg-[#FEF2F2]"
          >
            Logout
          </Button>
        </section>
      </main>
    </div>
  )
}
