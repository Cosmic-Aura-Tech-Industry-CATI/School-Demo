export const STUDENT_PROFILE = {
  name: 'Ananya Thomas',
  classSection: 'Class XII – A',
  rollNo: 'MJ-2025-XIIA-104',
  stream: 'Science (PCM + Biology)',
  avatar: '/images/student-ananya.jpg',
}

export const ATTENDANCE_DATA = {
  percentage: 96,
  presentDays: 144,
  absentDays: 6,
  totalDays: 150,
  monthlyBreakdown: [
    { month: 'October', present: 24, total: 25 },
    { month: 'November', present: 23, total: 24 },
    { month: 'December', present: 20, total: 21 },
    { month: 'January', present: 21, total: 22 },
  ],
}

export const TIMETABLE_WEEKS = [
  {
    range: 'Jan 27 – Feb 2, 2025',
    days: [
      { day: 'Mon', date: 'Jan 27' },
      { day: 'Tue', date: 'Jan 28' },
      { day: 'Wed', date: 'Jan 29' },
      { day: 'Thu', date: 'Jan 30' },
      { day: 'Fri', date: 'Jan 31' },
    ],
    rows: [
      {
        time: '08:00 – 08:45',
        subjects: ['Physics', 'Mathematics', 'Physics', 'English', 'Biology'],
      },
      {
        time: '08:45 – 09:30',
        subjects: ['Mathematics', 'Physics', 'English', 'Mathematics', 'Computer Sc.'],
      },
      {
        time: '09:45 – 10:30',
        subjects: ['English', 'Biology', 'Mathematics', 'Physics', 'English'],
      },
      {
        time: '10:30 – 11:15',
        subjects: ['Biology', 'English', 'Computer Sc.', 'Biology', 'Mathematics'],
      },
      {
        time: '11:30 – 12:15',
        subjects: ['Computer Sc.', 'Computer Sc.', 'Biology', 'Mathematics', 'Physics'],
      },
    ],
  },
  {
    range: 'Feb 3 – Feb 9, 2025',
    days: [
      { day: 'Mon', date: 'Feb 3' },
      { day: 'Tue', date: 'Feb 4' },
      { day: 'Wed', date: 'Feb 5' },
      { day: 'Thu', date: 'Feb 6' },
      { day: 'Fri', date: 'Feb 7' },
    ],
    rows: [
      {
        time: '08:00 – 08:45',
        subjects: ['Mathematics', 'Physics', 'English', 'Physics', 'Computer Sc.'],
      },
      {
        time: '08:45 – 09:30',
        subjects: ['Physics', 'Biology', 'Mathematics', 'Computer Sc.', 'English'],
      },
      {
        time: '09:45 – 10:30',
        subjects: ['Computer Sc.', 'English', 'Physics', 'Mathematics', 'Biology'],
      },
      {
        time: '10:30 – 11:15',
        subjects: ['English', 'Mathematics', 'Biology', 'English', 'Physics'],
      },
      {
        time: '11:30 – 12:15',
        subjects: ['Biology', 'Computer Sc.', 'Sports Meet', 'Biology', 'Mathematics'],
      },
    ],
  },
]

export const PORTAL_ASSIGNMENTS = [
  {
    id: 1,
    title: 'Numericals – Electric Charges',
    subject: 'Physics',
    due: 'Jan 29, 2025',
    status: 'Pending',
    details: 'Solve NCERT Chapter 1 exercises 1.12 to 1.24 in the physics practical register.',
  },
  {
    id: 2,
    title: 'Essay: Role of Youth in Nation Building',
    subject: 'English',
    due: 'Jan 30, 2025',
    status: 'Pending',
    details: 'Write 450–500 words focusing on civic responsibility, innovation, and compassion.',
  },
  {
    id: 3,
    title: 'Worksheet – Integration (Set B)',
    subject: 'Mathematics',
    due: 'Feb 01, 2025',
    status: 'Pending',
    details: 'Complete indefinite and definite integral substitution problems 1–18.',
  },
]

export const PORTAL_NOTICES = [
  {
    id: 1,
    title: 'Annual Day Registration – Open Now',
    date: 'Jan 20, 2025',
    body: 'Students participating in choir, classical dance, or theatre may register with house captains by Jan 24.',
  },
  {
    id: 2,
    title: 'Pre-Board Examination Schedule Released',
    date: 'Jan 18, 2025',
    body: 'Class XII Pre-Board II practicals begin Feb 10 followed by theory papers from Feb 17.',
  },
  {
    id: 3,
    title: 'Science Exhibition – Registrations by Jan 25',
    date: 'Jan 16, 2025',
    body: 'Submit working model abstracts in teams of two to the Physics & Innovation Lab.',
  },
]

export const PORTAL_EVENTS = [
  {
    id: 1,
    day: '26',
    month: 'Jan',
    title: 'Republic Day Celebration',
    venue: 'School Auditorium',
    time: '8:15 AM – 10:30 AM',
  },
  {
    id: 2,
    day: '14',
    month: 'Feb',
    title: 'Science Exhibition',
    venue: 'School Campus',
    time: '9:30 AM – 2:30 PM',
  },
]
