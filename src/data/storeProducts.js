import afniDvdsImg from '../assets/products/afni-dvds.jpg'
import antiFlammeImg from '../assets/products/anti-flamme.jpg'
import arthrostimKitImg from '../assets/products/arthrostim-kit.jpg'
import arthrostimImg from '../assets/products/arthrostim.jpg'
import backVitalizerImg from '../assets/products/back-vitalizer.jpg'
import brochuresImg from '../assets/products/brochures.jpg'
import customOrthoticsImg from '../assets/products/custom-orthotics.jpg'
import dlKneeImg from '../assets/products/dl-knee.jpg'
import dlLowerImg from '../assets/products/dl-lower.jpg'
import dlMidBodyImg from '../assets/products/dl-mid-body.jpg'
import dlShoulderImg from '../assets/products/dl-shoulder.jpg'
import dlUpperImg from '../assets/products/dl-upper.jpg'
import kneeManualImg from '../assets/products/knee-manual.jpg'
import multiprobeArthrostimImg from '../assets/products/multiprobe-arthrostim.jpg'
import multiprobeVibracussorImg from '../assets/products/multiprobe-vibracussor.jpg'
import poloShirtsImg from '../assets/products/polo-shirts.jpg'
import shoulderManualImg from '../assets/products/shoulder-manual.jpg'
import tensUnitImg from '../assets/products/tens-unit.jpg'
import trigenicsBoxImg from '../assets/products/trigenics-box.jpg'
import triggerizerImg from '../assets/products/triggerizer.jpg'
import ultimateGlucosamineImg from '../assets/products/ultimate-glucosamine.jpg'
import vibracussorImg from '../assets/products/vibracussor.jpg'
import webexercisesImg from '../assets/products/webexercises.jpg'

export const STORE_CATEGORIES = [
  {
    id: 'practitioners',
    title: 'Practitioners',
    shortDesc: 'Clinical instruments, kits & brochures',
  },
  {
    id: 'patients',
    title: 'Patients',
    shortDesc: 'TENS, Anti-Flamme, Triggerizer & relief aids',
  },
  {
    id: 'leverage-arm',
    title: 'Leverage Arm',
    shortDesc: 'MultiProbe attachments for VibraCussor & ArthroStim',
  },
  {
    id: 'manuals-dvds',
    title: 'Manuals & DVDs',
    shortDesc: 'RTP® & CTT® manuals, DVDs & packages',
  },
  {
    id: 'distance-learning',
    title: 'Distance Learning',
    shortDesc: 'Self-paced RTP® & specialty courses',
  },
  {
    id: 'course-registration',
    title: 'Course Registration',
    shortDesc: 'Upcoming 2026 in-person seminars',
  },
]

export const UPCOMING_IN_PERSON_COURSES = [
  {
    id: 'reg-mid-body-oct-2026',
    name: 'Mid Body & Spine Course – Loews Hotel Kansas City',
    categoryId: 'course-registration',
    categoryTitle: 'Course Registration',
    price: 1250.0,
    date: 'October 22, 2026',
    location: 'Loews Hotel Kansas City',
    availability: 'Open for Registration',
    shortDesc: 'In-person Mid Body & Spine seminar at Loews Hotel Kansas City.',
    description:
      'Official upcoming Trigenics® in-person Mid Body & Spine Course held on October 22, 2026 at Loews Hotel Kansas City.',
    visualType: 'workshop',
    image: dlMidBodyImg,
  },
  {
    id: 'reg-upper-ext-nov-2026',
    name: 'Upper Extremities RTP Trigenics® Seminar – Kansas City',
    categoryId: 'course-registration',
    categoryTitle: 'Course Registration',
    price: 2250.0,
    date: 'November 5–6, 2026',
    location: 'Kansas City, USA',
    availability: 'Open for Registration',
    shortDesc: 'Two-day Upper Extremities RTP Trigenics® Seminar in Kansas City.',
    description:
      'Official upcoming Upper Extremities RTP Trigenics® Seminar scheduled for November 5–6, 2026 in Kansas City, USA.',
    visualType: 'workshop',
    image: dlUpperImg,
  },
  {
    id: 'reg-upper-lower-special-nov-2026',
    name: 'Upper & Lower Extremities Special RTP Trigenics® Seminar',
    categoryId: 'course-registration',
    categoryTitle: 'Course Registration',
    price: 4000.0,
    originalPrice: 4500.0,
    date: 'November 5–8, 2026',
    location: 'Kansas City, USA',
    availability: 'Special Rate',
    shortDesc: 'Four-day combined Upper & Lower Extremities RTP® Seminar.',
    description:
      'Combined Upper & Lower Extremities Special RTP Trigenics® Seminar held November 5–8, 2026 in Kansas City, USA.',
    visualType: 'workshop',
    image: dlUpperImg,
  },
  {
    id: 'reg-lower-ext-nov-2026',
    name: 'Lower Extremities RTP Trigenics Seminar – Kansas City',
    categoryId: 'course-registration',
    categoryTitle: 'Course Registration',
    price: 2250.0,
    date: 'November 7–8, 2026',
    location: 'Kansas City, USA',
    availability: 'Open for Registration',
    shortDesc: 'Two-day Lower Extremities RTP Trigenics Seminar in Kansas City.',
    description:
      'Official upcoming Lower Extremities RTP Trigenics Seminar scheduled for November 7–8, 2026 in Kansas City, USA.',
    visualType: 'workshop',
    image: dlLowerImg,
  },
]

