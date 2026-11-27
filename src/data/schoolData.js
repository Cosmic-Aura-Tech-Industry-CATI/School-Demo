export const NAV_ITEMS = [
  { label: 'Home', href: '#home', active: true },
  {
    label: 'About Us',
    href: '#about-us',
    dropdown: [
      { label: 'About Our School', href: '#about-us' },
      { label: 'Our Legacy & History', href: '#legacy' },
      { label: "Principal's Message", href: '#principal-message' },
    ],
  },
  {
    label: 'Academics',
    href: '#academics',
    dropdown: [
      { label: 'Curriculum & Classes', href: '#curriculum' },
      { label: 'Senior Secondary Streams', href: '#streams' },
      { label: 'Academic Milestones', href: '#milestones' },
    ],
  },
  { label: 'Admissions', href: '#admissions' },
  {
    label: 'Facilities',
    href: '#facilities',
    dropdown: [
      { label: 'Library & Laboratories', href: '#facilities' },
      { label: 'Sports & Auditorium', href: '#facilities' },
      { label: 'Transport, Medical & Safety', href: '#facilities' },
    ],
  },
  {
    label: 'Student Life',
    href: '#student-life',
    dropdown: [
      { label: 'Clubs & Co-curriculars', href: '#clubs' },
      { label: 'House System & Spirit', href: '#houses' },
      { label: 'Annual Highlights', href: '#student-life' },
    ],
  },
  { label: 'Gallery', href: '#gallery' },
  { label: 'News & Events', href: '#news-events' },
  { label: 'Contact', href: '#contact-us' },
]

export const HERO_SLIDES = [
  {
    id: 'campus',
    num: '01',
    image: '/images/hero-campus.jpg',
    kicker: 'WELCOME TO',
    titleLine1: 'Mary Jesus',
    titleLine2: 'Senior Secondary School',
    pillars: ['Nurturing Knowledge', 'Building Character', 'Inspiring Excellence'],
    badge: 'Main Academic Campus',
  },
  {
    id: 'academics',
    num: '02',
    image: '/images/hero-academics.jpg',
    kicker: 'ACADEMIC EXCELLENCE',
    titleLine1: 'Inspiring Minds,',
    titleLine2: 'Shaping Brighter Futures',
    pillars: ['Smart Classrooms', 'Modern Science Labs', 'Dedicated Faculty'],
    badge: 'Smart Learning Spaces',
  },
  {
    id: 'sports',
    num: '03',
    image: '/images/hero-sports.jpg',
    kicker: 'HOLISTIC GROWTH',
    titleLine1: 'Rooted in Values,',
    titleLine2: 'Thriving Every Day',
    pillars: ['Sports & Athletics', 'Creative Expression', 'Lifelong Leadership'],
    badge: 'Sports & Campus Life',
  },
]

export const FEATURE_PILLARS = [
  { id: 'quality', label: 'Quality Education', icon: 'GraduationCap' },
  { id: 'faculty', label: 'Experienced Faculty', icon: 'Users' },
  { id: 'facilities', label: 'Modern Facilities', icon: 'BookOpen' },
  { id: 'holistic', label: 'Holistic Development', icon: 'Sprout' },
  { id: 'sports', label: 'Sports & Activities', icon: 'Trophy' },
]

export const LATEST_NOTICES = [
  {
    id: 1,
    day: '28',
    month: 'Jan',
    title: 'Summer Term Examination Schedule',
    category: 'Examinations',
    summary:
      'Detailed subject-wise timetable for Classes I to XII is now published and accessible through the Student & Employee Portal.',
  },
  {
    id: 2,
    day: '24',
    month: 'Jan',
    title: 'Admission Process for 2025–26',
    category: 'Admissions',
    summary:
      'Registration forms for Nursery through Class XI (Science, Commerce & Humanities) are open online and at the school office.',
  },
  {
    id: 3,
    day: '20',
    month: 'Jan',
    title: 'Parent–Teacher Meeting (PTM)',
    category: 'Parents',
    summary:
      'Parents are invited to attend the academic progress review between 9:00 AM and 1:00 PM in their ward’s classroom.',
  },
]

export const UPCOMING_EVENTS = [
  {
    id: 1,
    day: '05',
    month: 'Feb',
    title: 'Annual Sports Meet',
    time: '8:30 AM – 3:30 PM',
    venue: 'Main Athletic Ground',
    description:
      'Track and field finals, inter-house march-past parade, and championship prize distribution.',
  },
  {
    id: 2,
    day: '14',
    month: 'Feb',
    title: 'School Foundation Day',
    time: '9:30 AM – 12:30 PM',
    venue: 'School Auditorium',
    description:
      'Thanksgiving prayer assembly, academic honour roll awards, and commemorative address.',
  },
  {
    id: 3,
    day: '28',
    month: 'Feb',
    title: 'Inter-House Cultural Fest',
    time: '10:00 AM – 4:00 PM',
    venue: 'Centenary Open Stage',
    description:
      'Choral music, folk and classical dance, drama, and fine arts showcase across all houses.',
  },
]

export const ESSENTIAL_STATS = [
  { value: 35, suffix: '+', label: 'Years of Heritage' },
  { value: 2400, suffix: '+', label: 'Students Enrolled' },
  { value: 115, suffix: '+', label: 'Qualified Educators' },
  { value: 100, suffix: '%', label: 'Board Pass Record' },
]

export const ACADEMIC_STREAMS = [
  {
    grades: 'Nursery – Class V',
    title: 'Foundational & Primary',
    summary:
      'Activity-based literacy, foundational numeracy, storytelling, and value education in warm, bright classrooms.',
  },
  {
    grades: 'Classes VI – VIII',
    title: 'Middle School Wing',
    summary:
      'Strong conceptual grounding in sciences, mathematics, languages, coding, and co-curricular discovery.',
  },
  {
    grades: 'Classes IX – XII',
    title: 'Senior Secondary',
    summary:
      'Focused board and career preparation across Science, Commerce, and Humanities with fully equipped laboratories.',
  },
]

export const GALLERY_SLIDES = [
  {
    id: 'g1',
    category: 'Campus',
    title: 'Main Academic Building',
    caption: 'Our stately campus facade, columned portico, and green front lawns.',
    image: '/images/hero-campus.jpg',
  },
  {
    id: 'g2',
    category: 'Academics',
    title: 'Smart Classrooms & Science Labs',
    caption: 'Interactive digital learning paired with hands-on laboratory discovery.',
    image: '/images/hero-academics.jpg',
  },
  {
    id: 'g3',
    category: 'Campus',
    title: 'Sacred Courtyard Garden',
    caption: 'A peaceful sanctuary inspiring compassion, gratitude, and reflection.',
    image: '/images/about-statue.jpg',
  },
  {
    id: 'g4',
    category: 'Sports',
    title: 'Track & Outdoor Sports Complex',
    caption: 'Expansive athletic grounds nurturing teamwork and resilience.',
    image: '/images/hero-sports.jpg',
  },
  {
    id: 'g5',
    category: 'Library',
    title: 'Central Reference Library',
    caption: 'Sunlit study hall stocked with reference volumes and literature.',
    image: '/images/hero-library.jpg',
  },
]
