import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  Bell,
  CheckCircle2,
  LogOut,
  Mail,
  ShoppingCart,
  Sparkles,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { CourseCard } from '../../components/cards/CourseCard'
import { PractitionerCard } from '../../components/cards/PractitionerCard'
import { ProductCard } from '../../components/cards/ProductCard'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { Input } from '../../components/common/Input'
import { ProgressBar } from '../../components/common/ProgressBar'
import { SearchBar } from '../../components/common/SearchBar'
import { PageHeader } from '../../components/layout/PageHeader'
import { SectionHeader } from '../../components/layout/SectionHeader'
import {
  previewCourses,
  previewPractitioners,
  previewProducts,
} from '../../data/previewData'
import { cn } from '../../utils/cn'

const COLOR_TOKENS = [
  { name: 'Primary Blue', hex: '#258BC9', className: 'bg-primary text-white' },
  { name: 'Navy', hex: '#173F70', className: 'bg-navy text-white' },
  { name: 'Teal', hex: '#20B9B5', className: 'bg-teal text-white' },
  { name: 'Light Blue', hex: '#EAF4FC', className: 'bg-light-blue text-navy' },
  { name: 'Background', hex: '#F6F9FC', className: 'bg-app-bg text-main border border-[#E2E8F0]' },
  { name: 'White', hex: '#FFFFFF', className: 'bg-white text-main border border-[#E2E8F0]' },
  { name: 'Main Text', hex: '#172B4D', className: 'bg-main text-white' },
  { name: 'Secondary Text', hex: '#718096', className: 'bg-secondary text-white' },
]

const REGION_FILTERS = ['All', 'USA', 'Europe', 'Other']

/**
 * Foundation showcase demonstrating the Trigenics® design system and reusable components.
 */