export const DISTANCE_LEARNING_STORE_ITEMS = [
  {
    id: 'dl-mid-body-spine',
    name: 'RTP® Distance Learning Mid-Body and Spine Course',
    categoryId: 'distance-learning',
    categoryTitle: 'Distance Learning',
    price: 1450.0,
    availability: 'Self-Paced',
    shortDesc: 'Official RTP® distance-learning Mid-Body and Spine curriculum.',
    description:
      'Official Trigenics® RTP® Distance Learning Mid-Body and Spine Course. Course materials are sent to learners to study at their own pace prior to online examination.',
    visualType: 'distance',
    image: dlMidBodyImg,
  },
  {
    id: 'dl-lower-extremities',
    name: 'RTP® Distance Learning Lower Extremities Course/Seminar',
    categoryId: 'distance-learning',
    categoryTitle: 'Distance Learning',
    price: 1450.0,
    availability: 'Self-Paced',
    shortDesc: 'Official RTP® distance-learning Lower Extremities curriculum.',
    description:
      'Official Trigenics® RTP® Distance Learning Lower Extremities Course/Seminar.',
    visualType: 'distance',
    image: dlLowerImg,
  },
  {
    id: 'dl-upper-extremities',
    name: 'RTP® Distance Learning Upper Extremities Course',
    categoryId: 'distance-learning',
    categoryTitle: 'Distance Learning',
    price: 1450.0,
    availability: 'Self-Paced',
    shortDesc: 'Official RTP® distance-learning Upper Extremities curriculum.',
    description:
      'Official Trigenics® RTP® Distance Learning Upper Extremities Course.',
    visualType: 'distance',
    image: dlUpperImg,
  },
  {
    id: 'dl-knee',
    name: 'Distance Learning Knee Course',
    categoryId: 'distance-learning',
    categoryTitle: 'Distance Learning',
    price: 795.0,
    availability: 'Self-Paced',
    shortDesc: 'Official self-paced Distance Learning Knee Course.',
    description:
      'Official Trigenics® Distance Learning Knee Course. Course materials are sent to learners for independent, self-paced study.',
    visualType: 'distance',
    image: dlKneeImg,
  },
  {
    id: 'dl-shoulder',
    name: 'Distance Learning Shoulder Course',
    categoryId: 'distance-learning',
    categoryTitle: 'Distance Learning',
    price: 795.0,
    availability: 'Self-Paced',
    shortDesc: 'Official self-paced Distance Learning Shoulder Course.',
    description:
      'Official Trigenics® Distance Learning Shoulder Course. Course materials are sent to learners for independent, self-paced study.',
    visualType: 'distance',
    image: dlShoulderImg,
  },
]

