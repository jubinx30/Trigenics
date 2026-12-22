import {
  Activity,
  BookOpen,
  Briefcase,
  Disc3,
  HeartPulse,
  Package,
  Shirt,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { cn } from '../../utils/cn'

const TYPE_STYLES = {
  multiprobe: {
    bg: 'from-[#E6F4F1] to-[#D1ECE6]',
    icon: Wrench,
    color: 'text-[#0F766E]',
    label: 'MultiProbe',
  },
  tens: {
    bg: 'from-[#EEF2F7] to-[#E2E8F0]',
    icon: Activity,
    color: 'text-navy',
    label: 'TENS',
  },
  cream: {
    bg: 'from-[#EDE9FE] to-[#DDD6FE]',
    icon: Sparkles,
    color: 'text-[#5B21B6]',
    label: 'Topical',
  },
  cushion: {
    bg: 'from-[#F1F5F9] to-[#E2E8F0]',
    icon: HeartPulse,
    color: 'text-navy',
    label: 'Support',
  },
  supplement: {
    bg: 'from-[#FEF3C7] to-[#FDE68A]',
    icon: Package,
    color: 'text-[#92400E]',
    label: 'Formula',
  },
  triggerizer: {
    bg: 'from-[#EAF4FC] to-[#D4E9FA]',
    icon: Sparkles,
    color: 'text-primary',
    label: 'Triggerizer™',
  },
  orthotic: {
    bg: 'from-[#FEF3C7]/70 to-[#FDE68A]/70',
    icon: Activity,
    color: 'text-[#92400E]',
    label: 'Orthotics',
  },
  polo: {
    bg: 'from-[#DBEAFE] to-[#BFDBFE]',
    icon: Shirt,
    color: 'text-navy',
    label: 'Apparel',
  },
  equipment: {
    bg: 'from-[#E2E8F0] to-[#CBD5E1]',
    icon: Briefcase,
    color: 'text-navy',
    label: 'Equipment',
  },
  manual: {
    bg: 'from-[#EAF4FC] to-[#D4E9FA]',
    icon: BookOpen,
    color: 'text-navy',
    label: 'Manual',
  },
  dvd: {
    bg: 'from-[#E6F8F7] to-[#CCFBF1]',
    icon: Disc3,
    color: 'text-[#0F766E]',
    label: 'DVD',
  },
  package: {
    bg: 'from-[#EAF4FC] to-[#CCFBF1]',
    icon: Package,
    color: 'text-navy',
    label: 'Package',
  },
  workshop: {
    bg: 'from-[#EAF4FC] to-[#D4E9FA]',
    icon: Briefcase,
    color: 'text-primary',
    label: 'Seminar',
  },
  distance: {
    bg: 'from-[#E6F8F7] to-[#D4E9FA]',
    icon: BookOpen,
    color: 'text-navy',
    label: 'Course',
  },
}

/**
 * Renders the real product image when available, with a clean category icon fallback.
 */
export function ProductVisual({ image, alt = '', type = 'manual', className }) {
  if (image) {
    return (
      <div
        className={cn(
          'overflow-hidden rounded-2xl bg-white border border-[#EDF2F7]',
          className,
        )}
      >
        <img
          src={image}
          alt={alt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    )
  }

  const config = TYPE_STYLES[type] || TYPE_STYLES.manual
  const Icon = config.icon

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-br p-3',
        config.bg,
        className,
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-xs">
        <Icon className={cn('h-6 w-6', config.color)} />
      </div>
      <span className="text-[10px] font-bold tracking-wider text-navy/70 uppercase">
        {config.label}
      </span>
    </div>
  )
}
