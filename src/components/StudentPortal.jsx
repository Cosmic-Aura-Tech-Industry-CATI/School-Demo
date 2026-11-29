import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  GraduationCap,
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CalendarCheck2,
  CalendarDays,
  BookOpen,
  Megaphone,
  CalendarRange,
  FileText,
  MapPin,
  Clock,
  ArrowRight,
  ArrowUp,
  LogOut,
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  Download,
  Paperclip,
  Menu,
  X,
} from 'lucide-react'
import { SchoolCrest } from './SchoolCrest'
import { AmbientBackground } from './AmbientBackground'
import { Reveal } from './Reveal'
import { lockPageScroll } from '../utils/scrollLock'
import {
  STUDENT_PROFILE,
  ATTENDANCE_DATA,
  TIMETABLE_WEEKS,
} from '../data/portalData'
import {
  usePortalState,
  downloadAttachment,
  prependActivity,
  formatShortDate,
} from '../data/portalStore'

const SIDEBAR_TABS = [
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck2 },
  { id: 'timetable', label: 'Timetable', icon: CalendarDays },
  { id: 'assignments', label: 'Assignments', icon: BookOpen },
  { id: 'notice', label: 'Notice', icon: Megaphone },
  { id: 'events', label: 'Events', icon: CalendarRange },
]

const SIDEBAR_MOTES = [
  { left: '18%', top: '24%', size: 4, delay: 0 },
  { left: '72%', top: '48%', size: 5, delay: 1.1 },
  { left: '30%', top: '76%', size: 4, delay: 2.0 },
]

function useCountUp(target, active) {
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!active) return
    const start = performance.now()
    const duration = 950
    let raf

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setVal(Math.round(eased * target))
      if (t < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, active])

  return val
}

function AttendanceDonut({ percentage, ready = true }) {
  const size = 148
  const stroke = 15
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const targetOffset = circumference * (1 - percentage / 100)
  const animatedPct = useCountUp(percentage, ready)

  return (
    <div className="relative w-[144px] h-[144px] sm:w-[152px] sm:h-[152px] flex items-center justify-center shrink-0 group/ring">
      {/* Subtle hover aura behind ring */}
      <div className="absolute inset-3 rounded-full bg-emerald-400/15 blur-xl opacity-0 group-hover/ring:opacity-100 transition-opacity duration-500" />

      <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90 relative z-10">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(203, 217, 238, 0.7)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#31b87d"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: ready ? targetOffset : circumference }}
          transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
        <span className="text-3xl font-extrabold text-[#0c234b] leading-none tabular-nums">
          {animatedPct}%
        </span>
        <span className="mt-1 text-xs font-semibold text-[#3f5578]">
          Present
        </span>
      </div>
    </div>
  )
}