export const DEMO_PRODUCTS = [
  // Trigenics® Leverage Arm
  {
    id: 'leverage-multiprobe-vibracussor',
    name: 'Trigenics® MultiProbe attachment (VibraCussor®)',
    categoryId: 'leverage-arm',
    categoryTitle: 'Leverage Arm',
    price: 360.0,
    availability: 'In Stock',
    shortDesc: 'Screws directly into the VibraCussor® instrument.',
    description:
      'Trigenics® MultiProbe attachment screws directly into the VibraCussor®. Enhances a practitioner’s PDM making Trigenics® lengthening and strengthening procedures more effective.',
    visualType: 'multiprobe',
    image: multiprobeVibracussorImg,
  },
  {
    id: 'leverage-multiprobe-arthrostim',
    name: 'Trigenics® MultiProbe attachment (ArthroStim®)',
    categoryId: 'leverage-arm',
    categoryTitle: 'Leverage Arm',
    price: 360.0,
    availability: 'In Stock',
    shortDesc: 'Attaches to the ArthroStim® instrument.',
    description:
      'Trigenics® MultiProbe attachment attaches to the ArthroStim® to enhance practitioner PDM and clinical procedure effectiveness.',
    visualType: 'multiprobe',
    image: multiprobeArthrostimImg,
  },

  // Products for Patients
  {
    id: 'patient-tens-unit',
    name: 'TENS unit',
    categoryId: 'patients',
    categoryTitle: 'Patients',
    price: 37.49,
    availability: 'In Stock',
    shortDesc: 'Portable TENS pain-relief unit with carrying case.',
    description:
      'Compact TENS electrotherapy unit for patient home pain management and muscular recovery.',
    visualType: 'tens',
    image: tensUnitImg,
  },
  {
    id: 'patient-anti-flamme',
    name: 'Anti-Flamme Original',
    categoryId: 'patients',
    categoryTitle: 'Patients',
    price: 21.99,
    availability: 'In Stock',
    shortDesc: 'Herbal relief crème with Arnica, Hypericum, Calendula & Peppermint (90g).',
    description:
      'Anti-Flamme Original herbal relief crème (90g) formulated with Arnica, Hypericum, Calendula, and Peppermint.',
    visualType: 'cream',
    image: antiFlammeImg,
  },
  {
    id: 'patient-back-vitalizer',
    name: 'Back Vitalizer',
    categoryId: 'patients',
    categoryTitle: 'Patients',
    price: 56.99,
    availability: 'In Stock',
    shortDesc: 'Ergonomic inflatable lumbar & posture support cushion.',
    description:
      'Back Vitalizer dual-action ergonomic cushion designed for lumbar support and seated posture comfort.',
    visualType: 'cushion',
    image: backVitalizerImg,
  },
  {
    id: 'patient-ultimate-glucosamine',
    name: 'Ultimate Glucosamine',
    categoryId: 'patients',
    categoryTitle: 'Patients',
    price: 28.99,
    availability: 'In Stock',
    shortDesc: 'Once-a-day N-Acetyl-D-Glucosamine joint support formula.',
    description:
      'Ultimate Glucosamine once-a-day joint support supplement with measuring scoop.',
    visualType: 'supplement',
    image: ultimateGlucosamineImg,
  },
  {
    id: 'patient-triggerizer',
    name: 'The Triggerizer™',
    categoryId: 'patients',
    categoryTitle: 'Patients',
    price: 23.99,
    availability: 'In Stock',
    shortDesc: 'Handheld self-massage trigger point release tool.',
    description:
      'The Triggerizer™ ergonomic handheld myofascial and trigger point self-treatment tool.',
    visualType: 'triggerizer',
    image: triggerizerImg,
  },
  {
    id: 'patient-custom-orthotics',
    name: 'Custom Orthotic Products',
    categoryId: 'patients',
    categoryTitle: 'Patients',
    price: null,
    availability: 'Inquire',
    shortDesc: 'Custom-fitted biomechanical foot orthotics.',
    description:
      'Custom Orthotic Products tailored to support lower-extremity alignment and gait mechanics.',
    visualType: 'orthotic',
    image: customOrthoticsImg,
  },

  // Products for Practitioners
  {
    id: 'prac-polo-shirts',
    name: 'Trigenics® Polo Shirts',
    categoryId: 'practitioners',
    categoryTitle: 'Practitioners',
    price: 25.0,
    availability: 'In Stock',
    shortDesc: 'Official embroidered Trigenics® practitioner polo shirt.',
    description:
      'Official Trigenics® Functional Neurology embroidered polo shirts available in white and royal blue.',
    visualType: 'polo',
    image: poloShirtsImg,
  },
  {
    id: 'prac-brochures',
    name: 'Trigenics® Brochures',
    categoryId: 'practitioners',
    categoryTitle: 'Practitioners',
    price: 150.0,
    availability: 'In Stock',
    shortDesc: 'Patient education clinic brochures pack.',
    description:
      'Official Trigenics® clinic brochures explaining Functional Muscle Neurology for patients.',
    visualType: 'manual',
    image: brochuresImg,
  },
  {
    id: 'prac-arthrostim-kit',
    name: 'Trigenics® ArthroStim Kit',
    categoryId: 'practitioners',
    categoryTitle: 'Practitioners',
    price: null,
    availability: 'Inquire',
    shortDesc: 'Specialized ArthroStim® practitioner attachment kit.',
    description:
      'Trigenics® ArthroStim Kit featuring specialized clinical tips and attachments.',
    visualType: 'equipment',
    image: arthrostimKitImg,
  },
  {
    id: 'prac-vibracussor',
    name: 'Vibracussor',
    categoryId: 'practitioners',
    categoryTitle: 'Practitioners',
    price: null,
    availability: 'Inquire',
    shortDesc: 'Clinical percussion instrument for myofascial therapy.',
    description:
      'VibraCussor® percussive therapy instrument used in Trigenics® clinical procedures.',
    visualType: 'equipment',
    image: vibracussorImg,
  },
  {
    id: 'prac-arthrostim',
    name: 'Arthrostim',
    categoryId: 'practitioners',
    categoryTitle: 'Practitioners',
    price: null,
    availability: 'Inquire',
    shortDesc: 'Precision neuromuscular adjustment instrument.',
    description:
      'ArthroStim® clinical adjusting instrument with interchangeable tips.',
    visualType: 'equipment',
    image: arthrostimImg,
  },
  {
    id: 'prac-afni-dvds',
    name: 'AFNI DVDs',
    categoryId: 'practitioners',
    categoryTitle: 'Practitioners',
    price: null,
    availability: 'Inquire',
    shortDesc: 'American Functional Neurology Institute DVD series.',
    description:
      'American Functional Neurology Institute (AFNI) educational DVD collection.',
    visualType: 'dvd',
    image: afniDvdsImg,
  },
  {
    id: 'prac-webexercises',
    name: 'WebExercises Rehabilitation System®',
    categoryId: 'practitioners',
    categoryTitle: 'Practitioners',
    price: null,
    availability: 'Inquire',
    shortDesc: 'Digital patient exercise prescription platform.',
    description:
      'WebExercises Rehabilitation System® integrated for Trigenics® practitioners.',
    visualType: 'course',
    image: webexercisesImg,
  },

  // Trigenics® Manuals and DVDs
  {
    id: 'manual-knee',
    name: 'Trigenics® Knee Manual',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 249.0,
    originalPrice: 399.0,
    availability: 'Sale',
    shortDesc: 'Trigenics® Knee Procedures Manual.',
    description:
      'Official Trigenics® Knee Procedures Manual covering clinical assessment and treatment procedures.',
    visualType: 'manual',
    image: kneeManualImg,
  },
  {
    id: 'manual-shoulder',
    name: 'Trigenics® Shoulder Manual',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 249.0,
    originalPrice: 399.0,
    availability: 'Sale',
    shortDesc: 'Trigenics® Shoulder Procedures Manual.',
    description:
      'Official Trigenics® Shoulder Procedures Manual detailing shoulder assessment and procedures.',
    visualType: 'manual',
    image: shoulderManualImg,
  },
  {
    id: 'pkg-supplemental-books-dvds',
    name: 'Supplemental Trigenics® Books and DVDs Special Package',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 1250.0,
    originalPrice: 1711.0,
    availability: 'Sale',
    shortDesc: 'Complete supplemental books and DVDs bundle.',
    description:
      'Supplemental Trigenics® Books and DVDs Special Package at a bundled savings.',
    visualType: 'package',
    image: trigenicsBoxImg,
  },
  {
    id: 'pkg-rtp-special',
    name: 'RTP® Package Special',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 2194.0,
    originalPrice: 3743.0,
    availability: 'Sale',
    shortDesc: 'Complete RTP® manuals and DVDs bundle.',
    description:
      'Comprehensive RTP® Package Special including official Trigenics® manuals and DVDs.',
    visualType: 'package',
    image: trigenicsBoxImg,
  },
  {
    id: 'pkg-ctt-special',
    name: 'CTT® Package Special',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 836.0,
    originalPrice: 1945.0,
    availability: 'Sale',
    shortDesc: 'Complete CTT® manuals and DVDs bundle.',
    description:
      'CTT® Package Special containing official Certified Trigenics® Trainer manuals and resources.',
    visualType: 'package',
    image: trigenicsBoxImg,
  },
  {
    id: 'dvd-rtp-spine',
    name: 'RTP® Spine, Thorax, Head and Neck DVD',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 399.0,
    availability: 'In Stock',
    shortDesc: 'RTP® clinical video procedures for spine, thorax, head & neck.',
    description:
      'Official RTP® Spine, Thorax, Head and Neck instructional DVD.',
    visualType: 'dvd',
    image: trigenicsBoxImg,
  },
  {
    id: 'dvd-rtp-lower',
    name: 'RTP® Lower Extremities DVD',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 299.0,
    availability: 'In Stock',
    shortDesc: 'RTP® clinical video procedures for lower extremities.',
    description: 'Official RTP® Lower Extremities instructional DVD.',
    visualType: 'dvd',
    image: trigenicsBoxImg,
  },
  {
    id: 'dvd-rtp-upper',
    name: 'RTP® Upper Extremities DVD',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 299.0,
    availability: 'In Stock',
    shortDesc: 'RTP® clinical video procedures for upper extremities.',
    description: 'Official RTP® Upper Extremities instructional DVD.',
    visualType: 'dvd',
    image: trigenicsBoxImg,
  },
  {
    id: 'dvd-rtp-theory',
    name: 'RTP® Theory DVD',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 299.0,
    availability: 'In Stock',
    shortDesc: 'Foundational Trigenics® theory instructional DVD.',
    description: 'Official RTP® Theory instructional DVD.',
    visualType: 'dvd',
    image: trigenicsBoxImg,
  },
  {
    id: 'manual-rtp-spine',
    name: 'RTP® Spine, Thorax, Head, and Neck Procedures Manual',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 499.0,
    availability: 'In Stock',
    shortDesc: 'Comprehensive RTP® procedures manual for spine & neck.',
    description:
      'Official RTP® Spine, Thorax, Head, and Neck Procedures Manual.',
    visualType: 'manual',
    image: trigenicsBoxImg,
  },
  {
    id: 'manual-rtp-lower',
    name: 'RTP® Lower Body Extremities Manual',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 399.0,
    availability: 'In Stock',
    shortDesc: 'Official RTP® Lower Body Extremities Manual.',
    description: 'Official RTP® Lower Body Extremities Manual.',
    visualType: 'manual',
    image: trigenicsBoxImg,
  },
  {
    id: 'manual-rtp-upper',
    name: 'RTP® Upper Body Extremities Manual',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 399.0,
    availability: 'In Stock',
    shortDesc: 'Official RTP® Upper Body Extremities Manual.',
    description: 'Official RTP® Upper Body Extremities Manual.',
    visualType: 'manual',
    image: trigenicsBoxImg,
  },
  {
    id: 'manual-rtp-theory',
    name: 'RTP® Theory Manual',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 149.0,
    availability: 'In Stock',
    shortDesc: 'Official RTP® Theory Manual.',
    description: 'Official RTP® Theory Manual.',
    visualType: 'manual',
    image: trigenicsBoxImg,
  },
  {
    id: 'manual-ctt-spine',
    name: 'CTT® Spine, Thorax, Head and Neck Procedures Manual',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 299.0,
    availability: 'In Stock',
    shortDesc: 'Official CTT® Spine, Thorax, Head and Neck Procedures Manual.',
    description:
      'Official CTT® Spine, Thorax, Head and Neck Procedures Manual.',
    visualType: 'manual',
    image: trigenicsBoxImg,
  },
  {
    id: 'manual-ctt-lower',
    name: 'CTT® Lower Body Extremities Manual',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 299.0,
    availability: 'In Stock',
    shortDesc: 'Official CTT® Lower Body Extremities Manual.',
    description: 'Official CTT® Lower Body Extremities Manual.',
    visualType: 'manual',
    image: trigenicsBoxImg,
  },
  {
    id: 'manual-ctt-upper',
    name: 'CTT® Upper Body Extremities Manual',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 299.0,
    availability: 'In Stock',
    shortDesc: 'Official CTT® Upper Body Extremities Manual.',
    description: 'Official CTT® Upper Body Extremities Manual.',
    visualType: 'manual',
    image: trigenicsBoxImg,
  },
  {
    id: 'manual-ctt-theory',
    name: 'CTT® Theory Manual',
    categoryId: 'manuals-dvds',
    categoryTitle: 'Manuals & DVDs',
    price: 149.0,
    availability: 'In Stock',
    shortDesc: 'Official CTT® Theory Manual.',
    description: 'Official CTT® Theory Manual.',
    visualType: 'manual',
    image: trigenicsBoxImg,
  },

  ...DISTANCE_LEARNING_STORE_ITEMS,
  ...UPCOMING_IN_PERSON_COURSES,
]

export function getProductById(productId) {
  return DEMO_PRODUCTS.find((p) => p.id === productId)
}
