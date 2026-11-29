import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  Home,
  BookOpen,
  Users,
  GraduationCap,
  BarChart3,
  Megaphone,
  Settings,
  Bell,
  ChevronDown,
  Zap,
  FileText,
  CalendarDays,
  Clock,
  MapPin,
  ArrowRight,
  ArrowUp,
  RotateCcw,
  ArrowLeft,
  LogOut,
  User,
  ClipboardList,
  CheckCircle2,
  Menu,
  X,
} from 'lucide-react'
import { SchoolCrest } from './SchoolCrest'
import { AmbientBackground } from './AmbientBackground'
import { Reveal } from './Reveal'
import { lockPageScroll } from '../utils/scrollLock'
import { PRINCIPAL_BASE_COUNTS } from '../data/principalData'
import {
  usePortalState,
  resetPortalState,
  prependActivity,
  downloadAttachment,
} from '../data/portalStore'
import {
  AcademicPerformanceChart,
  AcademicOverviewTab,
  StaffManagementTab,
  StudentRecordsTab,
  ReportsAndApprovalsTab,
  AnnouncementsTab,
  PrincipalSettingsTab,
} from './PrincipalPortalTabs'

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'academic', label: 'Academic Overview', icon: BookOpen },
  { id: 'staff', label: 'Staff Management', icon: Users },
  { id: 'students', label: 'Student Records', icon: GraduationCap },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const SIDEBAR_MOTES = [
  { left: '16%', top: '28%', size: 4, delay: 0 },
  { left: '72%', top: '52%', size: 5, delay: 1.1 },
  { left: '28%', top: '76%', size: 4, delay: 2.0 },
]

function StatCounter({ value, suffix, active }) {
  const [count, setCount] = useState(0)
  const prevRef = useRef(0)

  useEffect(() => {
    if (!active) return
    const from = prevRef.current
    const start = performance.now()
    const duration = from === 0 ? 850 : 420
    let raf

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(from + (value - from) * eased))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        prevRef.current = value
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, active])

  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  )
}