export function PreviewPage() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('All')
  const [favorites, setFavorites] = useState(() =>
    previewPractitioners.reduce((acc, item) => {
      acc[item.id] = item.isFavorite
      return acc
    }, {}),
  )
  const [cartCount, setCartCount] = useState(2)
  const [email, setEmail] = useState('')

  const filteredPractitioners = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return previewPractitioners
      .map((item) => ({ ...item, isFavorite: Boolean(favorites[item.id]) }))
      .filter((item) => {
        const matchesRegion =
          selectedRegion === 'All' || item.region === selectedRegion
        const matchesQuery =
          !query ||
          item.name.toLowerCase().includes(query) ||
          item.location.toLowerCase().includes(query) ||
          item.specialty.toLowerCase().includes(query)
        return matchesRegion && matchesQuery
      })
  }, [favorites, searchQuery, selectedRegion])

  const handleToggleFavorite = (practitioner) => {
    setFavorites((prev) => ({
      ...prev,
      [practitioner.id]: !prev[practitioner.id],
    }))
  }

  return (
    <div className="min-h-full">
      <PageHeader
        showBrand
        rightAction={
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Notifications"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl text-main transition-colors hover:bg-surface-muted cursor-pointer"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-teal ring-2 ring-white" />
            </button>
            <button
              type="button"
              aria-label="Shopping cart"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl text-main transition-colors hover:bg-surface-muted cursor-pointer"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label="Sign out"
              title={`Sign out (${user?.fullName || 'Practitioner'})`}
              onClick={() => {
                logout()
                navigate('/welcome', { replace: true })
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-secondary transition-colors hover:bg-surface-muted hover:text-main cursor-pointer"
            >
              <LogOut className="h-4.5 w-4.5" />
            </button>
          </div>
        }
      />

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-5 sm:px-6 sm:py-7">
        {/* Hero Banner */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Card variant="gradient" padding="lg" className="relative overflow-hidden">
            <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl space-y-2">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
                  <Sparkles className="h-3.5 w-3.5 text-[#7CE7E4]" />
                  <span>UI Foundation &amp; Design System</span>
                </div>
                <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Trigenics® Mobile &amp; Web Preview
                </h1>
                <p className="text-sm text-white/85 sm:text-base">
                  Sports science, neuromuscular assessment, and professional
                  practitioner education built on a mobile-first component
                  architecture.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2.5">
                <Button
                  variant="secondary"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Explore Tokens
                </Button>
              </div>
            </div>
            <Activity className="pointer-events-none absolute -right-4 -bottom-6 h-40 w-40 text-white/10" />
          </Card>
        </motion.section>

        {/* Color System */}
        <section className="space-y-3.5">
          <SectionHeader
            title="Brand Color Palette"
            subtitle="Core Trigenics® visual tokens in Inter typography"
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {COLOR_TOKENS.map((token) => (
              <Card key={token.hex} padding="sm" className="space-y-2.5">
                <div
                  className={cn(
                    'flex h-12 items-end rounded-xl px-3 py-2 text-[11px] font-bold',
                    token.className,
                  )}
                >
                  {token.hex}
                </div>
                <div>
                  <p className="text-xs font-bold text-main">{token.name}</p>
                  <p className="text-[11px] text-secondary">{token.hex}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Buttons, Badges, Inputs & Progress */}
        <section className="space-y-3.5">
          <SectionHeader
            title="Core UI Primitives"
            subtitle="Buttons, badges, form inputs, and progress indicators"
          />
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="space-y-4">
              <h3 className="text-sm font-bold text-navy">Buttons &amp; Badges</h3>
              <div className="flex flex-wrap gap-2.5">
                <Button variant="primary" size="sm">
                  Primary Navy
                </Button>
                <Button variant="accent" size="sm">
                  Primary Blue
                </Button>
                <Button variant="gradient" size="sm">
                  Blue-Teal Gradient
                </Button>
                <Button variant="secondary" size="sm">
                  Light Blue
                </Button>
                <Button variant="outline" size="sm">
                  Outline
                </Button>
                <Button variant="ghost" size="sm">
                  Ghost
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Badge variant="primary">Certification</Badge>
                <Badge variant="navy">TRIGENICS®</Badge>
                <Badge variant="teal" dot>
                  Live Webinar
                </Badge>
                <Badge variant="success" dot>
                  In Stock
                </Badge>
                <Badge variant="warning">CEU Pending</Badge>
              </div>
            </Card>

            <Card className="space-y-4">
              <h3 className="text-sm font-bold text-navy">
                Inputs &amp; Progress
              </h3>
              <Input
                label="Practitioner Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="dr.smith@trigenics.org"
                leftIcon={<Mail className="h-4 w-4" />}
                helperText="Used for certification updates and CEU receipts."
              />
              <div className="space-y-3 pt-1">
                <ProgressBar
                  value={74}
                  label="RTP® Certification Completion"
                  showValue
                  tone="gradient"
                />
                <ProgressBar
                  value={45}
                  label="Shoulder Module Progress"
                  showValue
                  tone="teal"
                  size="sm"
                />
              </div>
            </Card>
          </div>
        </section>

        {/* Course Cards */}
        <section className="space-y-3.5">
          <SectionHeader
            title="CourseCard Preview"
            subtitle="Trigenics Academy learning modules"
            actionLabel="All Courses"
            onAction={() => {}}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {previewCourses.map((course) => (
              <CourseCard key={course.id} course={course} onSelect={() => {}} />
            ))}
          </div>
        </section>

        {/* Product Cards */}
        <section className="space-y-3.5">
          <SectionHeader
            title="ProductCard Preview"
            subtitle="Professional equipment and training tools"
            actionLabel="Visit Store"
            onAction={() => {}}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {previewProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={() => setCartCount((c) => c + 1)}
              />
            ))}
          </div>
        </section>

        {/* SearchBar & Practitioner Cards */}
        <section className="space-y-3.5">
          <SectionHeader
            title="PractitionerCard &amp; SearchBar"
            subtitle="Centers of Excellence interactive directory preview"
          />
          <div className="space-y-3">
            <SearchBar
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, city, or specialty..."
            />

            <div className="flex flex-wrap gap-2">
              {REGION_FILTERS.map((region) => {
                const active = selectedRegion === region
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setSelectedRegion(region)}
                    className={cn(
                      'rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                      active
                        ? 'bg-primary text-white shadow-xs'
                        : 'bg-white text-secondary border border-[#E2E8F0] hover:text-main',
                    )}
                  >
                    {region}
                  </button>
                )
              })}
            </div>

            <div className="space-y-2.5">
              {filteredPractitioners.map((practitioner) => (
                <PractitionerCard
                  key={practitioner.id}
                  practitioner={practitioner}
                  onToggleFavorite={handleToggleFavorite}
                  onSelect={() => {}}
                />
              ))}
              {filteredPractitioners.length === 0 && (
                <Card className="py-8 text-center">
                  <p className="text-sm font-medium text-secondary">
                    No practitioners match &ldquo;{searchQuery}&rdquo;.
                  </p>
                </Card>
              )}
            </div>
          </div>
        </section>

        {/* Foundation Status Footer */}
        <Card variant="tinted" className="flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-teal" />
          <p className="text-xs text-navy sm:text-sm">
            <span className="font-bold">Foundation ready:</span> Design tokens,
            folder architecture, reusable components, and bottom navigation are
            configured for upcoming feature screens.
          </p>
        </Card>
      </main>
    </div>
  )
}
