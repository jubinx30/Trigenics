import { useMemo, useState } from 'react'
import { ArrowRight, Award, Download, ShieldCheck } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { PageHeader } from '../../components/layout/PageHeader'
import { useAuth } from '../../hooks/useAuth'
import {
  downloadDemonstrationCertificate,
  getEarnedCertificationForCourse,
} from '../../utils/certificationStorage'

function formatAwardDate(isoString) {
  if (!isoString) return ''
  try {
    return new Date(isoString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return ''
  }
}

/**
 * Premium demonstration certificate layout with download and designation upgrade CTA.
 */
export function CertificateDetailsPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [downloaded, setDownloaded] = useState(false)

  const certification = useMemo(
    () => getEarnedCertificationForCourse(courseId),
    [courseId],
  )

  if (!certification) {
    return (
      <div className="min-h-full">
        <PageHeader title="Certificate Details" showBack />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <Card className="py-8 text-center space-y-4">
            <h1 className="text-lg font-bold text-main">
              Certificate Not Yet Unlocked
            </h1>
            <p className="text-sm text-secondary">
              Certificates are available only after passing the corresponding
              course examination.
            </p>
            <Button
              variant="primary"
              onClick={() => navigate(`/learning/${courseId}/exam`)}
            >
              Go to Examination
            </Button>
          </Card>
        </main>
      </div>
    )
  }

  const learnerName =
    user?.profile?.fullName || user?.fullName || 'Trigenics Practitioner'
  const awardDateFormatted = formatAwardDate(certification.awardDate)

  const handleDownload = () => {
    downloadDemonstrationCertificate({
      learnerName,
      courseName: certification.courseName,
      awardDateFormatted,
    })
    setDownloaded(true)
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title="Certificate Details"
        subtitle={certification.courseName}
        showBack
      />

      <main className="mx-auto max-w-3xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        {/* Premium Certificate Layout */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-navy bg-white p-6 shadow-card sm:p-10">
          {/* Subtle Gold & Navy Top Accent */}
          <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-navy via-primary to-[#D4AF37]" />
          <div className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-[#FEF3C7]/45 blur-2xl" />

          <div className="relative space-y-6 text-center">
            {/* Brand & Demo Tag */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-navy text-white">
                  <span className="text-sm font-extrabold">T</span>
                </div>
                <span className="text-sm font-extrabold tracking-[0.18em] text-navy uppercase">
                  TRIGENICS<sup className="text-[9px]">®</sup> ACADEMY
                </span>
              </div>

              <Badge
                variant="warning"
                size="sm"
                className="bg-[#FEF3C7] text-[#92400E] border border-[#FCD34D]"
              >
                Demonstration Certificate
              </Badge>
            </div>

            {/* Gold Achievement Seal */}
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy text-[#FCD34D] ring-4 ring-[#FEF3C7] shadow-xs">
              <Award className="h-8 w-8" />
            </div>

            {/* Designation & Recipient */}
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
                Certificate of Distance-Learning Completion
              </p>
              <h1 className="text-xl font-extrabold text-navy sm:text-2xl">
                {certification.designationFull} ({certification.designation})
              </h1>
              <p className="pt-2 text-xs text-secondary">Presented to</p>
              <p className="text-2xl font-extrabold text-primary sm:text-3xl">
                {learnerName}
              </p>
              <p className="text-xs text-secondary">
                for successfully completing the distance-learning examination for
              </p>
              <p className="text-base font-bold text-main sm:text-lg">
                {certification.courseName}
              </p>
            </div>

            {/* Certificate Metadata Footer */}
            <div className="grid gap-3 border-t border-[#E2E8F0] pt-5 text-left sm:grid-cols-2">
              <div className="rounded-xl bg-app-bg p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
                  Award Date
                </p>
                <p className="mt-0.5 text-sm font-bold text-navy">
                  {awardDateFormatted}
                </p>
              </div>
              <div className="rounded-xl bg-app-bg p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
                  Certificate ID
                </p>
                <p className="mt-0.5 text-xs font-semibold text-main">
                  [Placeholder — Issued Upon Official Verification]
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-secondary">
              <ShieldCheck className="h-3.5 w-3.5 text-teal" />
              <span>
                This preview is a demonstration certificate and does not
                represent an official issued credential.
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2.5">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            leftIcon={<Download className="h-4 w-4" />}
            onClick={handleDownload}
          >
            {downloaded
              ? 'Demonstration Certificate Downloaded'
              : 'Download Certificate'}
          </Button>
          <Button
            variant="secondary"
            size="lg"
            fullWidth
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate('/certifications/upgrade')}
          >
            Upgrade Your Designation
          </Button>
        </div>
      </main>
    </div>
  )
}
