/**
 * Clearly labeled demonstration directory data for Centers of Excellence
 * and the Worldwide Trigenist Locator until connected to the official directory.
 */
export const DEMO_PRACTITIONERS = [
  {
    id: 'demo-prac-1',
    name: 'Dr. Sarah Johnson (Sample)',
    initials: 'SJ',
    designation: 'Certified Trigenics Practitioner (Demo)',
    centerName: 'Northeast Sports Neurology Center (Sample)',
    city: 'New York',
    state: 'NY',
    country: 'USA',
    region: 'USA',
    coordinates: [40.7128, -74.006],
    bio: 'Sample practitioner profile demonstrating how Centers of Excellence listings present clinical focus and distance-learning credentials.',
    contactNote: 'Sample listing — official contact details will appear when connected to the Trigenics® directory.',
    isDemo: true,
  },
  {
    id: 'demo-prac-2',
    name: 'Dr. James Smith (Sample)',
    initials: 'JS',
    designation: 'Registered Trigenics Practitioner® (Demo)',
    centerName: 'Midwest Neuromuscular Clinic (Sample)',
    city: 'Chicago',
    state: 'IL',
    country: 'USA',
    region: 'USA',
    coordinates: [41.8781, -87.6298],
    bio: 'Sample practitioner profile illustrating regional search across city, state, and country.',
    contactNote: 'Sample listing — official contact details will appear when connected to the Trigenics® directory.',
    isDemo: true,
  },
  {
    id: 'demo-prac-3',
    name: 'Dr. Robert Wilson (Sample)',
    initials: 'RW',
    designation: 'Certified Trigenics Practitioner (Demo)',
    centerName: 'Ontario Performance & Spine Institute (Sample)',
    city: 'Toronto',
    state: 'ON',
    country: 'Canada',
    region: 'Canada',
    coordinates: [43.6532, -79.3832],
    bio: 'Sample practitioner profile demonstrating Canadian Center of Excellence placement.',
    contactNote: 'Sample listing — official contact details will appear when connected to the Trigenics® directory.',
    isDemo: true,
  },
  {
    id: 'demo-prac-4',
    name: 'Dr. Michael Chen (Sample)',
    initials: 'MC',
    designation: 'Certified Trigenics Practitioner (Demo)',
    centerName: 'London Biomechanics & Rehab Hub (Sample)',
    city: 'London',
    state: 'Greater London',
    country: 'UK',
    region: 'Europe',
    coordinates: [51.5072, -0.1276],
    bio: 'Sample European practitioner profile for Worldwide Trigenist Locator testing.',
    contactNote: 'Sample listing — official contact details will appear when connected to the Trigenics® directory.',
    isDemo: true,
  },
  {
    id: 'demo-prac-5',
    name: 'Dr. Emily Davis (Sample)',
    initials: 'ED',
    designation: 'Registered Trigenics Practitioner® (Demo)',
    centerName: 'Harbour Athletic Neurology (Sample)',
    city: 'Sydney',
    state: 'NSW',
    country: 'Australia',
    region: 'Asia-Pacific',
    coordinates: [-33.8688, 151.2093],
    bio: 'Sample Asia-Pacific practitioner profile demonstrating global map marker discovery.',
    contactNote: 'Sample listing — official contact details will appear when connected to the Trigenics® directory.',
    isDemo: true,
  },
]

export const REGION_FILTERS = ['All', 'USA', 'Canada', 'Europe', 'Asia-Pacific']

export const ANNOUNCEMENT_CATEGORIES = [
  'All',
  'Academy News',
  'Course Updates',
  'Certification News',
  'Events',
  'Important Notices',
]

/**
 * Sample announcements for Trigenics Academy (demo content).
 */
export const DEMO_ANNOUNCEMENTS = [
  {
    id: 'ann-course-shoulder',
    title: 'Distance-Learning Module Focus: Shoulder',
    category: 'Course Updates',
    date: 'Apr 22, 2025',
    summary:
      'Review updated self-paced study materials and anatomical reference guides in the Shoulder distance-learning curriculum.',
    fullMessage:
      'Sample announcement: Learners enrolled in the Shoulder distance-learning module can now explore updated self-paced reading materials, clinical assessment worksheets, and anatomical reference guides directly in the Learning section. Progress at your own pace before attempting the module examination.',
    relatedLinks: [
      { label: 'Open Shoulder Course', to: '/learning/shoulder' },
      { label: 'Explore All Courses', to: '/learning' },
    ],
    isDemo: true,
  },
  {
    id: 'ann-rtp-certification',
    title: 'RTP® Designation & In-Person Upgrade Pathway',
    category: 'Certification News',
    date: 'Apr 15, 2025',
    summary:
      'Learn how successful distance-learning candidates can view demonstration certificates and enquire about in-person upgrades.',
    fullMessage:
      'Sample announcement: Candidates who pass a Trigenics® distance-learning examination unlock their Registered Trigenics Practitioner® (RTP®) demonstration certificate in My Certifications. Eligible candidates can also submit an enquiry to upgrade their designation at an in-person course at a steep candidate discount.',
    relatedLinks: [
      { label: 'My Certifications', to: '/certifications' },
      { label: 'Upgrade Your Designation', to: '/certifications/upgrade' },
    ],
    isDemo: true,
  },
  {
    id: 'ann-academy-network',
    title: 'Expanding the Global Centers of Excellence Network',
    category: 'Academy News',
    date: 'Apr 10, 2025',
    summary:
      'Discover how our Worldwide Trigenist Locator connects practitioners and learners across regions.',
    fullMessage:
      'Sample announcement: Trigenics® Academy continues to build tools that connect practitioners worldwide. Use the Centers of Excellence directory and Worldwide Trigenist Locator to explore sample regional profiles and test search capabilities ahead of official directory integration.',
    relatedLinks: [
      { label: 'Centers of Excellence', to: '/community/centers' },
      { label: 'Worldwide Locator', to: '/community/locator' },
    ],
    isDemo: true,
  },
  {
    id: 'ann-live-symposium',
    title: 'Upcoming Sports Neurology Clinical Symposium (Demo)',
    category: 'Events',
    date: 'Apr 04, 2025',
    summary:
      'Save the date for upcoming live practitioner discussions on neuromuscular assessment and athletic recovery.',
    fullMessage:
      'Sample announcement: Join fellow practitioners and educators for an upcoming clinical discussion covering neuromuscular assessment workflows and real-world case reflections. Details and registration links will be shared here once finalized.',
    relatedLinks: [{ label: 'Explore Courses', to: '/learning' }],
    isDemo: true,
  },
  {
    id: 'ann-study-policy',
    title: 'Self-Paced Distance Learning Reminder',
    category: 'Important Notices',
    date: 'Mar 28, 2025',
    summary:
      'Study your sent course materials on your own schedule—no fixed deadlines or mandatory daily timetables.',
    fullMessage:
      'Sample announcement: Trigenics® distance-learning programs are designed for working clinicians and trainers. Study your sent materials independently at your own pace and take the online examination whenever you feel sufficiently prepared.',
    relatedLinks: [{ label: 'Go to Learning', to: '/learning' }],
    isDemo: true,
  },
]