export function PrincipalPortal({ onExit, onReplayLoader, ready = true }) {
  const [state, updateState] = usePortalState()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showTopBtn, setShowTopBtn] = useState(false)
  const [toast, setToast] = useState(null)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  })
  const bgPhotoY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%'])

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 360)
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const unlockScroll = lockPageScroll()
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileMenuOpen])

  const notify = (text, kind = 'success') => {
    setToast({ id: Date.now(), text, kind })
  }

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  const selectTab = (id) => {
    setActiveTab(id)
    setMobileMenuOpen(false)
    setNotifOpen(false)
    setProfileOpen(false)
  }

  // Live connected school KPIs
  const totalStudents =
    PRINCIPAL_BASE_COUNTS.additionalStudents + state.studentRecords.length
  const totalStaff =
    PRINCIPAL_BASE_COUNTS.additionalStaff + state.staffDirectory.length
  const pendingApprovals = state.approvals.filter(
    (a) => a.status === 'Pending'
  ).length
  const attendanceRate = 98
  const unreadNoticesCount = state.notices.filter((n) => !n.read).length

  const kpiCards = [
    {
      value: totalStudents,
      suffix: '',
      label: 'Total Students',
      trend: '2%',
      icon: Users,
      bgClass: 'bg-[#e6f0fc]/85 border-white/90',
      iconClass: 'bg-white/90 text-[#1c4b8f]',
      onClick: () => selectTab('students'),
    },
    {
      value: totalStaff,
      suffix: '',
      label: 'Total Staff',
      trend: '1%',
      icon: User,
      bgClass: 'bg-[#fdf4df]/85 border-white/90',
      iconClass: 'bg-white/90 text-[#d48b13]',
      onClick: () => selectTab('staff'),
    },
    {
      value: attendanceRate,
      suffix: '%',
      label: 'Attendance Rate',
      trend: '1%',
      icon: BookOpen,
      bgClass: 'bg-[#e5f7ee]/85 border-white/90',
      iconClass: 'bg-white/90 text-[#1d9a61]',
      onClick: () => selectTab('academic'),
    },
    {
      value: pendingApprovals,
      suffix: '',
      label: 'Pending Approvals',
      actionArrow: true,
      icon: ClipboardList,
      bgClass: 'bg-[#efecfb]/85 border-white/90',
      iconClass: 'bg-white/90 text-[#5b4eb8]',
      onClick: () => selectTab('reports'),
    },
  ]

  const quickActions = [
    {
      label: 'View Reports',
      icon: BarChart3,
      onClick: () => selectTab('reports'),
    },
    {
      label: 'Manage Staff',
      icon: Users,
      onClick: () => selectTab('staff'),
    },
    {
      label: 'Student Records',
      icon: GraduationCap,
      onClick: () => selectTab('students'),
    },
    {
      label: 'Publish Notice',
      icon: FileText,
      onClick: () => selectTab('announcements'),
    },
  ]

  /* ---------------------------- Connected Actions --------------------------- */

  const handleAddStaff = (payload) => {
    updateState((prev) => ({
      ...prev,
      staffDirectory: [
        { id: `stf-${Date.now()}`, ...payload },
        ...prev.staffDirectory,
      ],
      activities: prependActivity(
        prev.activities,
        `Principal enrolled staff member – ${payload.name}`,
        'bg-[#1c4b8f]'
      ),
    }))
    notify(`Added ${payload.name} to staff directory`)
  }

  const handleUpdateStaff = (id, payload) => {
    updateState((prev) => ({
      ...prev,
      staffDirectory: prev.staffDirectory.map((s) =>
        s.id === id ? { ...s, ...payload } : s
      ),
    }))
    notify(`Updated ${payload.name}`)
  }

  const handleDeleteStaff = (id) => {
    const target = state.staffDirectory.find((s) => s.id === id)
    updateState((prev) => ({
      ...prev,
      staffDirectory: prev.staffDirectory.filter((s) => s.id !== id),
    }))
    notify(`Removed ${target?.name || 'staff member'}`)
  }

  const handleAddStudent = (payload) => {
    updateState((prev) => ({
      ...prev,
      studentRecords: [
        { id: `stu-${Date.now()}`, ...payload },
        ...prev.studentRecords,
      ],
    }))
    notify(`Added student record – ${payload.name}`)
  }

  const handleUpdateStudent = (id, payload) => {
    updateState((prev) => ({
      ...prev,
      studentRecords: prev.studentRecords.map((s) =>
        s.id === id ? { ...s, ...payload } : s
      ),
    }))
    notify(`Updated student record – ${payload.name}`)
  }

  const handleDeleteStudent = (id) => {
    updateState((prev) => ({
      ...prev,
      studentRecords: prev.studentRecords.filter((s) => s.id !== id),
    }))
    notify('Student record deleted')
  }

  const handleProcessApproval = (id, status) => {
    const item = state.approvals.find((a) => a.id === id)
    updateState((prev) => ({
      ...prev,
      approvals: prev.approvals.map((a) =>
        a.id === id ? { ...a, status } : a
      ),
      activities: prependActivity(
        prev.activities,
        `Principal ${status.toLowerCase()} – ${item?.title || 'request'}`,
        status === 'Approved' ? 'bg-[#28a76c]' : 'bg-[#e37c24]'
      ),
    }))
    notify(`${status}: ${item?.title || 'Request'}`)
  }

  const handleExportReport = () => {
    const rows = [
      ['Metric', 'Value'],
      ['Principal', state.principalProfile.name],
      ['Total Students', totalStudents],
      ['Total Staff', totalStaff],
      ['Attendance Rate', `${attendanceRate}%`],
      ['Pending Approvals', pendingApprovals],
      ['Published Notices', state.notices.length],
    ]
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n')
    downloadAttachment('principal-executive-report.csv', null, csv)
    notify('Exported executive CSV summary')
  }

  const handleAddNotice = (payload) => {
    updateState((prev) => ({
      ...prev,
      notices: [
        { id: Date.now(), ...payload, attachmentName: '', attachmentDataUrl: '', read: false },
        ...prev.notices,
      ],
      activities: prependActivity(
        prev.activities,
        `Principal published circular – ${payload.title}`,
        'bg-[#28a76c]'
      ),
    }))
    notify('Circular published across school portals')
  }

  const handleUpdateNotice = (id, payload) => {
    updateState((prev) => ({
      ...prev,
      notices: prev.notices.map((n) => (n.id === id ? { ...n, ...payload } : n)),
    }))
    notify('Announcement updated')
  }

  const handleDeleteNotice = (id) => {
    updateState((prev) => ({
      ...prev,
      notices: prev.notices.filter((n) => n.id !== id),
    }))
    notify('Announcement deleted')
  }

  const handleAddEvent = (ev) => {
    updateState((prev) => ({
      ...prev,
      events: [{ id: Date.now(), ...ev }, ...prev.events],
    }))
    notify('Upcoming event added')
  }

  const handleDeleteEvent = (id) => {
    updateState((prev) => ({
      ...prev,
      events: prev.events.filter((e) => e.id !== id),
    }))
    notify('Event deleted')
  }

  const handleSavePrincipalProfile = (nextProfile) => {
    updateState((prev) => ({
      ...prev,
      principalProfile: nextProfile,
    }))
    notify('Principal settings saved')
  }

  const handleResetPortal = () => {
    resetPortalState()
    notify('Portal data reset to defaults')
  }

  const principal = state.principalProfile

  return (
    <div className="min-h-screen flex flex-col bg-[#e9f0fb] text-[#11264a] relative overflow-x-clip">
      {/* Scroll Progress Gold Line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#f2c253] via-[#fae08a] to-[#dfa12c] origin-left z-[90] pointer-events-none"
      />

      {/* Light Blurred School Campus Backdrop + Ambient Effects */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <motion.img
          style={{ y: bgPhotoY }}
          src="/images/hero-campus.jpg"
          alt=""
          decoding="async"
          className="transform-gpu w-full h-[112%] -top-[4%] relative object-cover object-center blur-[8px] md:blur-[14px] scale-110 brightness-[1.12] saturate-[0.9] opacity-55 select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#f6f9ff]/74 via-[#eef5fd]/64 to-[#dfecfb]/70" />
        <div className="absolute right-[10%] top-[54%] -translate-y-1/2 opacity-[0.045] select-none">
          <SchoolCrest className="w-72 h-72 sm:w-96 sm:h-96 grayscale" />
        </div>
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 right-0 w-full h-60 opacity-70"
        >
          <path
            d="M0,290 Q420,170 860,260 T1440,210 L1440,420 L0,420 Z"
            fill="rgba(255,255,255,0.45)"
          />
          <path
            d="M0,330 Q480,220 960,310 T1440,250"
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2"
          />
        </svg>
      </div>

      <AmbientBackground />

      {/* Top Glass Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-white/85 shadow-[0_6px_26px_rgba(12,35,75,0.07)]">
        <div className="px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3">
          {/* Left Branding */}
          <div className="flex items-center gap-2 sm:gap-3.5 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-[#0c234b] hover:bg-white/80 transition-colors cursor-pointer shrink-0"
              aria-label="Toggle principal menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={onExit}
              className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer min-w-0"
              title="Return to School Website"
            >
              <SchoolCrest className="w-8 h-8 sm:w-11 sm:h-11 shrink-0 transition-transform duration-300 group-hover:scale-105" />
              <div className="leading-tight min-w-0">
                <div className="font-crest text-[14.5px] sm:text-[19px] font-bold tracking-wide text-[#0c234b] truncate">
                  MARY JESUS
                </div>
                <div className="text-[8.5px] sm:text-[10.5px] font-semibold tracking-[0.08em] sm:tracking-[0.18em] text-[#2a4370] uppercase truncate">
                  Senior Secondary School
                </div>
              </div>
            </button>
          </div>

          {/* Right Notification Bell + Principal Identity */}
          <div className="flex items-center gap-2 sm:gap-4 relative shrink-0 ml-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v)
                  setProfileOpen(false)
                }}
                aria-label="Principal notifications"
                className="relative p-2 rounded-full text-[#1d355e] hover:bg-[#0c234b]/[0.06] transition-colors cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                {(unreadNoticesCount > 0 || pendingApprovals > 0) && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#f2c253] ring-2 ring-white animate-pulse" />
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    className="absolute right-0 mt-2 w-72 sm:w-80 max-w-[calc(100vw-1.5rem)] bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white p-3 z-50"
                  >
                    <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-100">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0c234b]">
                        Executive Alerts
                      </span>
                      <button
                        type="button"
                        onClick={() => selectTab('reports')}
                        className="text-xs font-semibold text-[#1b4383] hover:text-[#d9971f] cursor-pointer"
                      >
                        {pendingApprovals} Approvals
                      </button>
                    </div>
                    <div className="mt-1 divide-y divide-slate-100">
                      {state.notices.slice(0, 3).map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => selectTab('announcements')}
                          className="w-full text-left px-2 py-2.5 rounded-lg hover:bg-[#f4f8ff] transition-colors cursor-pointer"
                        >
                          <p className="text-xs font-semibold text-[#0c234b]">
                            {n.title}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            {n.date}
                          </p>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Principal Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((v) => !v)
                  setNotifOpen(false)
                }}
                className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-full hover:bg-[#0c234b]/[0.05] transition-colors cursor-pointer"
              >
                {principal.avatar ? (
                  <img
                    src={principal.avatar}
                    alt={principal.name}
                    className="w-9 h-9 rounded-full object-cover border-2 border-[#f2c253]"
                  />
                ) : (
                  <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0c234b] to-[#1a4388] border-2 border-[#f2c253]/80 text-[#f2c253] flex items-center justify-center shrink-0">
                    <User className="w-4.5 h-4.5" />
                  </span>
                )}
                <div className="hidden sm:block text-left leading-tight">
                  <div className="text-[13.5px] font-bold text-[#0c234b]">
                    {principal.name}
                  </div>
                  <div className="text-[11px] font-semibold text-[#4b6186]">
                    {principal.role}
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#3b527a] transition-transform duration-200 ${
                    profileOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-1.5rem)] bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white p-2 z-50"
                  >
                    <div className="px-3 py-2.5 border-b border-slate-100">
                      <p className="text-xs font-bold text-[#0c234b]">
                        {principal.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {principal.role} &bull; {principal.empId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectTab('settings')}
                      className="w-full mt-1 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#173a73] hover:bg-[#f2f6fd] transition-colors cursor-pointer"
                    >
                      <Settings className="w-3.5 h-3.5 text-[#d9971f]" />
                      Profile &amp; Settings
                    </button>
                    {onReplayLoader && (
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false)
                          onReplayLoader()
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#173a73] hover:bg-[#f2f6fd] transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-[#d9971f]" />
                        Replay Portal Loading Screen
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={onExit}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#173a73] hover:bg-[#f2f6fd] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back to School Website
                    </button>
                    <button
                      type="button"
                      onClick={onExit}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile Horizontal Pill Nav */}
        <div className="lg:hidden px-3 sm:px-6 pt-1.5 pb-3 border-t border-slate-100/75 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
          {SIDEBAR_ITEMS.map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => selectTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  active
                    ? 'shimmer-sweep bg-gradient-to-r from-[#f8d573] to-[#e4a632] text-[#0c234b] shadow-xs'
                    : 'bg-white/75 border border-white/90 text-[#1c345e]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
      </header>

      {/* Main Layout */}
      <div className="relative z-10 flex-1 flex">
        {/* Desktop Navy Sidebar */}
        <aside className="hidden lg:flex flex-col justify-between w-60 shrink-0 bg-gradient-to-b from-[#0a234f] via-[#0f2f64] to-[#081a3a] text-white relative overflow-hidden shadow-[4px_0_28px_rgba(12,35,75,0.16)]">
          <svg
            viewBox="0 0 240 600"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <line
              x1="-20"
              y1="140"
              x2="260"
              y2="340"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1.2"
            />
            <path
              d="M-10,515 Q90,460 250,510"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.5"
            />
            <path
              d="M-10,552 Q110,498 250,545"
              fill="none"
              stroke="#f2c253"
              strokeWidth="3"
              opacity="0.7"
            />
          </svg>

          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {SIDEBAR_MOTES.map((m, i) => (
              <motion.span
                key={i}
                style={{ left: m.left, top: m.top, width: m.size, height: m.size }}
                animate={{ y: [0, -14, 0], opacity: [0.15, 0.5, 0.15] }}
                transition={{
                  duration: 5 + i,
                  delay: m.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute rounded-full bg-[#f9d877] blur-[1px]"
              />
            ))}
          </div>

          <nav className="p-4 pt-6 space-y-1.5 relative z-10" aria-label="Principal Portal Navigation">
            {SIDEBAR_ITEMS.map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`relative w-full flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-white font-semibold'
                      : 'text-slate-200/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="principalActiveSidebar"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-white/18 border border-white/25 shadow-[0_6px_18px_rgba(0,0,0,0.16)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-3">
                    <Icon
                      className={`w-4.5 h-4.5 shrink-0 ${
                        active ? 'text-[#f2c253]' : 'text-slate-300'
                      }`}
                    />
                    <span>{tab.label}</span>
                  </span>
                  {tab.id === 'reports' && pendingApprovals > 0 && (
                    <span className="relative z-10 px-1.5 py-0.5 rounded-full bg-[#f2c253] text-[#0c234b] text-[10px] font-extrabold">
                      {pendingApprovals}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>

          <div className="p-4 space-y-1.5 relative z-10 border-t border-white/10 mb-3">
            {onReplayLoader && (
              <button
                type="button"
                onClick={onReplayLoader}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#f9d877]/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Intro</span>
              </button>
            )}
            <button
              type="button"
              onClick={onExit}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-[#f2c253]" />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content Canvas */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-7 max-w-[1400px] w-full mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                {/* Welcome Banner matching Reference */}
                <Reveal delay={0.02} y={16}>
                  <div className="relative rounded-2xl overflow-hidden portal-glass-card min-h-[145px] sm:min-h-[160px] flex items-center">
                    <img
                      src="/images/hero-campus.jpg"
                      alt="Mary Jesus Campus"
                      className="absolute right-0 top-0 bottom-0 w-full md:w-[60%] h-full object-cover object-center opacity-85 pointer-events-none select-none"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(95deg, rgba(246, 250, 255, 0.98) 0%, rgba(235, 243, 254, 0.94) 44%, rgba(220, 234, 252, 0.45) 68%, rgba(12, 35, 75, 0.1) 100%)',
                      }}
                    />

                    <div className="relative z-10 px-6 sm:px-8 py-6">
                      <p className="text-sm sm:text-base font-semibold text-[#c48719]">
                        Welcome,
                      </p>
                      <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0c234b] mt-0.5">
                        {principal.name}
                      </h1>
                      <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#3b527a]">
                        {principal.role} &ndash; Mary Jesus Senior Secondary
                        School
                      </p>
                    </div>
                  </div>
                </Reveal>

                {/* 4 Executive Tinted Glass KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {kpiCards.map((stat, idx) => {
                    const Icon = stat.icon
                    return (
                      <Reveal key={stat.label} delay={0.05 + idx * 0.04} y={18}>
                        <button
                          type="button"
                          onClick={stat.onClick}
                          className={`w-full text-left rounded-2xl backdrop-blur-xl border shadow-[0_12px_30px_rgba(12,35,75,0.06)] p-4 sm:p-5 flex items-center justify-between gap-3 hover:-translate-y-0.5 transition-all cursor-pointer ${stat.bgClass}`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${stat.iconClass}`}
                            >
                              <Icon className="w-6 h-6 stroke-[1.75]" />
                            </span>
                            <div>
                              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#0c234b] leading-none">
                                <StatCounter
                                  value={stat.value}
                                  suffix={stat.suffix}
                                  active={ready}
                                />
                              </div>
                              <div className="mt-1 text-xs sm:text-sm font-semibold text-[#384d70]">
                                {stat.label}
                              </div>
                            </div>
                          </div>

                          {stat.trend && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100/90 text-emerald-700 text-[11px] font-bold shrink-0">
                              &uarr; {stat.trend}
                            </span>
                          )}
                          {stat.actionArrow && (
                            <span className="w-8 h-8 rounded-full bg-white/85 text-[#143772] flex items-center justify-center shadow-xs shrink-0">
                              <ArrowRight className="w-4 h-4" />
                            </span>
                          )}
                        </button>
                      </Reveal>
                    )
                  })}
                </div>

                {/* Middle Row: Academic Overview Chart + Recent Announcements / Notices */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  <Reveal delay={0.12} y={20} className="lg:col-span-6">
                    <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6">
                      <div className="flex items-center justify-between pb-3 border-b border-[#0c234b]/10">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#e9f1fc] text-[#143772]">
                            <BarChart3 className="w-4.5 h-4.5" />
                          </span>
                          <h2 className="font-serif text-[19px] sm:text-[21px] font-bold text-[#0c234b]">
                            Academic Overview
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => selectTab('academic')}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#173a73] hover:text-[#d9971f] transition-colors cursor-pointer group"
                        >
                          <span>View Report</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </div>

                      <div className="mt-3">
                        <AcademicPerformanceChart compact />
                      </div>
                    </div>
                  </Reveal>

                  <Reveal delay={0.16} y={20} className="lg:col-span-6">
                    <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6">
                      <div className="flex items-center justify-between pb-3 border-b border-[#0c234b]/10">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#fff7e2] text-[#d9971f]">
                            <Megaphone className="w-4.5 h-4.5" />
                          </span>
                          <h2 className="font-serif text-[19px] sm:text-[21px] font-bold text-[#0c234b]">
                            Recent Announcements / Notices
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => selectTab('announcements')}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#173a73] hover:text-[#d9971f] transition-colors cursor-pointer group"
                        >
                          <span>View All</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </div>

                      <div className="mt-2.5 divide-y divide-slate-200/50">
                        {state.notices.slice(0, 3).map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => selectTab('announcements')}
                            className="w-full py-3.5 px-2 rounded-xl flex items-start justify-between gap-3 text-left hover:bg-white/60 transition-colors cursor-pointer"
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#e6a62e] mt-1.5 shrink-0" />
                              <div className="min-w-0">
                                <p className="text-[13.5px] font-bold text-[#0c234b]">
                                  {n.title}
                                </p>
                                <p className="text-[11.5px] text-[#50668b] mt-0.5 line-clamp-1">
                                  {n.summary}
                                </p>
                              </div>
                            </div>
                            <span className="text-[11px] font-semibold text-[#50668b] whitespace-nowrap shrink-0 mt-0.5">
                              {n.date}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </div>

                {/* Bottom Row: Quick Actions + Upcoming Events */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  <Reveal delay={0.2} y={22} className="lg:col-span-6">
                    <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6">
                      <div className="flex items-center gap-2.5 pb-3 border-b border-[#0c234b]/10">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#fff7e2] text-[#d9971f]">
                          <Zap className="w-4.5 h-4.5 fill-[#f2c253]/30" />
                        </span>
                        <h2 className="font-serif text-[19px] sm:text-[21px] font-bold text-[#0c234b]">
                          Quick Actions
                        </h2>
                      </div>

                      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {quickActions.map((act) => {
                          const Icon = act.icon
                          return (
                            <button
                              key={act.label}
                              type="button"
                              onClick={act.onClick}
                              className="rounded-2xl bg-white/60 border border-white/90 hover:bg-white/90 hover:border-[#f2c253]/60 px-3 py-4 flex flex-col items-center justify-center text-center gap-2.5 transition-all hover:-translate-y-0.5 cursor-pointer group"
                            >
                              <span className="w-10 h-10 rounded-xl bg-[#e9f1fc] text-[#143772] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center transition-colors">
                                <Icon className="w-5 h-5 stroke-[1.75]" />
                              </span>
                              <span className="text-xs font-bold text-[#0c234b] leading-snug">
                                {act.label}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </Reveal>

                  <Reveal delay={0.24} y={22} className="lg:col-span-6">
                    <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6">
                      <div className="flex items-center justify-between pb-3 border-b border-[#0c234b]/10">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#e9f1fc] text-[#143772]">
                            <CalendarDays className="w-4.5 h-4.5" />
                          </span>
                          <h2 className="font-serif text-[19px] sm:text-[21px] font-bold text-[#0c234b]">
                            Upcoming Events
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => selectTab('announcements')}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#173a73] hover:text-[#d9971f] transition-colors cursor-pointer group"
                        >
                          <span>View Calendar</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </div>

                      <div className="mt-3.5 space-y-2.5">
                        {state.events.slice(0, 2).map((ev) => (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={() => selectTab('announcements')}
                            className="w-full rounded-xl bg-white/55 border border-white px-4 py-3 flex items-center gap-4 text-left hover:bg-white/85 transition-colors cursor-pointer group"
                          >
                            <div className="w-14 h-14 rounded-xl bg-[#efecfb] border border-[#dcd5f9] group-hover:bg-[#0c234b] group-hover:border-[#0c234b] flex flex-col items-center justify-center shrink-0 transition-colors">
                              <span className="text-lg font-extrabold text-[#0c234b] group-hover:text-white leading-none">
                                {ev.day}
                              </span>
                              <span className="text-[11px] font-bold text-[#5b4eb8] group-hover:text-[#f2c253] uppercase mt-0.5">
                                {ev.month}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm sm:text-[15px] font-bold text-[#0c234b] truncate">
                                {ev.title}
                              </p>
                              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#50668b]">
                                <span className="inline-flex items-center gap-1">
                                  <MapPin className="w-3.5 h-3.5 text-[#5b4eb8]" />
                                  {ev.venue}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5 text-[#d9971f]" />
                                  {ev.time}
                                </span>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </div>
              </motion.div>
            )}

            {activeTab === 'academic' && (
              <AcademicOverviewTab
                classes={state.classes}
                assignments={state.assignments}
                onBackDashboard={() => selectTab('dashboard')}
              />
            )}

            {activeTab === 'staff' && (
              <StaffManagementTab
                staffList={state.staffDirectory}
                facultyProfile={state.profile}
                onAddStaff={handleAddStaff}
                onUpdateStaff={handleUpdateStaff}
                onDeleteStaff={handleDeleteStaff}
                onBackDashboard={() => selectTab('dashboard')}
              />
            )}

            {activeTab === 'students' && (
              <StudentRecordsTab
                students={state.studentRecords}
                attendanceLogs={state.attendanceLogs}
                onAddStudent={handleAddStudent}
                onUpdateStudent={handleUpdateStudent}
                onDeleteStudent={handleDeleteStudent}
                onBackDashboard={() => selectTab('dashboard')}
              />
            )}

            {activeTab === 'reports' && (
              <ReportsAndApprovalsTab
                approvals={state.approvals}
                totalStudents={totalStudents}
                totalStaff={totalStaff}
                attendanceRate={attendanceRate}
                onProcessApproval={handleProcessApproval}
                onExportReport={handleExportReport}
                onBackDashboard={() => selectTab('dashboard')}
              />
            )}

            {activeTab === 'announcements' && (
              <AnnouncementsTab
                notices={state.notices}
                events={state.events}
                onAddNotice={handleAddNotice}
                onUpdateNotice={handleUpdateNotice}
                onDeleteNotice={handleDeleteNotice}
                onAddEvent={handleAddEvent}
                onDeleteEvent={handleDeleteEvent}
                onBackDashboard={() => selectTab('dashboard')}
              />
            )}

            {activeTab === 'settings' && (
              <PrincipalSettingsTab
                profile={principal}
                onSaveProfile={handleSavePrincipalProfile}
                onResetPortal={handleResetPortal}
                onBackDashboard={() => selectTab('dashboard')}
                notify={notify}
              />
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Drawer (Outside z-10 wrapper so header never overlaps) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-[75] bg-[#071633]/60 backdrop-blur-xs lg:hidden"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-72 max-w-[82vw] h-dvh overflow-y-auto overscroll-contain bg-gradient-to-b from-[#0b234d] to-[#081a39] text-white p-5 flex flex-col justify-between gap-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="font-crest text-sm font-bold tracking-wider text-[#f2c253]">
                    PRINCIPAL MENU
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                    aria-label="Close principal menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-4 space-y-1.5">
                  {SIDEBAR_ITEMS.map((tab) => {
                    const Icon = tab.icon
                    const active = activeTab === tab.id
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => selectTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-white/18 border border-white/25 text-white shadow-[0_6px_18px_rgba(0,0,0,0.16)]'
                            : 'text-slate-200 hover:bg-white/10'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-[#f2c253]' : 'text-slate-300'
                          }`}
                        />
                        <span>{tab.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
              <div className="space-y-2 pt-3 border-t border-white/10">
                {onReplayLoader && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      onReplayLoader()
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-[#f9d877] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Replay Intro Screen</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onExit}
                  className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-[#f2c253]" />
                  <span>Logout to School Website</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Action Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className={`fixed bottom-5 left-4 right-18 sm:right-auto max-w-[calc(100vw-5.5rem)] z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl shadow-xl border text-xs font-bold ${
              toast.kind === 'error'
                ? 'bg-rose-700 text-white border-rose-400'
                : 'bg-[#0c234b] text-white border-[#f2c253]/50'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-[#f2c253] shrink-0" />
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to Top */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#0c234b] text-[#f2c253] shadow-[0_10px_25px_rgba(12,35,75,0.35)] border border-[#f2c253]/40 flex items-center justify-center hover:bg-[#14356d] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
