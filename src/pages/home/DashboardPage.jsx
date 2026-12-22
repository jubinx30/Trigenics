import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  ChevronRight,
  Megaphone,
  Search,
  ShoppingBag,
  Users,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import heroAnatomyImg from '../../assets/hero-anatomy.jpg'
import trigenicsLogo from '../../assets/trigenics-logo.png'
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
  const [homeSearch, setHomeSearch] = useState('')
  const [activeHeroIndex, setActiveHeroIndex] = useState(0)
  const [isHeroPaused, setIsHeroPaused] = useState(false)
  const heroCarouselRef = useRef(null)

  const heroCards = [
    {
      id: 'hero-learning',
      badge: 'Trigenics® Distance Learning',
      title: 'Learn. Certify. Transform Performance.',
      description:
        'Advance your knowledge through professional Trigenics distance learning.',
      cta: 'Explore Courses',
      to: '/learning',
      bgClass: 'bg-[#102D52]/45',
      showAnatomy: true,
    },
    {
      id: 'hero-upgrade',
      badge: 'RTP® Designation',
      title: 'Upgrade to In-Person Clinical Mastery.',
      description:
        'Join upcoming October & November 2026 seminars in Kansas City at a candidate discount.',
      cta: 'View Upgrade',
      to: '/certifications/upgrade',
      bgClass: 'bg-[#0F4C45]/55',
      showAnatomy: true,
    },
    {
      id: 'hero-store',
      badge: 'Trigenics® Store',
      title: 'Clinical Tools, Manuals & Seminars.',
      description:
        'Shop MultiProbe attachments, patient relief aids, RTP® manuals, and registrations.',
      cta: 'Visit Store',
      to: '/store',
      bgClass: 'bg-[#1E3A8A]/55',
      showAnatomy: false,
    },
  ]

  const handleHeroScroll = () => {
    const el = heroCarouselRef.current
    if (!el) return
    const cardWidth = el.firstElementChild?.clientWidth || 300
    const idx = Math.round(el.scrollLeft / (cardWidth + 12))
    setActiveHeroIndex(Math.min(heroCards.length - 1, Math.max(0, idx)))
  }

  const scrollToHero = (idx) => {
    const el = heroCarouselRef.current
    if (!el) return
    const cardWidth = el.firstElementChild?.clientWidth || 300
    el.scrollTo({ left: idx * (cardWidth + 12), behavior: 'smooth' })
    setActiveHeroIndex(idx)
  }

  useEffect(() => {
    if (isHeroPaused) return undefined
    const timer = setInterval(() => {
      setActiveHeroIndex((prev) => {
        const next = (prev + 1) % heroCards.length
        const el = heroCarouselRef.current
        if (el) {
          const cardWidth = el.firstElementChild?.clientWidth || 300
          el.scrollTo({ left: next * (cardWidth + 12), behavior: 'smooth' })
        }
        return next
      })
    }, 3000)

    return () => clearInterval(timer)
  }, [heroCards.length, isHeroPaused])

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

  const handleHomeSearch = (e) => {
    e.preventDefault()
    navigate('/learning')
  }

  return (
    <div className="min-h-full bg-app-bg">
      {/* Top Gradient Backdrop Layer (sticks behind the sliding sheet) */}
      <header className="sticky top-0 z-10 bg-gradient-brand px-4 pt-4 pb-10 text-white">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center rounded-full bg-white/95 px-3 py-1 shadow-xs">
            <img
              src={trigenicsLogo}
              alt="Trigenics® Myoneural Medicine"
              className="h-7 w-auto object-contain"
            />
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => navigate('/community/announcements')}
              className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 cursor-pointer"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-[#FCD34D] ring-2 ring-navy" />
            </button>

            <button
              type="button"
              aria-label="Open profile"
              onClick={() => navigate('/profile')}
              className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/20 text-xs font-bold text-white ring-2 ring-white/40 transition-transform hover:scale-105 cursor-pointer"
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

        <div className="mt-4 space-y-3.5">
          <h1 className="text-xl font-extrabold tracking-tight text-white">
            Good morning, {firstName}.
          </h1>

          {/* Swipable Hero Cards Carousel */}
          <div
            className="space-y-2.5"
            onMouseEnter={() => setIsHeroPaused(true)}
            onMouseLeave={() => setIsHeroPaused(false)}
            onTouchStart={() => setIsHeroPaused(true)}
            onTouchEnd={() => setIsHeroPaused(false)}
          >
            <div
              ref={heroCarouselRef}
              onScroll={handleHeroScroll}
              className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 snap-x snap-mandatory"
            >
              {heroCards.map((card) => (
                <div
                  key={card.id}
                  className={`relative w-[88%] shrink-0 snap-center overflow-hidden rounded-3xl border border-white/20 p-4 backdrop-blur-xs shadow-card ${card.bgClass}`}
                >
                  {card.showAnatomy && (
                    <img
                      src={heroAnatomyImg}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -right-8 h-full w-[68%] object-cover object-[center_14%] opacity-70 mix-blend-screen [mask-image:linear-gradient(to_left,black_40%,transparent_100%)]"
                    />
                  )}

                  <div className="relative z-10 flex flex-col gap-3 max-w-[82%]">
                    <div className="space-y-1.5">
                      <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-xs">
                        {card.badge}
                      </span>
                      <h2 className="text-lg font-extrabold leading-tight tracking-tight text-white">
                        {card.title}
                      </h2>
                      <p className="text-xs leading-relaxed text-white/90 line-clamp-2">
                        {card.description}
                      </p>
                    </div>

                    <div>
                      <Button
                        variant="secondary"
                        size="sm"
                        rightIcon={<ArrowRight className="h-4 w-4" />}
                        onClick={() => navigate(card.to)}
                      >
                        {card.cta}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Dots */}
            <div className="flex items-center justify-center gap-1.5">
              {heroCards.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  aria-label={`Show hero card ${idx + 1}`}
                  onClick={() => scrollToHero(idx)}
                  className={cn(
                    'h-1.5 rounded-full transition-all cursor-pointer',
                    activeHeroIndex === idx
                      ? 'w-5 bg-white'
                      : 'w-1.5 bg-white/40 hover:bg-white/70',
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Sliding Foreground Sheet Layer */}
      <motion.main
        initial={{ y: 18, opacity: 0.92 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative z-20 -mt-5 mx-auto w-full space-y-6 rounded-t-[28px] bg-app-bg px-4 pt-3 pb-4 shadow-[0_-8px_24px_rgba(23,63,112,0.12)]"
      >
        {/* Subtle sheet handle */}
        <div className="mx-auto h-1 w-10 rounded-full bg-[#CBD5E1]" />

        {/* Search Bar inside Swipable Layer */}
        <form onSubmit={handleHomeSearch} className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-secondary" />
          <input
            id="home-quick-search"
            name="homeSearch"
            type="search"
            value={homeSearch}
            onChange={(e) => setHomeSearch(e.target.value)}
            placeholder="Search courses, materials, or store..."
            className="h-11 w-full rounded-full border border-[#CFE3F7] bg-white pl-10 pr-4 text-sm text-main placeholder:text-secondary shadow-xs focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </form>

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
      </motion.main>
    </div>
  )
}