export function StudentPortal({ onExit, onReplayLoader, ready = true }) {
  const [sharedState, updateSharedState] = usePortalState()
  const [activeTab, setActiveTab] = useState('attendance')
  const [[weekIdx, weekDir], setWeekState] = useState([0, 1])
  const [assignmentFilter, setAssignmentFilter] = useState('All')
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showTopBtn, setShowTopBtn] = useState(false)

  // Live synced data connected to Employee Portal edits
  const assignments = sharedState.assignments
    .filter(
      (a) =>
        a.status !== 'Draft' &&
        (a.classId === 'cls-12a' ||
          a.classId === 'all' ||
          (a.className || '').includes('XII'))
    )
    .map((a) => ({
      ...a,
      due: formatShortDate(a.due),
      status: a.studentStatus || (a.status === 'Completed' ? 'Submitted' : 'Pending'),
    }))

  const studentNotices = sharedState.notices
    .filter((n) => n.audience !== 'Faculty Only')
    .map((n) => ({
      ...n,
      body: n.summary,
    }))

  const studentEvents = sharedState.events || []

  const savedClass12Attendance = (sharedState.attendanceLogs || []).find(
    (l) => l.classId === 'cls-12a'
  )
  const livePresentDays =
    ATTENDANCE_DATA.presentDays +
    (savedClass12Attendance?.ananyaStatus === 'Present' ? 1 : 0)
  const liveAbsentDays =
    ATTENDANCE_DATA.absentDays +
    (savedClass12Attendance?.ananyaStatus === 'Absent' ? 1 : 0)
  const liveTotalDays = livePresentDays + liveAbsentDays
  const liveAttendancePct = Math.round((livePresentDays / liveTotalDays) * 100)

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

  const presentCount = useCountUp(livePresentDays, ready)
  const absentCount = useCountUp(liveAbsentDays, ready)
  const totalCount = useCountUp(liveTotalDays, ready)

  const currentWeek = TIMETABLE_WEEKS[weekIdx]

  const changeWeek = (dir) => {
    setWeekState(([prev]) => [
      (prev + dir + TIMETABLE_WEEKS.length) % TIMETABLE_WEEKS.length,
      dir,
    ])
  }

  const toggleAssignmentStatus = (id) => {
    updateSharedState((prev) => {
      const target = prev.assignments.find((a) => a.id === id)
      if (!target) return prev
      const current =
        target.studentStatus ||
        (target.status === 'Completed' ? 'Submitted' : 'Pending')
      const next = current === 'Pending' ? 'Submitted' : 'Pending'
      return {
        ...prev,
        assignments: prev.assignments.map((a) => {
          if (a.id !== id) return a
          const delta = next === 'Submitted' ? 1 : -1
          return {
            ...a,
            studentStatus: next,
            submissionsCount: Math.max(0, (a.submissionsCount || 0) + delta),
          }
        }),
        activities: prependActivity(
          prev.activities,
          `${STUDENT_PROFILE.name} (${STUDENT_PROFILE.classSection}) marked "${target.title}" as ${next}`,
          next === 'Submitted' ? 'bg-[#28a76c]' : 'bg-[#e37c24]'
        ),
      }
    })
  }

  const filteredAssignments =
    assignmentFilter === 'All'
      ? assignments
      : assignments.filter((a) => a.status === assignmentFilter)

  const selectTab = (id) => {
    setActiveTab(id)
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#e9f0fb] text-[#11264a] relative overflow-x-clip">
      {/* Website-matched Scroll Progress Gold Line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#f2c253] via-[#fae08a] to-[#dfa12c] origin-left z-[90] pointer-events-none"
      />

      {/* Light Blurred School Campus Photo + Ambient Effects Backdrop */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <motion.img
          style={{ y: bgPhotoY }}
          src="/images/hero-campus.jpg"
          alt=""
          decoding="async"
          className="transform-gpu w-full h-[112%] -top-[4%] relative object-cover object-center blur-[8px] md:blur-[14px] scale-110 brightness-[1.12] saturate-[0.9] opacity-55 select-none"
        />

        {/* Light airy frosted wash keeping backdrop bright and serene */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#f6f9ff]/74 via-[#eef5fd]/64 to-[#dfecfb]/70" />

        {/* Faint Crest Watermark */}
        <div className="absolute right-[10%] top-[52%] -translate-y-1/2 opacity-[0.045] select-none">
          <SchoolCrest className="w-72 h-72 sm:w-96 sm:h-96 grayscale" />
        </div>

        {/* Soft Translucent Flowing Sky Ribbons */}
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 right-0 w-full h-64 opacity-70"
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

      {/* Shared Micro-Dot + Scroll-Parallax Orb Ambient Effects */}
      <AmbientBackground />

      {/* Top Glass Header */}
      <header className="sticky top-0 z-40 bg-white/75 backdrop-blur-2xl border-b border-white/80 shadow-[0_6px_26px_rgba(12,35,75,0.07)]">
        <div className="px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2.5 sm:gap-3">
          {/* Left Branding + Student Portal Pill */}
          <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-[#0c234b] hover:bg-white/80 transition-colors cursor-pointer shrink-0"
              aria-label="Toggle portal menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={onExit}
              className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer shrink-0"
              title="Return to School Website"
            >
              <SchoolCrest className="w-9 h-9 sm:w-11 sm:h-11 transition-transform duration-300 group-hover:scale-105" />
              <div className="leading-tight hidden sm:block">
                <div className="font-serif text-base sm:text-[18px] font-bold text-[#0c234b]">
                  Mary Jesus
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-[#2a4370]">
                  Senior Secondary School
                </div>
              </div>
            </button>

            <span className="hidden sm:block h-7 w-px bg-slate-200/90" />

            <div className="shimmer-sweep inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-lg bg-[#102c5e] text-white text-[11px] sm:text-[13px] font-semibold shadow-sm min-w-0">
              <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#f2c253] shrink-0" />
              <span className="truncate">Student Portal</span>
            </div>
          </div>

          {/* Right Notifications + Student Profile */}
          <div className="flex items-center gap-1.5 sm:gap-4 relative shrink-0">
            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v)
                  setProfileOpen(false)
                }}
                aria-label="Portal notifications"
                className="relative p-2 rounded-full text-[#1d355e] hover:bg-[#0c234b]/[0.06] transition-colors cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#f2c253] ring-2 ring-white animate-pulse" />
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    className="absolute right-0 mt-2 w-72 sm:w-80 max-w-[calc(100vw-1.5rem)] bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/90 p-3 z-50"
                  >
                    <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-100">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0c234b]">
                        Recent Alerts
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setNotifOpen(false)
                          selectTab('notice')
                        }}
                        className="text-xs font-semibold text-[#1b4383] hover:text-[#d9971f] cursor-pointer"
                      >
                        View All
                      </button>
                    </div>
                    <div className="mt-1 divide-y divide-slate-100">
                      {studentNotices.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            setNotifOpen(false)
                            selectTab('notice')
                          }}
                          className="w-full text-left px-2 py-2.5 rounded-lg hover:bg-[#f4f8ff] transition-colors cursor-pointer"
                        >
                          <p className="text-xs font-semibold text-[#0c234b]">
                            {n.title}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{n.date}</p>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((v) => !v)
                  setNotifOpen(false)
                }}
                className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-full hover:bg-[#0c234b]/[0.05] transition-colors cursor-pointer"
              >
                <img
                  src={STUDENT_PROFILE.avatar}
                  alt={STUDENT_PROFILE.name}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-[#f2c253]/80 shadow-xs bg-[#0c234b]"
                />
                <div className="hidden sm:block text-left leading-tight">
                  <div className="text-[13.5px] font-bold text-[#0c234b]">
                    {STUDENT_PROFILE.name}
                  </div>
                  <div className="text-[11.5px] font-medium text-[#4b6186]">
                    {STUDENT_PROFILE.classSection}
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
                    className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-1.5rem)] bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/90 p-2 z-50"
                  >
                    <div className="px-3 py-2.5 border-b border-slate-100">
                      <p className="text-xs font-bold text-[#0c234b]">
                        {STUDENT_PROFILE.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {STUDENT_PROFILE.rollNo} • {STUDENT_PROFILE.stream}
                      </p>
                    </div>
                    {onReplayLoader && (
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false)
                          onReplayLoader()
                        }}
                        className="w-full mt-1 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#173a73] hover:bg-[#f2f6fd] transition-colors cursor-pointer"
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
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile Horizontal Pill Nav */}
        <div className="lg:hidden px-3 sm:px-6 pt-1.5 pb-3 border-t border-slate-100/75 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
          {SIDEBAR_TABS.map((tab) => {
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
        {/* Desktop Left Navy Sidebar with Hero-Matched Light Streaks & Motes */}
        <aside className="hidden lg:flex flex-col justify-between w-60 shrink-0 bg-gradient-to-b from-[#0a1f45] via-[#102d60] to-[#071836] text-white relative overflow-hidden shadow-[4px_0_28px_rgba(12,35,75,0.16)]">
          {/* Subtle Diagonal Light Rays */}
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
            <line
              x1="-20"
              y1="210"
              x2="260"
              y2="410"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
            <path
              d="M-10,515 Q90,460 250,510"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.5"
            />
            <path
              d="M-10,545 Q110,490 250,540"
              fill="none"
              stroke="rgba(242,194,83,0.32)"
              strokeWidth="1.6"
            />
          </svg>

          {/* Subtle Floating Gold Motes */}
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

          <nav className="p-4 pt-6 space-y-1.5 relative z-10" aria-label="Portal Navigation">
            {SIDEBAR_TABS.map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`relative w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-white font-semibold'
                      : 'text-slate-200/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portalActiveSidebar"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-white/18 border border-white/25 shadow-[0_6px_18px_rgba(0,0,0,0.16)]"
                    />
                  )}
                  <Icon
                    className={`relative z-10 w-4.5 h-4.5 shrink-0 ${
                      active ? 'text-[#f2c253]' : 'text-slate-300'
                    }`}
                  />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="p-4 space-y-1.5 relative z-10 border-t border-white/10">
            {onReplayLoader && (
              <button
                type="button"
                onClick={onReplayLoader}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#f9d877]/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Intro Screen</span>
              </button>
            )}
            <button
              type="button"
              onClick={onExit}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-200/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#f2c253]" />
              <span>Return to Main Website</span>
            </button>
          </div>
        </aside>

        {/* Main Content Canvas */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-7 max-w-[1400px] w-full mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'attendance' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                {/* Row 1: Attendance Summary + Weekly Timetable */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
                  {/* Card 1: Attendance Summary */}
                  <Reveal delay={0.04} y={20} className="xl:col-span-4">
                    <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between group">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0c234b]/[0.06] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] transition-colors duration-300">
                          <CalendarCheck2 className="w-4.5 h-4.5" />
                        </span>
                        <h2 className="font-serif text-[19px] sm:text-[21px] font-bold text-[#0c234b]">
                          Attendance Summary
                        </h2>
                      </div>

                      <div className="mt-5 flex flex-col sm:flex-row xl:flex-row items-center justify-between gap-5">
                        <AttendanceDonut percentage={liveAttendancePct} ready={ready} />

                        <div className="w-full sm:flex-1 space-y-2.5 text-sm">
                          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl hover:bg-white/70 transition-colors">
                            <span className="inline-flex items-center gap-2 text-[#2e456c] font-medium">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#31b87d]" />
                              Present
                            </span>
                            <span className="font-semibold text-[#0c234b] tabular-nums">
                              {presentCount} Days
                            </span>
                          </div>
                          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl hover:bg-white/70 transition-colors">
                            <span className="inline-flex items-center gap-2 text-[#2e456c] font-medium">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#e6a62e]" />
                              Absent
                            </span>
                            <span className="font-semibold text-[#0c234b] tabular-nums">
                              {absentCount} Days
                            </span>
                          </div>
                          <div className="border-t border-[#0c234b]/10 pt-2.5 px-2.5 flex items-center justify-between">
                            <span className="font-bold text-[#0c234b]">Total</span>
                            <span className="font-bold text-[#0c234b] tabular-nums">
                              {totalCount} Days
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>

                  {/* Card 2: Weekly Timetable */}
                  <Reveal delay={0.1} y={20} className="xl:col-span-8">
                    <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6 group">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0c234b]/[0.06] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] transition-colors duration-300">
                            <CalendarDays className="w-4.5 h-4.5" />
                          </span>
                          <h2 className="font-serif text-[19px] sm:text-[21px] font-bold text-[#0c234b]">
                            Weekly Timetable
                          </h2>
                        </div>

                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/75 backdrop-blur-md border border-white text-xs font-semibold text-[#1d355e] shadow-xs">
                          <button
                            type="button"
                            onClick={() => changeWeek(-1)}
                            aria-label="Previous week"
                            className="p-0.5 rounded hover:bg-[#0c234b]/10 transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <span className="px-1">{currentWeek.range}</span>
                          <button
                            type="button"
                            onClick={() => changeWeek(1)}
                            aria-label="Next week"
                            className="p-0.5 rounded hover:bg-[#0c234b]/10 transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="overflow-x-auto rounded-xl border border-white/75 bg-white/38 backdrop-blur-md">
                        <AnimatePresence mode="wait" custom={weekDir}>
                          <motion.table
                            key={currentWeek.range}
                            initial={{ opacity: 0, x: weekDir > 0 ? 18 : -18 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: weekDir > 0 ? -18 : 18 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="w-full min-w-[600px] text-center border-collapse"
                          >
                            <thead>
                              <tr className="bg-[#0c234b]/[0.05] text-[#0c234b] border-b border-slate-200/70">
                                <th className="py-2.5 px-3 text-xs font-bold text-left">
                                  Time
                                </th>
                                {currentWeek.days.map((d) => (
                                  <th key={d.day} className="py-2 px-2">
                                    <div className="text-xs font-bold">{d.day}</div>
                                    <div className="text-[11px] font-medium text-[#4a628a]">
                                      {d.date}
                                    </div>
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200/50 text-[12.5px] sm:text-[13px]">
                              {currentWeek.rows.map((row) => (
                                <tr
                                  key={row.time}
                                  className="hover:bg-white/80 transition-colors"
                                >
                                  <td className="py-2.5 px-3 text-left font-bold text-[#0c234b] whitespace-nowrap tabular-nums">
                                    {row.time}
                                  </td>
                                  {row.subjects.map((sub, i) => (
                                    <td
                                      key={i}
                                      className="py-2.5 px-2 font-medium text-[#2c436b] whitespace-nowrap"
                                    >
                                      {sub}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </motion.table>
                        </AnimatePresence>
                      </div>
                    </div>
                  </Reveal>
                </div>

                {/* Row 2: Pending Assignments + Latest Notices + Upcoming Events */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-5 items-stretch">
                  {/* Card 3: Pending Assignments */}
                  <Reveal delay={0.14} y={22} className="xl:col-span-4">
                    <div className="h-full portal-glass-card rounded-2xl p-5 flex flex-col justify-between group">
                      <div>
                        <div className="flex items-center justify-between pb-3 border-b border-[#0c234b]/10">
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0c234b]/[0.06] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] transition-colors duration-300">
                              <BookOpen className="w-4 h-4" />
                            </span>
                            <h2 className="font-serif text-[18px] font-bold text-[#0c234b]">
                              Pending Assignments
                            </h2>
                          </div>
                          <button
                            type="button"
                            onClick={() => selectTab('assignments')}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#173a73] hover:text-[#d9971f] transition-colors cursor-pointer group/link"
                          >
                            <span>View All</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" />
                          </button>
                        </div>

                        <div className="mt-2.5 divide-y divide-slate-200/50">
                          {assignments.map((item) => (
                            <div
                              key={item.id}
                              className="py-3 px-2 rounded-xl flex items-center justify-between gap-3 hover:bg-white/55 transition-colors group/row"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="w-9 h-9 rounded-xl bg-[#fef6e4] text-[#d69620] group-hover/row:bg-[#0c234b] group-hover/row:text-[#f2c253] group-hover/row:scale-105 flex items-center justify-center shrink-0 transition-all duration-300">
                                  <FileText className="w-4 h-4" />
                                </span>
                                <div className="min-w-0">
                                  <p className="text-[13.5px] font-semibold text-[#0c234b] truncate">
                                    {item.title}
                                  </p>
                                  <p className="text-[11.5px] text-[#50668b]">
                                    {item.subject} &bull; Due: {item.due}
                                  </p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleAssignmentStatus(item.id)}
                                className={`shimmer-sweep shrink-0 px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                                  item.status === 'Pending'
                                    ? 'bg-[#fff2d2] text-[#a56b08] hover:bg-[#ffe7af]'
                                    : 'bg-emerald-100 text-emerald-700'
                                }`}
                              >
                                {item.status}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Reveal>

                  {/* Card 4: Latest Notices */}
                  <Reveal delay={0.18} y={22} className="xl:col-span-4">
                    <div className="h-full portal-glass-card rounded-2xl p-5 flex flex-col justify-between group">
                      <div>
                        <div className="flex items-center justify-between pb-3 border-b border-[#0c234b]/10">
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0c234b]/[0.06] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] transition-colors duration-300">
                              <Megaphone className="w-4 h-4" />
                            </span>
                            <h2 className="font-serif text-[18px] font-bold text-[#0c234b]">
                              Latest Notices
                            </h2>
                          </div>
                          <button
                            type="button"
                            onClick={() => selectTab('notice')}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#173a73] hover:text-[#d9971f] transition-colors cursor-pointer group/link"
                          >
                            <span>View All</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" />
                          </button>
                        </div>

                        <div className="mt-2.5 divide-y divide-slate-200/50">
                          {studentNotices.map((notice) => (
                            <button
                              key={notice.id}
                              type="button"
                              onClick={() => selectTab('notice')}
                              className="w-full py-3 flex items-start gap-2.5 text-left hover:bg-white/55 px-2 rounded-xl transition-colors cursor-pointer group/row"
                            >
                              <span className="w-2.5 h-2.5 rounded-full bg-[#e6a62e] group-hover/row:scale-125 group-hover/row:bg-[#0c234b] transition-all mt-1.5 shrink-0" />
                              <div>
                                <p className="text-[13.5px] font-semibold text-[#0c234b] leading-snug">
                                  {notice.title}
                                </p>
                                <p className="text-[11.5px] text-[#50668b] mt-0.5">
                                  {notice.date}
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Reveal>

                  {/* Card 5: Upcoming Events */}
                  <Reveal delay={0.22} y={22} className="md:col-span-2 xl:col-span-4">
                    <div className="h-full portal-glass-card rounded-2xl p-5 flex flex-col justify-between group">
                      <div>
                        <div className="flex items-center justify-between pb-3 border-b border-[#0c234b]/10">
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0c234b]/[0.06] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] transition-colors duration-300">
                              <CalendarDays className="w-4 h-4" />
                            </span>
                            <h2 className="font-serif text-[18px] font-bold text-[#0c234b]">
                              Upcoming Events
                            </h2>
                          </div>
                          <button
                            type="button"
                            onClick={() => selectTab('events')}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#173a73] hover:text-[#d9971f] transition-colors cursor-pointer group/link"
                          >
                            <span>View Calendar</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" />
                          </button>
                        </div>

                        <div className="mt-3 divide-y divide-slate-200/50">
                          {studentEvents.map((ev) => (
                            <button
                              key={ev.id}
                              type="button"
                              onClick={() => selectTab('events')}
                              className="w-full py-3.5 flex items-center gap-3.5 text-left hover:bg-white/55 px-2 rounded-xl transition-colors cursor-pointer group/row"
                            >
                              <div className="w-12 h-12 rounded-xl bg-[#fef6e4] border border-[#f5dfa9] group-hover/row:bg-[#0c234b] group-hover/row:border-[#0c234b] flex flex-col items-center justify-center shrink-0 transition-colors duration-300">
                                <span className="text-[11px] font-bold text-[#b87b12] group-hover/row:text-[#f2c253] uppercase leading-none">
                                  {ev.month}
                                </span>
                                <span className="text-[17px] font-extrabold text-[#0c234b] group-hover/row:text-white leading-tight">
                                  {ev.day}
                                </span>
                              </div>
                              <div>
                                <p className="text-[14px] font-bold text-[#0c234b]">
                                  {ev.title}
                                </p>
                                <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#50668b]">
                                  <MapPin className="w-3.5 h-3.5 text-[#d9971f]" />
                                  <span>{ev.venue}</span>
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </motion.div>
            )}

            {/* Focused Timetable Tab */}
            {activeTab === 'timetable' && (
              <motion.div
                key="timetable"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="portal-glass-card rounded-2xl p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#0c234b]">
                      Class XII – A Weekly Timetable
                    </h2>
                    <p className="text-xs text-[#4b6186] mt-0.5">
                      Session 2025–26 &bull; Science Stream
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/80 border border-white text-xs font-semibold text-[#1d355e]">
                      <button
                        type="button"
                        onClick={() => changeWeek(-1)}
                        aria-label="Previous week"
                        className="p-0.5 rounded hover:bg-[#0c234b]/10 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span>{currentWeek.range}</span>
                      <button
                        type="button"
                        onClick={() => changeWeek(1)}
                        aria-label="Next week"
                        className="p-0.5 rounded hover:bg-[#0c234b]/10 cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectTab('attendance')}
                      className="px-4 py-1.5 rounded-full border border-[#0c234b]/25 bg-white/75 text-xs font-semibold text-[#0c234b] hover:bg-[#0c234b] hover:text-white transition-colors cursor-pointer"
                    >
                      Overview
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto rounded-xl border border-white/75 bg-white/40 backdrop-blur-md">
                  <table className="w-full min-w-[600px] text-center border-collapse">
                    <thead>
                      <tr className="bg-[#0c234b]/[0.05] text-[#0c234b] border-b border-slate-200/70">
                        <th className="py-3 px-4 text-xs font-bold text-left">Time</th>
                        {currentWeek.days.map((d) => (
                          <th key={d.day} className="py-2.5 px-3">
                            <div className="text-xs font-bold">{d.day}</div>
                            <div className="text-[11px] text-[#4a628a]">{d.date}</div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/50 text-sm">
                      {currentWeek.rows.map((row) => (
                        <tr key={row.time} className="hover:bg-white/80 transition-colors">
                          <td className="py-3.5 px-4 text-left font-bold text-[#0c234b] tabular-nums">
                            {row.time}
                          </td>
                          {row.subjects.map((sub, idx) => (
                            <td key={idx} className="py-3.5 px-3 font-medium text-[#2c436b]">
                              {sub}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* Focused Assignments Tab */}
            {activeTab === 'assignments' && (
              <motion.div
                key="assignments"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="portal-glass-card rounded-2xl p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#0c234b]/10">
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#0c234b]">
                      Assignments &amp; Homework
                    </h2>
                    <p className="text-xs text-[#4b6186] mt-0.5">
                      Click any status pill to toggle submission state
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {['All', 'Pending', 'Submitted'].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setAssignmentFilter(f)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                          assignmentFilter === f
                            ? 'bg-[#0c234b] text-white'
                            : 'bg-white/75 text-[#28426f] border border-white'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {filteredAssignments.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-white/45 backdrop-blur-md border border-white/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/70 transition-colors group"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="w-10 h-10 rounded-xl bg-[#fef6e4] text-[#d69620] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                          <FileText className="w-5 h-5" />
                        </span>
                        <div>
                          <h3 className="font-bold text-sm sm:text-base text-[#0c234b]">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#50668b] mt-0.5">
                            {item.subject} &bull; Due: {item.due}
                          </p>
                          <p className="text-xs text-[#3b527a] mt-1.5">
                            {item.details}
                          </p>
                          {item.attachmentName && (
                            <button
                              type="button"
                              onClick={() =>
                                downloadAttachment(
                                  item.attachmentName,
                                  item.attachmentDataUrl,
                                  `${item.title}\nSubject: ${item.subject}\nDue: ${item.due}\n\n${item.details}`
                                )
                              }
                              className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#f4f8ff] border border-[#dce8fb] text-[11px] font-semibold text-[#143772] hover:bg-[#e7f0fd] cursor-pointer"
                            >
                              <Paperclip className="w-3 h-3 text-[#d9971f]" />
                              <span>{item.attachmentName}</span>
                              <Download className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleAssignmentStatus(item.id)}
                        className={`shimmer-sweep self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                          item.status === 'Pending'
                            ? 'bg-[#fff2d2] text-[#a56b08] hover:bg-[#ffe7af]'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {item.status === 'Submitted' && (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        )}
                        {item.status}
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Focused Notice Board Tab */}
            {activeTab === 'notice' && (
              <motion.div
                key="notice"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="portal-glass-card rounded-2xl p-5 sm:p-7"
              >
                <div className="flex items-center justify-between pb-4 border-b border-[#0c234b]/10">
                  <h2 className="font-serif text-2xl font-bold text-[#0c234b]">
                    Student Notice Board
                  </h2>
                  <button
                    type="button"
                    onClick={() => selectTab('attendance')}
                    className="px-4 py-1.5 rounded-full border border-[#0c234b]/25 bg-white/75 text-xs font-semibold text-[#0c234b] hover:bg-[#0c234b] hover:text-white transition-colors cursor-pointer"
                  >
                    Overview
                  </button>
                </div>
                <div className="mt-4 space-y-3">
                  {studentNotices.map((n) => (
                    <div
                      key={n.id}
                      className="p-4 rounded-2xl bg-white/45 backdrop-blur-md border border-white/80 hover:bg-white/70 transition-colors"
                    >
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#b87b12]">
                        {n.date}
                      </span>
                      <h3 className="mt-1 font-bold text-base text-[#0c234b]">
                        {n.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#384d70]">{n.body}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Focused Events Tab */}
            {activeTab === 'events' && (
              <motion.div
                key="events"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="portal-glass-card rounded-2xl p-5 sm:p-7"
              >
                <div className="flex items-center justify-between pb-4 border-b border-[#0c234b]/10">
                  <h2 className="font-serif text-2xl font-bold text-[#0c234b]">
                    Campus Events Calendar
                  </h2>
                  <button
                    type="button"
                    onClick={() => selectTab('attendance')}
                    className="px-4 py-1.5 rounded-full border border-[#0c234b]/25 bg-white/75 text-xs font-semibold text-[#0c234b] hover:bg-[#0c234b] hover:text-white transition-colors cursor-pointer"
                  >
                    Overview
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {studentEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="p-5 rounded-2xl bg-white/45 backdrop-blur-md border border-white/80 hover:bg-white/70 flex items-center gap-4 transition-colors group"
                    >
                      <div className="w-14 h-14 rounded-xl bg-[#fef6e4] border border-[#f5dfa9] group-hover:bg-[#0c234b] group-hover:border-[#0c234b] flex flex-col items-center justify-center shrink-0 transition-colors">
                        <span className="text-xs font-bold text-[#b87b12] group-hover:text-[#f2c253] uppercase">
                          {ev.month}
                        </span>
                        <span className="text-xl font-extrabold text-[#0c234b] group-hover:text-white leading-none">
                          {ev.day}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-[#0c234b]">
                          {ev.title}
                        </h3>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#50668b]">
                          <MapPin className="w-3.5 h-3.5 text-[#d9971f]" />
                          {ev.venue}
                        </p>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#50668b]">
                          <Clock className="w-3.5 h-3.5 text-[#d9971f]" />
                          {ev.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Slide-Over Sidebar Drawer (Outside z-10 stacking context so it layers cleanly above header) */}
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
                    STUDENT MENU
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                    aria-label="Close portal menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-4 space-y-1.5">
                  {SIDEBAR_TABS.map((tab) => {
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
                  <ArrowLeft className="w-4 h-4 text-[#f2c253]" />
                  <span>Back to School Website</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Smooth Back-to-Top Floating Button */}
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
