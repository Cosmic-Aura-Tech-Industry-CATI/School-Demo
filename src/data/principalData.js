export const PRINCIPAL_PROFILE = {
  name: 'Dr. R. Sharma',
  role: 'Principal',
  empId: 'MJ-PRI-2025-001',
  department: 'Office of the Principal',
  email: 'principal@maryjesusschool.edu.in',
  phone: '+91 484 240 1100',
  officeRoom: 'Administrative Block – Room 101',
  avatar: '',
}

export const ACADEMIC_TREND_SERIES = [
  { month: 'Jul', current: 78, previous: 71 },
  { month: 'Aug', current: 83, previous: 75 },
  { month: 'Sep', current: 82, previous: 74 },
  { month: 'Oct', current: 87, previous: 80 },
  { month: 'Nov', current: 91, previous: 84 },
]

// Base school counts beyond featured directory rows keep KPI realistic while reflecting live add/remove changes
export const PRINCIPAL_BASE_COUNTS = {
  additionalStudents: 836,
  additionalStaff: 62,
}

export const INITIAL_STAFF_DIRECTORY = [
  {
    id: 'stf-1',
    empId: 'MJ-EMP-2025-042',
    name: 'Mr. Amrit Awasthi',
    department: 'Mathematics',
    role: 'Senior Faculty & Academic Admin',
    status: 'Active',
    attendanceRate: 96,
  },
  {
    id: 'stf-2',
    empId: 'MJ-EMP-2025-019',
    name: 'Ms. Elsa Thomas',
    department: 'Physics & Lab',
    role: 'Head of Science',
    status: 'Active',
    attendanceRate: 98,
  },
  {
    id: 'stf-3',
    empId: 'MJ-EMP-2025-024',
    name: 'Mr. Rajesh Nair',
    department: 'English',
    role: 'Senior PGT English',
    status: 'Active',
    attendanceRate: 97,
  },
  {
    id: 'stf-4',
    empId: 'MJ-EMP-2025-031',
    name: 'Ms. Priya Verma',
    department: 'Computer Science',
    role: 'Lab Coordinator',
    status: 'Active',
    attendanceRate: 99,
  },
  {
    id: 'stf-5',
    empId: 'MJ-EMP-2025-038',
    name: 'Mr. Arvind Menon',
    department: 'Commerce',
    role: 'PGT Accountancy',
    status: 'On Leave',
    attendanceRate: 94,
  },
  {
    id: 'stf-6',
    empId: 'MJ-EMP-2025-045',
    name: 'Ms. Kavita Iyer',
    department: 'Sports & Co-Curricular',
    role: 'Physical Director',
    status: 'Active',
    attendanceRate: 98,
  },
]

export const INITIAL_STUDENT_RECORDS = [
  {
    id: 'stu-104',
    rollNo: 'MJ-2025-XIIA-104',
    name: 'Ananya Thomas',
    classSection: 'Class XII – A',
    attendance: 96,
    performance: '94%',
    status: 'Good Standing',
  },
  {
    id: 'stu-101',
    rollNo: 'MJ-2025-XA-101',
    name: 'Aarav Verma',
    classSection: 'Class X – A',
    attendance: 98,
    performance: '91%',
    status: 'Good Standing',
  },
  {
    id: 'stu-102',
    rollNo: 'MJ-2025-XA-102',
    name: 'Diya Nair',
    classSection: 'Class X – A',
    attendance: 95,
    performance: '89%',
    status: 'Good Standing',
  },
  {
    id: 'stu-201',
    rollNo: 'MJ-2025-XB-201',
    name: 'Kabir Sharma',
    classSection: 'Class X – B',
    attendance: 92,
    performance: '86%',
    status: 'Review Advised',
  },
  {
    id: 'stu-301',
    rollNo: 'MJ-2025-IXA-301',
    name: 'Aditya Joseph',
    classSection: 'Class IX – A',
    attendance: 97,
    performance: '90%',
    status: 'Good Standing',
  },
  {
    id: 'stu-501',
    rollNo: 'MJ-2025-XIA-501',
    name: 'Arjun Mathew',
    classSection: 'Class XI – A',
    attendance: 94,
    performance: '88%',
    status: 'Good Standing',
  },
]

export const INITIAL_APPROVALS = [
  { id: 'apr-1', title: 'Annual Sports Meet Budget Sanction', requester: 'Ms. Kavita Iyer', category: 'Events', date: '26 Feb 2026', status: 'Pending' },
  { id: 'apr-2', title: 'Chemistry Lab Reagent Restock Indent', requester: 'Ms. Elsa Thomas', category: 'Procurement', date: '25 Feb 2026', status: 'Pending' },
  { id: 'apr-3', title: 'Faculty Leave Request (2 Days – Medical)', requester: 'Mr. Arvind Menon', category: 'HR & Leave', date: '25 Feb 2026', status: 'Pending' },
  { id: 'apr-4', title: 'Class X Olympiad Exposure Trip Permission', requester: 'Mr. Amrit Awasthi', category: 'Academic', date: '24 Feb 2026', status: 'Pending' },
  { id: 'apr-5', title: 'Smart Classroom Projector Maintenance', requester: 'Ms. Priya Verma', category: 'Infrastructure', date: '24 Feb 2026', status: 'Pending' },
  { id: 'apr-6', title: 'Transfer Certificate Sign-off (#TC-2026-18)', requester: 'Admin Office', category: 'Student Records', date: '23 Feb 2026', status: 'Pending' },
  { id: 'apr-7', title: 'Merit Scholarship Fee Waiver – Batch XII', requester: 'Accounts Desk', category: 'Finance', date: '22 Feb 2026', status: 'Pending' },
  { id: 'apr-8', title: 'CBSE Practical Examiner Invigilator Panel', requester: 'Examination Cell', category: 'Examination', date: '22 Feb 2026', status: 'Pending' },
  { id: 'apr-9', title: 'School Bus Route 4 Evening Deviation', requester: 'Transport Desk', category: 'Transport', date: '21 Feb 2026', status: 'Pending' },
  { id: 'apr-10', title: 'Library Reference Books Acquisition List', requester: 'Central Library', category: 'Academic', date: '20 Feb 2026', status: 'Pending' },
  { id: 'apr-11', title: 'Inter-School Debate Delegation Approval', requester: 'Mr. Rajesh Nair', category: 'Events', date: '19 Feb 2026', status: 'Pending' },
  { id: 'apr-12', title: 'Summer Uniform Vendor Compliance Audit', requester: 'Admin Office', category: 'Operations', date: '18 Feb 2026', status: 'Pending' },
]

export const PRINCIPAL_EVENTS_EXTRA = {
  id: 3,
  day: '05',
  month: 'Mar',
  title: 'Annual Science Exhibition',
  venue: 'School Grounds',
  time: '09:00 AM',
}
