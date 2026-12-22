import { useMemo } from 'react'
import { ArrowRight, Award, BookOpen, Calendar, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { PageHeader } from '../../components/layout/PageHeader'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { getEarnedCertifications } from '../../utils/certificationStorage'

function formatAwardDate(isoString) {
  if (!isoString) return ''
  try {
    return new Date(isoString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return ''
  }
}

/**
 * Displays all RTP® certifications earned after passing course examinations.
 */
export function MyCertificationsPage() {
  const navigate = useNavigate()
  const certifications = useMemo(() => getEarnedCertifications(), [])

  return (
    <div className="min-h-full">
      <PageHeader
        title="My Certifications"
        subtitle="RTP® Practitioner Credentials"
        showBack
      />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Earned Certifications List */}
        <section className="space-y-3">
          <SectionHeader
            title="Earned Certifications"
            subtitle="Unlocked upon passing distance-learning examinations"
          />

          {certifications.length > 0 ? (
            <div className="grid gap-3.5">
              {certifications.map((cert) => (
                <Card key={cert.courseId} className="relative overflow-hidden space-y-4">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-navy via-primary to-[#D4AF37]" />

                  <div className="flex items-start justify-between gap-3 pt-1">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-[#FCD34D] shadow-xs ring-2 ring-[#FEF3C7]">
                        <Award className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="warning"
                            size="sm"
                            className="bg-[#FEF3C7] text-[#92400E] border border-[#FCD34D]"
                          >
                            {cert.designation}
                          </Badge>
                          <Badge variant="success" size="sm" dot>
                            {cert.status}
                          </Badge>
                        </div>
                        <h2 className="mt-1.5 text-base font-bold text-main">
                          {cert.courseName}
                        </h2>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-secondary">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    <span>Awarded: {formatAwardDate(cert.awardDate)}</span>
                  </div>

                  <Button
                    variant="primary"
                    size="sm"
                    fullWidth
                    rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    onClick={() => navigate(`/certifications/${cert.courseId}`)}
                  >
                    View Certificate
                  </Button>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="py-10 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-light-blue text-primary">
                <Award className="h-7 w-7" />
              </div>
              <div className="space-y-1">
                <h2 className="text-base font-bold text-main">
                  No Certifications Yet
                </h2>
                <p className="mx-auto max-w-sm text-xs text-secondary sm:text-sm">
                  Study your distance-learning course materials and pass the
                  online examination to earn your RTP® certification.
                </p>
              </div>
              <Button
                variant="primary"
                size="md"
                leftIcon={<BookOpen className="h-4 w-4" />}
                onClick={() => navigate('/learning')}
              >
                Explore Courses
              </Button>
            </Card>
          )}
        </section>

        {/* Upgrade Designation Banner */}
        <Card variant="gradient" padding="lg" className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#FCD34D]">
            <Sparkles className="h-4 w-4" />
            <span>In-Person Clinical Advancement</span>
          </div>
          <h2 className="text-lg font-extrabold sm:text-xl">
            Upgrade Your Designation
          </h2>
          <p className="text-xs leading-relaxed text-white/85 sm:text-sm">
            Successful distance-learning candidates can upgrade their
            designation by attending an in-person Trigenics® course at a steep
            candidate discount.
          </p>
          <div>
            <Button
              variant="secondary"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              onClick={() => navigate('/certifications/upgrade')}
            >
              Explore Upgrade Options
            </Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
