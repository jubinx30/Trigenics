import kneeImg from '../../assets/knee-card.jpg'
import lowerExtremitiesImg from '../../assets/lower-extremities-card.jpg'
import midBodySpineImg from '../../assets/mid-body-spine-card.jpg'
import shoulderImg from '../../assets/shoulder-card.jpg'
import upperExtremitiesImg from '../../assets/upper-extremities-card.jpg'
import { cn } from '../../utils/cn'

const REGION_IMAGES = {
  'upper-extremities': upperExtremitiesImg,
  'lower-extremities': lowerExtremitiesImg,
  'mid-body-spine': midBodySpineImg,
  shoulder: shoulderImg,
  knee: kneeImg,
}

const REGION_GRADIENTS = {
  'upper-extremities': 'from-[#173F70] via-[#1E6BA8] to-[#258BC9]',
  'lower-extremities': 'from-[#173F70] via-[#258BC9] to-[#20B9B5]',
  'mid-body-spine': 'from-[#102D52] via-[#173F70] to-[#258BC9]',
  shoulder: 'from-[#173F70] via-[#227AB5] to-[#20B9B5]',
  knee: 'from-[#1E6BA8] via-[#258BC9] to-[#20B9B5]',
}

function RegionSvg({ region }) {
  switch (region) {
    case 'upper-extremities':
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full" fill="none" aria-hidden="true">
          <circle cx="110" cy="60" r="46" stroke="white" strokeOpacity="0.16" strokeDasharray="4 4" />
          {/* Shoulder -> Humerus -> Forearm -> Hand */}
          <circle cx="62" cy="34" r="10" fill="#20B9B5" fillOpacity="0.35" stroke="white" strokeWidth="2" />
          <path d="M62 34L98 66L146 56L172 48" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M62 34L98 66L146 56" stroke="#7CE7E4" strokeWidth="1.8" strokeDasharray="3 3" />
          <circle cx="98" cy="66" r="6" fill="#20B9B5" stroke="white" strokeWidth="2" />
          <circle cx="146" cy="56" r="5" fill="#258BC9" stroke="white" strokeWidth="2" />
          <path d="M172 48L182 43M172 48L183 49M172 48L180 55" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'lower-extremities':
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full" fill="none" aria-hidden="true">
          <circle cx="110" cy="60" r="46" stroke="white" strokeOpacity="0.16" strokeDasharray="4 4" />
          {/* Hip -> Femur -> Knee -> Tibia -> Ankle/Foot */}
          <circle cx="88" cy="22" r="9" fill="#20B9B5" fillOpacity="0.35" stroke="white" strokeWidth="2" />
          <path d="M88 22L108 58L116 94L142 98" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="108" cy="58" r="6.5" fill="#20B9B5" stroke="white" strokeWidth="2" />
          <circle cx="116" cy="94" r="5" fill="#258BC9" stroke="white" strokeWidth="2" />
          <path d="M74 40C84 46 92 52 96 60" stroke="#7CE7E4" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'mid-body-spine':
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full" fill="none" aria-hidden="true">
          <circle cx="110" cy="60" r="46" stroke="white" strokeOpacity="0.16" strokeDasharray="4 4" />
          {/* Spinal column vertebrae */}
          <path d="M110 18C104 38 116 58 110 78C106 90 108 98 110 104" stroke="#7CE7E4" strokeWidth="2.5" strokeLinecap="round" />
          {[24, 38, 52, 66, 80, 94].map((y, idx) => (
            <rect
              key={y}
              x={idx % 2 === 0 ? 102 : 103}
              y={y}
              width="14"
              height="7"
              rx="3"
              fill="white"
              fillOpacity={0.85 - idx * 0.06}
            />
          ))}
          <path d="M82 44C92 40 100 40 102 42M138 44C128 40 120 40 118 42" stroke="white" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
          <path d="M78 58C90 54 98 54 102 56M142 58C130 54 122 54 118 56" stroke="white" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'shoulder':
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full" fill="none" aria-hidden="true">
          <circle cx="110" cy="60" r="46" stroke="white" strokeOpacity="0.16" strokeDasharray="4 4" />
          {/* Clavicle, Scapula & Glenohumeral Joint */}
          <path d="M62 42C82 34 100 36 116 44" stroke="white" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M70 50L106 54L86 88Z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="122" cy="48" r="12" fill="#20B9B5" fillOpacity="0.35" stroke="#7CE7E4" strokeWidth="2" />
          <circle cx="122" cy="48" r="6" fill="white" />
          <path d="M128 54L154 96" stroke="white" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      )
    case 'knee':
    default:
      return (
        <svg viewBox="0 0 220 120" className="h-full w-full" fill="none" aria-hidden="true">
          <circle cx="110" cy="60" r="46" stroke="white" strokeOpacity="0.16" strokeDasharray="4 4" />
          {/* Femur, Patella & Tibia */}
          <path d="M104 16L108 48" stroke="white" strokeWidth="6" strokeLinecap="round" />
          <path d="M110 72L114 104" stroke="white" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="116" cy="58" rx="9" ry="11" fill="#20B9B5" fillOpacity="0.4" stroke="#7CE7E4" strokeWidth="2.2" />
          <path d="M96 54C104 58 118 58 124 54" stroke="white" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
          <path d="M98 64C106 62 116 62 122 64" stroke="white" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
  }
}

/**
 * Displays a Trigenics® anatomical vector illustration for a specific body region.
 */
export function AnatomyIllustration({ region, className }) {
  const customImage = REGION_IMAGES[region]
  if (customImage) {
    return (
      <div className={cn('relative overflow-hidden bg-[#173F70]', className)}>
        <img
          src={customImage}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover scale-[1.08]"
        />
      </div>
    )
  }

  const gradient = REGION_GRADIENTS[region] || REGION_GRADIENTS.shoulder

  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-gradient-to-br text-white',
        gradient,
        className,
      )}
    >
      <RegionSvg region={region} />
    </div>
  )
}
