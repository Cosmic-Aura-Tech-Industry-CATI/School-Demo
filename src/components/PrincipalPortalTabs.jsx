import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Check,
  CheckCircle2,
  XCircle,
  Download,
  Save,
  RotateCcw,
  Camera,
  User,
  BookOpen,
} from 'lucide-react'
import { ACADEMIC_TREND_SERIES } from '../data/principalData'
import {
  readUploadedFile,
  formatShortDate,
} from '../data/portalStore'

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-white text-sm text-[#0c234b] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0c234b]/20'

function TabHeader({ title, subtitle, actions, onBackDashboard }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#0c234b]/10">
      <div>
        <h2 className="font-serif text-2xl font-bold text-[#0c234b]">{title}</h2>
        {subtitle && (
          <p className="text-xs text-[#50668b] mt-0.5">{subtitle}</p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {actions}
        <button
          type="button"
          onClick={onBackDashboard}
          className="px-4 py-1.5 rounded-full border border-[#0c234b]/25 bg-white/75 text-xs font-semibold text-[#0c234b] hover:bg-[#0c234b] hover:text-white transition-colors cursor-pointer"
        >
          Dashboard
        </button>
      </div>
    </div>
  )
}

function ConfirmDeleteButton({ onConfirm, label = 'Delete' }) {
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    if (!confirming) return
    const t = setTimeout(() => setConfirming(false), 3000)
    return () => clearTimeout(t)
  }, [confirming])

  if (confirming) {
    return (
      <button
        type="button"
        onClick={() => {
          setConfirming(false)
          onConfirm()
        }}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold hover:bg-rose-700 cursor-pointer"
      >
        <Check className="w-3 h-3" />
        Confirm
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-rose-600 hover:bg-rose-50 text-[11px] font-semibold cursor-pointer"
    >
      <Trash2 className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  )
}

/* -------------------------------------------------------------------------- */
/*                       REUSABLE ACADEMIC LINE CHART                         */
/* -------------------------------------------------------------------------- */

export function AcademicPerformanceChart({ compact = false }) {
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const w = 540
  const h = compact ? 185 : 230
  const padL = 34
  const padR = 20
  const padT = 18
  const padB = 28
  const innerW = w - padL - padR
  const innerH = h - padT - padB

  const yTicks = [60, 70, 80, 90, 100]
  const xFor = (i) =>
    padL + (i / Math.max(1, ACADEMIC_TREND_SERIES.length - 1)) * innerW
  const yFor = (val) => padT + ((100 - val) / 40) * innerH

  const currentPts = ACADEMIC_TREND_SERIES.map((d, i) => `${xFor(i)},${yFor(d.current)}`).join(' ')
  const prevPts = ACADEMIC_TREND_SERIES.map((d, i) => `${xFor(i)},${yFor(d.previous)}`).join(' ')
  const areaPath = `M ${xFor(0)},${yFor(ACADEMIC_TREND_SERIES[0].current)} ${ACADEMIC_TREND_SERIES.map((d, i) => `L ${xFor(i)},${yFor(d.current)}`).join(' ')} L ${xFor(ACADEMIC_TREND_SERIES.length - 1)},${h - padB} L ${xFor(0)},${h - padB} Z`

  return (
    <div>
      <div className="flex flex-wrap items-center justify-end gap-4 text-xs font-semibold mb-1.5">
        <span className="inline-flex items-center gap-1.5 text-[#143772]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#19499d]" />
          Overall Performance
        </span>
        <span className="inline-flex items-center gap-1.5 text-[#50668b]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#e6a62e]" />
          Previous Term
        </span>
      </div>

      <div className="relative">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto overflow-visible">
          <defs>
            <linearGradient id="principalChartArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1d56b8" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#1d56b8" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {yTicks.map((tick) => {
            const y = yFor(tick)
            return (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={y}
                  x2={w - padR}
                  y2={y}
                  stroke="rgba(12,35,75,0.09)"
                  strokeWidth="1"
                />
                <text
                  x={padL - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fontSize="11"
                  fill="#50668b"
                  fontWeight="600"
                >
                  {tick}
                </text>
              </g>
            )
          })}

          {ACADEMIC_TREND_SERIES.map((d, i) => (
            <line
              key={d.month}
              x1={xFor(i)}
              y1={padT}
              x2={xFor(i)}
              y2={h - padB}
              stroke="rgba(12,35,75,0.06)"
              strokeWidth="1"
            />
          ))}

          <path d={areaPath} fill="url(#principalChartArea)" />

          <polyline
            fill="none"
            stroke="#e6a62e"
            strokeWidth="2.2"
            strokeDasharray="4 4"
            points={prevPts}
          />
          <polyline
            fill="none"
            stroke="#19499d"
            strokeWidth="2.8"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={currentPts}
          />

          {ACADEMIC_TREND_SERIES.map((d, i) => {
            const cx = xFor(i)
            const cyCur = yFor(d.current)
            const cyPrev = yFor(d.previous)
            const isHot = hoveredIdx === i
            return (
              <g
                key={d.month}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <circle cx={cx} cy={cyPrev} r={isHot ? 4.5 : 3.5} fill="#e6a62e" stroke="#fff" strokeWidth="1.5" />
                <circle cx={cx} cy={cyCur} r={isHot ? 5.5 : 4.2} fill="#19499d" stroke="#fff" strokeWidth="1.8" />
                <text
                  x={cx}
                  y={h - 6}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#384d70"
                  fontWeight="700"
                >
                  {d.month}
                </text>
                {isHot && (
                  <g transform={`translate(${Math.min(w - 115, Math.max(padL, cx - 48))}, ${Math.max(2, cyCur - 38)})`}>
                    <rect width="98" height="26" rx="7" fill="#0c234b" />
                    <text x="49" y="16.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
                      {d.month}: {d.current}% vs {d.previous}%
                    </text>
                  </g>
                )}
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*                         1. ACADEMIC OVERVIEW TAB                           */
/* -------------------------------------------------------------------------- */

export function AcademicOverviewTab({ classes, assignments, onBackDashboard }) {
  return (
    <motion.div
      key="academic"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="portal-glass-card rounded-2xl p-5 sm:p-7 space-y-6"
    >
      <TabHeader
        title="School Academic Overview"
        subtitle="Term-over-term academic progression and active section metrics across CBSE batches"
        onBackDashboard={onBackDashboard}
      />

      <div className="rounded-2xl bg-white/60 border border-white p-4 sm:p-6">
        <h3 className="font-serif text-lg font-bold text-[#0c234b] mb-2">
          Overall Assessment Trend (Jul – Nov)
        </h3>
        <AcademicPerformanceChart />
      </div>

      <div>
        <h3 className="font-serif text-lg font-bold text-[#0c234b] mb-3">
          Section-Wise Academic Snapshot ({classes.length} Active Sections)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {classes.map((cls) => {
            const clsAssignments = assignments.filter(
              (a) => a.classId === cls.id || a.classId === 'all'
            )
            return (
              <div
                key={cls.id}
                className="rounded-2xl bg-white/60 border border-white p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-sm text-[#0c234b]">
                      {cls.name}
                    </h4>
                    <p className="text-xs text-[#50668b]">
                      {cls.subject} &bull; {cls.room}
                    </p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#e9f1fc] text-[#143772] text-[11px] font-bold">
                    {cls.students} Students
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-xs text-[#384d70]">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-[#d9971f]" />
                    Assignments: {clsAssignments.length}
                  </span>
                  <span className="font-bold text-emerald-700">On Track</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                           2. STAFF MANAGEMENT TAB                          */
/* -------------------------------------------------------------------------- */

export function StaffManagementTab({
  staffList,
  facultyProfile,
  onAddStaff,
  onUpdateStaff,
  onDeleteStaff,
  onBackDashboard,
}) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [draft, setDraft] = useState({
    name: '',
    empId: '',
    department: 'Mathematics',
    role: 'PGT Faculty',
    status: 'Active',
    attendanceRate: 96,
  })

  // Keep Senior Faculty record synced with live updates from Employee Portal
  const syncedStaff = staffList.map((s) =>
    s.empId === facultyProfile.empId
      ? {
          ...s,
          name: facultyProfile.name,
          role: facultyProfile.role,
          department: facultyProfile.department.replace(/^Department of\s+/i, ''),
        }
      : s
  )

  const openCreate = () => {
    setEditingId(null)
    setDraft({
      name: '',
      empId: `MJ-EMP-2026-${Math.floor(100 + Math.random() * 899)}`,
      department: 'Science',
      role: 'PGT Faculty',
      status: 'Active',
      attendanceRate: 97,
    })
    setFormOpen(true)
  }

  const openEdit = (stf) => {
    setEditingId(stf.id)
    setDraft({
      name: stf.name,
      empId: stf.empId,
      department: stf.department,
      role: stf.role,
      status: stf.status,
      attendanceRate: stf.attendanceRate,
    })
    setFormOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!draft.name.trim()) return
    const payload = {
      ...draft,
      name: draft.name.trim(),
      department: draft.department.trim(),
      role: draft.role.trim(),
      attendanceRate: Number(draft.attendanceRate) || 95,
    }
    if (editingId) {
      onUpdateStaff(editingId, payload)
    } else {
      onAddStaff(payload)
    }
    setFormOpen(false)
    setEditingId(null)
  }

  const visible = syncedStaff.filter((s) => {
    const matchStatus = statusFilter === 'All' || s.status === statusFilter
    const q = search.trim().toLowerCase()
    const matchQ =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.department.toLowerCase().includes(q) ||
      s.empId.toLowerCase().includes(q)
    return matchStatus && matchQ
  })

  return (
    <motion.div
      key="staff"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="portal-glass-card rounded-2xl p-5 sm:p-7 space-y-5"
    >
      <TabHeader
        title="Staff Directory & Management"
        subtitle="Add, update, or remove faculty members — updates Total Staff count on Principal Dashboard"
        onBackDashboard={onBackDashboard}
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="shimmer-sweep inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0c234b] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#f2c253]" />
            Add Staff
          </button>
        }
      />

      <AnimatePresence>
        {formOpen && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white/80 border border-[#f2c253]/60 p-4 space-y-3 overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <input
                type="text"
                required
                placeholder="Staff Full Name *"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className={INPUT_CLASS}
              />
              <input
                type="text"
                required
                placeholder="Department *"
                value={draft.department}
                onChange={(e) =>
                  setDraft({ ...draft, department: e.target.value })
                }
                className={INPUT_CLASS}
              />
              <input
                type="text"
                required
                placeholder="Role / Designation *"
                value={draft.role}
                onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                className={INPUT_CLASS}
              />
              <select
                value={draft.status}
                onChange={(e) => setDraft({ ...draft, status: e.target.value })}
                className={INPUT_CLASS}
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0c234b] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#0c234b] text-white text-xs font-bold cursor-pointer"
              >
                {editingId ? 'Save Staff' : 'Enroll Staff'}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#50668b] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search staff name, ID, or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/75 border border-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0c234b]/20"
          />
        </div>
        <div className="flex items-center gap-2">
          {['All', 'Active', 'On Leave'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#0c234b] text-white'
                  : 'bg-white/75 text-[#28426f] border border-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        {visible.map((s) => (
          <div
            key={s.id}
            className="rounded-2xl bg-white/60 border border-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-[#b87b12] tabular-nums">
                  {s.empId}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#e9f1fc] text-[#143772] text-[11px] font-bold">
                  {s.department}
                </span>
              </div>
              <h3 className="font-bold text-sm sm:text-base text-[#0c234b] mt-0.5">
                {s.name}
              </h3>
              <p className="text-xs text-[#50668b]">
                {s.role} &bull; Attendance {s.attendanceRate}%
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  s.status === 'Active'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {s.status}
              </span>
              <button
                type="button"
                onClick={() => openEdit(s)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[#173a73] hover:bg-[#e9f1fc] text-[11px] font-semibold cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit
              </button>
              <ConfirmDeleteButton onConfirm={() => onDeleteStaff(s.id)} />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                           3. STUDENT RECORDS TAB                           */
/* -------------------------------------------------------------------------- */

export function StudentRecordsTab({
  students,
  attendanceLogs,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent,
  onBackDashboard,
}) {
  const [search, setSearch] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [draft, setDraft] = useState({
    name: '',
    rollNo: '',
    classSection: 'Class X – A',
    attendance: 95,
    performance: '88%',
    status: 'Good Standing',
  })

  const class12Log = (attendanceLogs || []).find((l) => l.classId === 'cls-12a')

  const openCreate = () => {
    setEditingId(null)
    setDraft({
      name: '',
      rollNo: `MJ-2026-${Math.floor(100 + Math.random() * 899)}`,
      classSection: 'Class X – A',
      attendance: 96,
      performance: '90%',
      status: 'Good Standing',
    })
    setFormOpen(true)
  }

  const openEdit = (stu) => {
    setEditingId(stu.id)
    setDraft({
      name: stu.name,
      rollNo: stu.rollNo,
      classSection: stu.classSection,
      attendance: stu.attendance,
      performance: stu.performance,
      status: stu.status,
    })
    setFormOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!draft.name.trim()) return
    const payload = {
      ...draft,
      name: draft.name.trim(),
      rollNo: draft.rollNo.trim(),
      attendance: Number(draft.attendance) || 90,
    }
    if (editingId) {
      onUpdateStudent(editingId, payload)
    } else {
      onAddStudent(payload)
    }
    setFormOpen(false)
    setEditingId(null)
  }

  const visible = students
    .map((s) => {
      if (s.id === 'stu-104' && class12Log?.ananyaStatus) {
        const nextPct =
          class12Log.ananyaStatus === 'Present'
            ? Math.min(100, Math.round((145 / 151) * 100))
            : Math.round((144 / 151) * 100)
        return { ...s, attendance: nextPct }
      }
      return s
    })
    .filter((s) => {
      const q = search.trim().toLowerCase()
      return (
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.classSection.toLowerCase().includes(q) ||
        s.rollNo.toLowerCase().includes(q)
      )
    })

  return (
    <motion.div
      key="students"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="portal-glass-card rounded-2xl p-5 sm:p-7 space-y-5"
    >
      <TabHeader
        title="Student Records & Academic Standing"
        subtitle="Monitor student performance and enrollment — synced with Total Students metric"
        onBackDashboard={onBackDashboard}
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="shimmer-sweep inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0c234b] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#f2c253]" />
            Add Student Record
          </button>
        }
      />

      <AnimatePresence>
        {formOpen && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white/80 border border-[#f2c253]/60 p-4 space-y-3 overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <input
                type="text"
                required
                placeholder="Student Name *"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className={INPUT_CLASS}
              />
              <input
                type="text"
                required
                placeholder="Class & Section *"
                value={draft.classSection}
                onChange={(e) =>
                  setDraft({ ...draft, classSection: e.target.value })
                }
                className={INPUT_CLASS}
              />
              <input
                type="text"
                required
                placeholder="Roll / Admission ID *"
                value={draft.rollNo}
                onChange={(e) =>
                  setDraft({ ...draft, rollNo: e.target.value })
                }
                className={INPUT_CLASS}
              />
              <select
                value={draft.status}
                onChange={(e) => setDraft({ ...draft, status: e.target.value })}
                className={INPUT_CLASS}
              >
                <option value="Good Standing">Good Standing</option>
                <option value="Review Advised">Review Advised</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0c234b] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#0c234b] text-white text-xs font-bold cursor-pointer"
              >
                {editingId ? 'Save Record' : 'Add Record'}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-[#50668b] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search student name, roll number, or class..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/75 border border-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0c234b]/20"
        />
      </div>

      <div className="space-y-2.5">
        {visible.map((stu) => (
          <div
            key={stu.id}
            className="rounded-2xl bg-white/60 border border-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-[#b87b12] tabular-nums">
                  {stu.rollNo}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#e9f1fc] text-[#143772] text-[11px] font-bold">
                  {stu.classSection}
                </span>
              </div>
              <h3 className="font-bold text-sm sm:text-base text-[#0c234b] mt-0.5">
                {stu.name}
              </h3>
              <p className="text-xs text-[#50668b]">
                Attendance {stu.attendance}% &bull; Academic Score{' '}
                {stu.performance}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  stu.status === 'Good Standing'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {stu.status}
              </span>
              <button
                type="button"
                onClick={() => openEdit(stu)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[#173a73] hover:bg-[#e9f1fc] text-[11px] font-semibold cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit
              </button>
              <ConfirmDeleteButton onConfirm={() => onDeleteStudent(stu.id)} />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                       4. REPORTS & APPROVALS QUEUE TAB                     */
/* -------------------------------------------------------------------------- */

export function ReportsAndApprovalsTab({
  approvals,
  totalStudents,
  totalStaff,
  attendanceRate,
  onProcessApproval,
  onExportReport,
  onBackDashboard,
}) {
  const [filter, setFilter] = useState('Pending')
  const visible =
    filter === 'All'
      ? approvals
      : approvals.filter((a) => a.status === filter)

  const pendingCount = approvals.filter((a) => a.status === 'Pending').length

  return (
    <motion.div
      key="reports"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="portal-glass-card rounded-2xl p-5 sm:p-7 space-y-5"
    >
      <TabHeader
        title="Executive Reports & Pending Approvals"
        subtitle="Review institutional approvals and download consolidated school summary"
        onBackDashboard={onBackDashboard}
        actions={
          <button
            type="button"
            onClick={onExportReport}
            className="shimmer-sweep inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0c234b] text-white text-xs font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#f2c253]" />
            Export Summary CSV
          </button>
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          ['Total Students', totalStudents],
          ['Total Staff', totalStaff],
          ['Attendance Rate', `${attendanceRate}%`],
          ['Pending Approvals', pendingCount],
        ].map(([k, v]) => (
          <div
            key={k}
            className="rounded-xl bg-white/65 border border-white p-3.5 text-center"
          >
            <div className="font-serif text-xl font-bold text-[#0c234b] tabular-nums">
              {v}
            </div>
            <div className="text-[11px] font-semibold text-[#50668b] mt-0.5">
              {k}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {['Pending', 'Approved', 'Declined', 'All'].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
              filter === f
                ? 'bg-[#0c234b] text-white'
                : 'bg-white/75 text-[#28426f] border border-white'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-2.5">
        {visible.length === 0 ? (
          <div className="rounded-2xl bg-white/55 border border-white p-7 text-center text-sm font-semibold text-[#50668b]">
            No items in &ldquo;{filter}&rdquo; queue.
          </div>
        ) : (
          visible.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white/60 border border-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#e9f1fc] text-[#143772] text-[11px] font-bold">
                    {item.category}
                  </span>
                  <span className="text-[11px] text-[#50668b]">
                    {item.date} &bull; Requested by {item.requester}
                  </span>
                </div>
                <h3 className="font-bold text-sm sm:text-base text-[#0c234b] mt-1">
                  {item.title}
                </h3>
              </div>

              {item.status === 'Pending' ? (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onProcessApproval(item.id, 'Approved')}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => onProcessApproval(item.id, 'Declined')}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold hover:bg-rose-100 cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Decline
                  </button>
                </div>
              ) : (
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                    item.status === 'Approved'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-rose-100 text-rose-700'
                  }`}
                >
                  {item.status}
                </span>
              )}
            </div>
          ))
        )}
      </div>
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                       5. ANNOUNCEMENTS & EVENTS TAB                        */
/* -------------------------------------------------------------------------- */

export function AnnouncementsTab({
  notices,
  events,
  onAddNotice,
  onUpdateNotice,
  onDeleteNotice,
  onAddEvent,
  onDeleteEvent,
  onBackDashboard,
}) {
  const [subTab, setSubTab] = useState('notices')
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [draft, setDraft] = useState({
    title: '',
    summary: '',
    audience: 'All Staff & Students',
    category: 'General',
    date: formatShortDate(),
  })
  const [eventDraft, setEventDraft] = useState({
    title: '',
    day: '18',
    month: 'Mar',
    venue: 'School Auditorium',
    time: '09:30 AM',
  })

  const openCreateNotice = () => {
    setEditingId(null)
    setDraft({
      title: '',
      summary: '',
      audience: 'All Staff & Students',
      category: 'General',
      date: formatShortDate(),
    })
    setFormOpen(true)
  }

  const openEditNotice = (n) => {
    setEditingId(n.id)
    setDraft({
      title: n.title,
      summary: n.summary,
      audience: n.audience || 'All Staff & Students',
      category: n.category || 'General',
      date: n.date,
    })
    setFormOpen(true)
  }

  const handleNoticeSubmit = (e) => {
    e.preventDefault()
    if (!draft.title.trim() || !draft.summary.trim()) return
    if (editingId) {
      onUpdateNotice(editingId, draft)
    } else {
      onAddNotice(draft)
    }
    setFormOpen(false)
    setEditingId(null)
  }

  const handleEventSubmit = (e) => {
    e.preventDefault()
    if (!eventDraft.title.trim()) return
    onAddEvent({
      ...eventDraft,
      title: eventDraft.title.trim(),
      venue: eventDraft.venue.trim() || 'School Grounds',
    })
    setEventDraft({
      title: '',
      day: '18',
      month: 'Mar',
      venue: 'School Auditorium',
      time: '09:30 AM',
    })
  }

  return (
    <motion.div
      key="announcements"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="portal-glass-card rounded-2xl p-5 sm:p-7 space-y-5"
    >
      <TabHeader
        title="School Announcements & Events"
        subtitle="Published circulars appear immediately across Principal, Faculty, and Student Portals"
        onBackDashboard={onBackDashboard}
        actions={
          subTab === 'notices' && (
            <button
              type="button"
              onClick={openCreateNotice}
              className="shimmer-sweep inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0c234b] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#f2c253]" />
              Publish Notice
            </button>
          )
        }
      />

      <div className="flex items-center gap-2">
        {[
          ['notices', `Announcements & Notices (${notices.length})`],
          ['events', `Upcoming Events (${events.length})`],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSubTab(id)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
              subTab === id
                ? 'bg-gradient-to-r from-[#f8d573] to-[#dfa12c] text-[#0c234b]'
                : 'bg-white/75 text-[#28426f] border border-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {subTab === 'notices' ? (
        <>
          <AnimatePresence>
            {formOpen && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleNoticeSubmit}
                className="rounded-2xl bg-white/80 border border-[#f2c253]/60 p-4 space-y-3 overflow-hidden"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Notice Title *"
                    value={draft.title}
                    onChange={(e) =>
                      setDraft({ ...draft, title: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                  <select
                    value={draft.audience}
                    onChange={(e) =>
                      setDraft({ ...draft, audience: e.target.value })
                    }
                    className={INPUT_CLASS}
                  >
                    <option>All Staff &amp; Students</option>
                    <option>Faculty Only</option>
                    <option>Students Only</option>
                  </select>
                  <select
                    value={draft.category}
                    onChange={(e) =>
                      setDraft({ ...draft, category: e.target.value })
                    }
                    className={INPUT_CLASS}
                  >
                    <option>General</option>
                    <option>Examination</option>
                    <option>Staff Meeting</option>
                    <option>Event</option>
                  </select>
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="Notice details *"
                  value={draft.summary}
                  onChange={(e) =>
                    setDraft({ ...draft, summary: e.target.value })
                  }
                  className={`${INPUT_CLASS} resize-none`}
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0c234b] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#0c234b] text-white text-xs font-bold cursor-pointer"
                  >
                    {editingId ? 'Save Changes' : 'Publish Notice'}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="space-y-3">
            {notices.map((n) => (
              <div
                key={n.id}
                className="rounded-2xl bg-white/60 border border-white p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold text-[#b87b12] uppercase">
                      {n.date}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#e9f1fc] text-[#143772] text-[10.5px] font-bold">
                      {n.audience || 'All Staff & Students'}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-[#0c234b] mt-1">
                    {n.title}
                  </h3>
                  <p className="text-sm text-[#384d70] mt-0.5">{n.summary}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditNotice(n)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[#173a73] hover:bg-[#e9f1fc] text-[11px] font-semibold cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <ConfirmDeleteButton onConfirm={() => onDeleteNotice(n.id)} />
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-4">
          <form
            onSubmit={handleEventSubmit}
            className="rounded-2xl bg-white/75 border border-white p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
          >
            <input
              type="text"
              required
              placeholder="Event Title *"
              value={eventDraft.title}
              onChange={(e) =>
                setEventDraft({ ...eventDraft, title: e.target.value })
              }
              className="lg:col-span-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs"
            />
            <div className="flex gap-2">
              <input
                type="text"
                required
                placeholder="Day"
                value={eventDraft.day}
                onChange={(e) =>
                  setEventDraft({ ...eventDraft, day: e.target.value })
                }
                className="w-16 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs"
              />
              <input
                type="text"
                required
                placeholder="Month"
                value={eventDraft.month}
                onChange={(e) =>
                  setEventDraft({ ...eventDraft, month: e.target.value })
                }
                className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs"
              />
            </div>
            <input
              type="text"
              placeholder="Venue"
              value={eventDraft.venue}
              onChange={(e) =>
                setEventDraft({ ...eventDraft, venue: e.target.value })
              }
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#0c234b] text-white text-xs font-bold cursor-pointer"
            >
              Add Event
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="rounded-2xl bg-white/60 border border-white p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-[#efecfb] border border-[#dad3f8] flex flex-col items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-[#5b4eb8] uppercase">
                      {ev.month}
                    </span>
                    <span className="text-lg font-extrabold text-[#0c234b] leading-none">
                      {ev.day}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#0c234b]">
                      {ev.title}
                    </h4>
                    <p className="text-xs text-[#50668b]">
                      {ev.venue} &bull; {ev.time}
                    </p>
                  </div>
                </div>
                <ConfirmDeleteButton onConfirm={() => onDeleteEvent(ev.id)} />
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                      6. SETTINGS & PRINCIPAL PROFILE TAB                   */
/* -------------------------------------------------------------------------- */

export function PrincipalSettingsTab({
  profile,
  onSaveProfile,
  onResetPortal,
  onBackDashboard,
  notify,
}) {
  const [draft, setDraft] = useState(profile)
  const [confirmReset, setConfirmReset] = useState(false)

  useEffect(() => {
    setDraft(profile)
  }, [profile])

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const uploaded = await readUploadedFile(file, 900000)
      setDraft((prev) => ({ ...prev, avatar: uploaded.dataUrl }))
      notify('Photo loaded — click Save Settings to apply')
    } catch (err) {
      notify(err.message || 'Image could not be loaded', 'error')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!draft.name.trim()) return
    onSaveProfile({
      ...draft,
      name: draft.name.trim(),
      role: draft.role.trim() || 'Principal',
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      officeRoom: draft.officeRoom.trim(),
    })
  }

  return (
    <motion.div
      key="settings"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="portal-glass-card rounded-2xl p-5 sm:p-7 space-y-6"
    >
      <TabHeader
        title="Principal Profile & Portal Settings"
        subtitle="Update principal identity shown across the header, welcome banner, and preloader"
        onBackDashboard={onBackDashboard}
      />

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-2xl bg-white/65 border border-white p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {draft.avatar ? (
              <img
                src={draft.avatar}
                alt={draft.name}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-[#f2c253]"
              />
            ) : (
              <span className="w-14 h-14 rounded-2xl bg-[#e6eefb] border border-[#c8daf5] text-[#0c234b] flex items-center justify-center">
                <User className="w-7 h-7" />
              </span>
            )}
            <div>
              <p className="text-sm font-bold text-[#0c234b]">{draft.name}</p>
              <p className="text-xs text-[#50668b]">
                {draft.role} &bull; {draft.empId}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0c234b] text-white text-xs font-semibold cursor-pointer">
              <Camera className="w-3.5 h-3.5 text-[#f2c253]" />
              Change Photo
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
            </label>
            {draft.avatar && (
              <button
                type="button"
                onClick={() => setDraft((p) => ({ ...p, avatar: '' }))}
                className="px-3 py-2 rounded-xl bg-rose-50 text-rose-600 text-xs font-semibold cursor-pointer"
              >
                Remove
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#384d70] mb-1">
              Principal Name *
            </label>
            <input
              type="text"
              required
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#384d70] mb-1">
              Designation
            </label>
            <input
              type="text"
              value={draft.role}
              onChange={(e) => setDraft({ ...draft, role: e.target.value })}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#384d70] mb-1">
              Official Email
            </label>
            <input
              type="email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#384d70] mb-1">
              Phone
            </label>
            <input
              type="text"
              value={draft.phone}
              onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#384d70] mb-1">
              Office Room
            </label>
            <input
              type="text"
              value={draft.officeRoom}
              onChange={(e) =>
                setDraft({ ...draft, officeRoom: e.target.value })
              }
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#384d70] mb-1">
              Login Credential ID
            </label>
            <input
              type="text"
              disabled
              value={draft.empId}
              className={`${INPUT_CLASS} opacity-65 cursor-not-allowed`}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#0c234b]/10">
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetPortal()
                  setConfirmReset(false)
                }}
                className="px-4 py-1.5 rounded-full bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                Confirm Reset Data
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-full bg-white text-xs font-semibold text-[#0c234b] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 bg-rose-50/70 text-rose-700 text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Portal Demo Data
            </button>
          )}

          <button
            type="submit"
            className="shimmer-sweep inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#f8d573] to-[#dfa12c] text-[#0c234b] text-xs font-bold shadow-md cursor-pointer"
          >
            <Save className="w-4 h-4" />
            Save Settings
          </button>
        </div>
      </form>
    </motion.div>
  )
}
