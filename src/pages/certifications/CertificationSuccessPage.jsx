import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Award, Sparkles } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { PageHeader } from '../../components/layout/PageHeader'
import { getEarnedCertificationForCourse } from '../../utils/certificationStorage'

/**
 * Celebration screen displayed after earning an RTP® certification via passed exam.
 */
export function CertificationSuccessPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()

  const certification = useMemo(
    () => getEarnedCertificationForCourse(courseId),
    [courseId],
  )

  if (!certification) {
    return (
      <div className="min-h-full">
        <PageHeader title="Certification" showBack />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <Card className="py-8 text-center space-y-4">
            <h1 className="text-lg font-bold text-main">
              Examination Required
            </h1>
            <p className="text-sm text-secondary">
              Complete and pass the course examination to unlock your RTP®
              certification.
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

  return (
    <div className="min-h-full">
      <PageHeader title="Certification Awarded" showBack />

      <main className="mx-auto max-w-xl px-4 py-8 sm:px-6">
        <Card padding="lg" className="relative overflow-hidden text-center space-y-6">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-navy via-primary to-[#D4AF37]" />

          {/* Celebration Animation */}
          <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.16, 1], opacity: [0.45, 0.15, 0.45] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-full border-2 border-[#D4AF37]/50"
            />
            <motion.div
              initial={{ scale: 0.5, rotate: -12, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
              className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-navy text-white shadow-card ring-4 ring-[#FEF3C7]"
            >
              <Award className="h-10 w-10 text-[#FCD34D]" />
            </motion.div>

            <motion.span
              animate={{ y: [-2, 3, -2] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute top-1 right-2 h-3 w-3 rounded-full bg-[#D4AF37]"
            />
            <motion.span
              animate={{ y: [2, -3, 2] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="absolute bottom-2 left-1 h-2.5 w-2.5 rounded-full bg-primary"
            />
            <Sparkles className="absolute top-2 left-2 h-4 w-4 text-[#D4AF37]" />
          </div>

          <div className="space-y-2">
            <Badge
              variant="warning"
              size="md"
              className="bg-[#FEF3C7] text-[#92400E] border border-[#FCD34D]"
            >
              RTP® Designation
            </Badge>
            <h1 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Congratulations!
            </h1>
            <p className="text-sm font-bold text-primary">
              {certification.courseName}
            </p>
            <p className="mx-auto max-w-sm text-xs leading-relaxed text-secondary sm:text-sm">
              You have been awarded the{' '}
              <span className="font-semibold text-main">
                Registered Trigenics Practitioner® (RTP®)
              </span>{' '}
              designation for successfully completing this distance-learning
              examination.
            </p>
          </div>

          <div className="space-y-2.5 pt-2">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate(`/certifications/${courseId}`)}
            >
              View Certificate
            </Button>
            <Button
              variant="secondary"
              size="md"
              fullWidth
              onClick={() => navigate('/certifications')}
            >
              Go to My Certifications
            </Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
