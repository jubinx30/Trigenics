import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  ChevronRight,
  Megaphone,
  ShoppingBag,
  Users,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import heroAnatomyImg from '../../assets/hero-anatomy.jpg'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { SectionHeader } from '../../components/layout/SectionHeader'
import {
  currentLearningJourney,
  recentAnnouncements,
} from '../../data/dashboardData'
import { useAuth } from '../../hooks/useAuth'
import { cn } from '../../utils/cn'

function getFirstName(fullName) {
  if (!fullName) return 'Alex'
  const cleaned = fullName.replace(/^(Dr\.?|Prof\.?)\s+/i, '').trim()
  return cleaned.split(/\s+/)[0] || 'Alex'
}

function getInitials(fullName) {
  if (!fullName) return 'AM'
  return (
    fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') || 'AM'
  )
}

/**
 * Main Trigenics® Academy dashboard (Home tab).
 */
export function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const displayName = user?.profile?.fullName || user?.fullName || 'Alex Morgan'
  const firstName = getFirstName(displayName)
  const avatarUrl = user?.profile?.avatarUrl
  const initials = getInitials(displayName)

  const quickAccessItems = [
    {
      id: 'study-materials',
      label: 'Study Materials',
      subtitle: 'PDFs, videos & guides',
      icon: BookOpen,
      iconBg: 'bg-light-blue text-primary',
      to: '/learning/shoulder/materials',
    },
    {
      id: 'my-certifications',
      label: 'My Certifications',
      subtitle: 'RTP® & CEU status',
      icon: Award,
      iconBg: 'bg-[#E6F8F7] text-[#148F8C]',
      to: '/certifications',
    },
    {
      id: 'community',
      label: 'Community',
      subtitle: 'Centers & Locators',
      icon: Users,
      iconBg: 'bg-light-blue text-navy',
      to: '/community',
    },
    {
      id: 'store',
      label: 'Trigenics Store',
      subtitle: 'Tools & equipment',
      icon: ShoppingBag,
      iconBg: 'bg-[#E6F8F7] text-teal',
      to: '/store',
    },
  ]

  return (
    <div className="min-h-full">
      {/* Top Dashboard Header */}
      <header className="sticky top-0 z-30 border-b border-[#EDF2F7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex items-center justify-between gap-2.5 px-4 py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-white shadow-xs">
              <span className="text-sm font-extrabold">T</span>
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-extrabold tracking-wider text-primary uppercase">
                TRIGENICS<sup className="text-[8px]">®</sup>
              </p>
              <h1 className="truncate text-[15px] font-bold text-main">
                Good morning, {firstName}.
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => navigate('/community/announcements')}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl text-main transition-colors hover:bg-surface-muted cursor-pointer"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-teal ring-2 ring-white" />
            </button>

            <button
              type="button"
              aria-label="Open profile"
              onClick={() => navigate('/profile')}
              className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gradient-navy text-xs font-bold text-white ring-2 ring-light-blue transition-transform hover:scale-105 cursor-pointer"
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  className="h-full w-full object-cover"
                />
              ) : (
                initials
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full space-y-6 px-4 py-4">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card
            variant="gradient"
            padding="md"
            className="relative overflow-hidden rounded-3xl"
          >
            {/* Seamlessly blended anatomical wireframe backdrop */}
            <img
              src={heroAnatomyImg}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -right-8 h-full w-[68%] object-cover object-[center_14%] opacity-65 mix-blend-screen [mask-image:linear-gradient(to_left,black_40%,transparent_100%)]"
            />

            <div className="relative z-10 flex flex-col gap-3.5 max-w-[78%]">
              <div className="space-y-1.5">
                <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-xs">
                  Trigenics® Distance Learning
                </span>
                <h2 className="text-xl font-extrabold leading-tight tracking-tight">
                  Learn. Certify. Transform Performance.
                </h2>
                <p className="text-xs leading-relaxed text-white/90">
                  Advance your knowledge through professional Trigenics distance
                  learning.
                </p>
              </div>

              <div>
                <Button
                  variant="secondary"
                  size="sm"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => navigate('/learning')}
                >
                  Explore Courses
                </Button>
              </div>
            </div>
          </Card>
        </motion.section>

        {/* My Learning Journey */}
        <section className="space-y-3">
          <SectionHeader
            title="My Learning Journey"
            actionLabel="View All"
            onAction={() => navigate('/learning')}
          />
          <Card className="flex items-center gap-4">
            {/* Circular Progress Ring */}
            {(() => {
              const size = 84
              const stroke = 8
              const radius = (size - stroke) / 2
              const circumference = 2 * Math.PI * radius
              const offset =
                circumference -
                (currentLearningJourney.progress / 100) * circumference
              return (
                <div className="relative flex h-[84px] w-[84px] shrink-0 items-center justify-center">
                  <svg
                    width={size}
                    height={size}
                    viewBox={`0 0 ${size} ${size}`}
                    className="-rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke="#E2EEF9"
                      strokeWidth={stroke}
                    />
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke="#20B9B5"
                      strokeWidth={stroke}
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                    />
                  </svg>
                  <span className="absolute text-lg font-extrabold text-navy tabular-nums">
                    {currentLearningJourney.progress}%
                  </span>
                </div>
              )
            })()}

            {/* Right Info Column */}
            <div className="min-w-0 flex-1 space-y-3">
              <h3 className="text-sm font-bold leading-snug text-main line-clamp-2">
                {currentLearningJourney.title}
              </h3>

              <Button
                variant="primary"
                size="sm"
                className="rounded-full px-4"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                onClick={() =>
                  navigate(`/learning/${currentLearningJourney.id}/study`)
                }
              >
                Continue Learning
              </Button>
            </div>
          </Card>
        </section>

        {/* Quick Access */}
        <section className="space-y-3">
          <SectionHeader title="Quick Access" />
          <div className="grid grid-cols-2 gap-3">
            {quickAccessItems.map((item) => {
              const Icon = item.icon
              return (
                <Card
                  key={item.id}
                  hoverable
                  padding="sm"
                  onClick={() => navigate(item.to)}
                  className="flex flex-col justify-between gap-3"
                >
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-xl',
                      item.iconBg,
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-main sm:text-sm">
                      {item.label}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-secondary">
                      {item.subtitle}
                    </p>
                  </div>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Announcements */}
        <section className="space-y-3">
          <SectionHeader
            title="Announcements"
            subtitle="Recent Trigenics Academy updates"
            actionLabel="See All"
            onAction={() => navigate('/community/announcements')}
          />
          <div className="space-y-2.5">
            {recentAnnouncements.map((item) => (
              <Card
                key={item.id}
                hoverable
                padding="sm"
                onClick={() => navigate('/community')}
                className="flex items-center gap-3.5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
                  <Megaphone className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-sm font-bold text-main">
                      {item.title}
                    </h3>
                    {item.badge && (
                      <Badge variant="primary" size="sm">
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-secondary">
                    {item.category} · {item.date}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-secondary" />
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
