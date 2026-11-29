import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  Home,
  User,
  BookOpen,
  ClipboardList,
  CalendarCheck2,
  Layers,
  MessageSquare,
  Bell,
  LogOut,
  ChevronDown,
  Zap,
  UserCheck,
  FileUp,
  CalendarPlus,
  BarChart3,
  CalendarDays,
  Clock,
  FileText,
  ArrowRight,
  ArrowUp,
  RotateCcw,
  ArrowLeft,
  Users,
  GraduationCap,
  ListChecks,
  CheckCircle2,
  Pencil,
  Menu,
  X,
} from 'lucide-react'
import { SchoolCrest } from './SchoolCrest'
import { AmbientBackground } from './AmbientBackground'
import { lockPageScroll } from '../utils/scrollLock'
import { Reveal } from './Reveal'
import {
  usePortalState,
  resetPortalState,
  prependActivity,
  formatTimeNow,
  formatShortDate,
} from '../data/portalStore'
import {
  ProfileTab,
  ClassesTab,
  AssignmentsTab,
  AttendanceTab,
  ResourcesTab,
  CommunicationTab,
  NoticesTab,
  ReportsAndTasksModal,
} from './EmployeePortalTabs'

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'classes', label: 'My Classes', icon: BookOpen },
  { id: 'assignments', label: 'Assignments', icon: ClipboardList },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck2 },
  { id: 'resources', label: 'Academic Resources', icon: Layers },
  { id: 'communication', label: 'Communication', icon: MessageSquare },
  { id: 'notices', label: 'Notices & Circulars', icon: Bell },
]

const STAT_ICONS = {
  Users,
  GraduationCap,
  CalendarCheck2,
  ListChecks,
}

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
      const current = Math.round(from + (value - from) * eased)
      setCount(current)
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

export function EmployeePortal({ onExit, onReplayLoader, ready = true }) {
  const [state, updateState] = usePortalState()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showTopBtn, setShowTopBtn] = useState(false)

  // Deep-link triggers between Dashboard KPIs / Quick Actions / Tabs
  const [autoEditProfile, setAutoEditProfile] = useState(false)
  const [autoOpenAssignmentForm, setAutoOpenAssignmentForm] = useState(false)
  const [autoOpenResourceForm, setAutoOpenResourceForm] = useState(false)
  const [assignmentClassFilter, setAssignmentClassFilter] = useState('all')
  const [selectedAttendanceClassId, setSelectedAttendanceClassId] = useState(
    () => state.classes[0]?.id || 'cls-10a'
  )
  const [reportsOpen, setReportsOpen] = useState(false)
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

  // Computed live KPI values
  const totalStudents = state.classes.reduce(
    (sum, c) => sum + Number(c.students || 0),
    0
  )
  const myAttendancePct = Math.round(
    (state.myAttendance.presentDays /
      Math.max(1, state.myAttendance.totalDays)) *
      100
  )
  const activeAssignmentsCount = state.assignments.filter(
    (a) => a.status === 'Active'
  ).length
  const openTasksCount = state.tasks.filter((t) => !t.completed).length
  const pendingTasksCount = activeAssignmentsCount + openTasksCount
  const unreadNoticesCount = state.notices.filter((n) => !n.read).length

  const kpiCards = [
    {
      value: state.classes.length,
      suffix: '',
      label: 'My Classes',
      icon: 'Users',
      bgClass: 'bg-[#e6f0fc]/85 border-white/90',
      iconClass: 'bg-white/90 text-[#1c4b8f]',
      onClick: () => selectTab('classes'),
    },
    {
      value: totalStudents,
      suffix: '',
      label: 'Total Students',
      icon: 'GraduationCap',
      bgClass: 'bg-[#fdf4df]/85 border-white/90',
      iconClass: 'bg-white/90 text-[#d48b13]',
      onClick: () => selectTab('classes'),
    },
    {
      value: myAttendancePct,
      suffix: '%',
      label: 'My Attendance',
      icon: 'CalendarCheck2',
      bgClass: 'bg-[#e5f7ee]/85 border-white/90',
      iconClass: 'bg-white/90 text-[#1d9a61]',
      onClick: () => selectTab('attendance'),
    },
    {
      value: pendingTasksCount,
      suffix: '',
      label: 'Pending Tasks',
      icon: 'ListChecks',
      bgClass: 'bg-[#efecfb]/85 border-white/90',
      iconClass: 'bg-white/90 text-[#5b4eb8]',
      onClick: () => setReportsOpen(true),
    },
  ]

  /* --------------------------- Connected Handlers -------------------------- */

  const handleSaveProfile = (nextProfile) => {
    updateState((prev) => ({
      ...prev,
      profile: nextProfile,
      activities: prependActivity(
        prev.activities,
        `Updated faculty profile (${nextProfile.name})`,
        'bg-[#1c4b8f]'
      ),
    }))
    notify('Profile updated across portal')
  }

  const handleResetPortal = () => {
    resetPortalState()
    notify('Portal restored to initial demo data')
  }

  // Classes CRUD
  const handleAddClass = (payload) => {
    const id = `cls-${Date.now()}`
    updateState((prev) => ({
      ...prev,
      classes: [...prev.classes, { id, ...payload }],
      rosters: {
        ...prev.rosters,
        [id]: [
          { roll: '101', name: 'Sample Student 1', status: 'Present' },
          { roll: '102', name: 'Sample Student 2', status: 'Present' },
        ],
      },
      activities: prependActivity(
        prev.activities,
        `Added class – ${payload.name} (${payload.students} students)`,
        'bg-[#1c4b8f]'
      ),
    }))
    notify(`Created ${payload.name}`)
  }

  const handleUpdateClass = (id, payload) => {
    updateState((prev) => {
      const oldClass = prev.classes.find((c) => c.id === id)
      const oldName = oldClass?.name
      return {
        ...prev,
        classes: prev.classes.map((c) =>
          c.id === id ? { ...c, ...payload } : c
        ),
        assignments: prev.assignments.map((a) =>
          a.classId === id
            ? { ...a, className: payload.name, subject: payload.subject }
            : a
        ),
        resources: prev.resources.map((r) =>
          r.classId === id || (oldName && r.classLevel === oldName)
            ? { ...r, classId: id, classLevel: payload.name }
            : r
        ),
        schedule: prev.schedule.map((s) =>
          s.classId === id ? { ...s, room: payload.room } : s
        ),
        attendanceLogs: prev.attendanceLogs.map((l) =>
          l.classId === id ? { ...l, className: payload.name } : l
        ),
        activities: prependActivity(
          prev.activities,
          `Updated class details – ${payload.name}`,
          'bg-[#1c4b8f]'
        ),
      }
    })
    notify(`Updated ${payload.name}`)
  }

  const handleDeleteClass = (id) => {
    const removed = state.classes.find((c) => c.id === id)
    updateState((prev) => {
      const nextRosters = { ...prev.rosters }
      delete nextRosters[id]
      return {
        ...prev,
        classes: prev.classes.filter((c) => c.id !== id),
        rosters: nextRosters,
        schedule: prev.schedule.filter((s) => s.classId !== id),
        activities: prependActivity(
          prev.activities,
          `Removed class – ${removed?.name || id}`,
          'bg-[#e37c24]'
        ),
      }
    })
    notify(`Removed ${removed?.name || 'class'}`)
  }

  // Schedule CRUD
  const handleAddSchedule = (slot) => {
    updateState((prev) => ({
      ...prev,
      schedule: [
        ...prev.schedule.map((s) =>
          slot.highlight ? { ...s, highlight: false } : s
        ),
        { id: Date.now(), ...slot },
      ],
      activities: prependActivity(
        prev.activities,
        `Scheduled session – ${slot.session} (${slot.time})`,
        'bg-[#1c4b8f]'
      ),
    }))
    notify('Added session to today’s schedule')
  }

  const handleUpdateSchedule = (id, slot) => {
    updateState((prev) => ({
      ...prev,
      schedule: prev.schedule.map((s) => {
        if (s.id === id) return { ...s, ...slot }
        return slot.highlight ? { ...s, highlight: false } : s
      }),
      activities: prependActivity(
        prev.activities,
        `Updated schedule – ${slot.session}`,
        'bg-[#1c4b8f]'
      ),
    }))
    notify('Schedule updated')
  }

  const handleDeleteSchedule = (id) => {
    updateState((prev) => ({
      ...prev,
      schedule: prev.schedule.filter((s) => s.id !== id),
      activities: prependActivity(
        prev.activities,
        'Removed session from today’s schedule',
        'bg-[#e37c24]'
      ),
    }))
    notify('Session removed from schedule')
  }

  // Assignments CRUD
  const handleCreateAssignment = (payload, alsoNotify) => {
    const newItem = {
      id: Date.now(),
      ...payload,
      studentStatus: payload.status === 'Completed' ? 'Submitted' : 'Pending',
      submissionsCount: 0,
      createdAt: formatShortDate(),
    }
    updateState((prev) => {
      const nextNotices = alsoNotify
        ? [
            {
              id: Date.now() + 1,
              title: `New Assignment: ${payload.title}`,
              summary: `${payload.className} (${payload.subject}) — Due ${formatShortDate(payload.due)}. ${payload.details}`,
              date: formatShortDate(),
              audience: 'All Staff & Students',
              category: 'General',
              attachmentName: payload.attachmentName || '',
              attachmentDataUrl: payload.attachmentDataUrl || '',
              read: false,
            },
            ...prev.notices,
          ]
        : prev.notices

      return {
        ...prev,
        assignments: [newItem, ...prev.assignments],
        notices: nextNotices,
        activities: prependActivity(
          prev.activities,
          `Assignment created – ${payload.title} (${payload.className})`,
          'bg-[#28a76c]'
        ),
      }
    })
    notify(
      alsoNotify
        ? 'Assignment created and posted to Student Notices'
        : 'Assignment created'
    )
  }

  const handleUpdateAssignment = (id, payload) => {
    updateState((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) =>
        a.id === id
          ? {
              ...a,
              ...payload,
              studentStatus:
                payload.status === 'Completed' ? 'Submitted' : 'Pending',
            }
          : a
      ),
      activities: prependActivity(
        prev.activities,
        `Assignment updated – ${payload.title}`,
        'bg-[#1c4b8f]'
      ),
    }))
    notify('Assignment updated')
  }

  const handleToggleAssignmentStatus = (id) => {
    const target = state.assignments.find((a) => a.id === id)
    if (!target) return
    const nextStatus = target.status === 'Active' ? 'Completed' : 'Active'
    updateState((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) =>
        a.id === id
          ? {
              ...a,
              status: nextStatus,
              studentStatus:
                nextStatus === 'Completed' ? 'Submitted' : 'Pending',
            }
          : a
      ),
      activities: prependActivity(
        prev.activities,
        `Marked "${target.title}" as ${nextStatus}`,
        nextStatus === 'Completed' ? 'bg-[#28a76c]' : 'bg-[#e37c24]'
      ),
    }))
    notify(`Assignment marked ${nextStatus}`)
  }

  const handleDeleteAssignment = (id) => {
    const target = state.assignments.find((a) => a.id === id)
    updateState((prev) => ({
      ...prev,
      assignments: prev.assignments.filter((a) => a.id !== id),
      activities: prependActivity(
        prev.activities,
        `Deleted assignment – ${target?.title || id}`,
        'bg-[#e37c24]'
      ),
    }))
    notify('Assignment deleted')
  }

  // Attendance Handlers
  const handleToggleStudent = (classId, roll) => {
    updateState((prev) => {
      const list = prev.rosters[classId] || []
      return {
        ...prev,
        rosters: {
          ...prev.rosters,
          [classId]: list.map((s) =>
            s.roll === roll
              ? { ...s, status: s.status === 'Present' ? 'Absent' : 'Present' }
              : s
          ),
        },
      }
    })
  }

  const handleMarkAllPresent = (classId) => {
    updateState((prev) => {
      const list = prev.rosters[classId] || []
      return {
        ...prev,
        rosters: {
          ...prev.rosters,
          [classId]: list.map((s) => ({ ...s, status: 'Present' })),
        },
      }
    })
    notify('Marked all students in roster as Present')
  }

  const handleAddStudent = (classId, student) => {
    updateState((prev) => {
      const list = prev.rosters[classId] || []
      return {
        ...prev,
        rosters: {
          ...prev.rosters,
          [classId]: [...list, student],
        },
        classes: prev.classes.map((c) =>
          c.id === classId ? { ...c, students: Number(c.students || 0) + 1 } : c
        ),
        activities: prependActivity(
          prev.activities,
          `Added student ${student.name} (#${student.roll})`,
          'bg-[#1c4b8f]'
        ),
      }
    })
    notify(`Added ${student.name} to class roster`)
  }

  const handleRemoveStudent = (classId, roll) => {
    const target = (state.rosters[classId] || []).find((s) => s.roll === roll)
    updateState((prev) => {
      const list = prev.rosters[classId] || []
      return {
        ...prev,
        rosters: {
          ...prev.rosters,
          [classId]: list.filter((s) => s.roll !== roll),
        },
        classes: prev.classes.map((c) =>
          c.id === classId
            ? { ...c, students: Math.max(0, Number(c.students || 1) - 1) }
            : c
        ),
        activities: prependActivity(
          prev.activities,
          `Removed student ${target?.name || `#${roll}`} from roster`,
          'bg-[#e37c24]'
        ),
      }
    })
    notify('Student removed from class roster')
  }

  const handleSaveAttendance = (classId, className) => {
    const list = state.rosters[classId] || []
    const present = list.filter((s) => s.status === 'Present').length
    const rate = list.length ? Math.round((present / list.length) * 100) : 0
    const ananya = list.find(
      (s) =>
        s.roll === '104' &&
        s.name.toLowerCase().includes('ananya')
    )
    const entry = {
      id: Date.now(),
      classId,
      className,
      present,
      total: list.length,
      rate,
      ananyaStatus: ananya?.status || null,
      savedAt: formatTimeNow(),
    }
    updateState((prev) => ({
      ...prev,
      attendanceLogs: [
        entry,
        ...prev.attendanceLogs.filter((l) => l.classId !== classId),
      ],
      activities: prependActivity(
        prev.activities,
        `Attendance saved for ${className} (${present}/${list.length} present)`,
        'bg-[#1c4b8f]'
      ),
    }))
    notify(`Attendance saved for ${className} (${rate}%)`)
  }

  const handleDeleteAttendanceLog = (logId) => {
    updateState((prev) => ({
      ...prev,
      attendanceLogs: prev.attendanceLogs.filter((l) => l.id !== logId),
    }))
    notify('Attendance snapshot deleted')
  }

  const handleToggleMyAttendance = () => {
    const nextChecked = !state.myAttendance.checkedInToday
    updateState((prev) => {
      const m = prev.myAttendance
      const updated = nextChecked
        ? {
            presentDays: m.presentDays + 1,
            totalDays: m.totalDays + 1,
            checkedInToday: true,
          }
        : {
            presentDays: Math.max(1, m.presentDays - 1),
            totalDays: Math.max(1, m.totalDays - 1),
            checkedInToday: false,
          }
      return {
        ...prev,
        myAttendance: updated,
        activities: prependActivity(
          prev.activities,
          nextChecked
            ? 'Checked in faculty attendance for today'
            : 'Reverted today’s faculty check-in',
          'bg-[#28a76c]'
        ),
      }
    })
    notify(
      nextChecked
        ? 'Checked in Present today!'
        : 'Today’s check-in undone'
    )
  }

  // Resources CRUD
  const handleAddResource = (payload) => {
    updateState((prev) => ({
      ...prev,
      resources: [
        {
          id: Date.now(),
          ...payload,
          uploaded: formatTimeNow(),
        },
        ...prev.resources,
      ],
      activities: prependActivity(
        prev.activities,
        `Uploaded study material – ${payload.title} (${payload.classLevel})`,
        'bg-[#e37c24]'
      ),
    }))
    notify('Study material uploaded')
  }

  const handleUpdateResource = (id, payload) => {
    updateState((prev) => ({
      ...prev,
      resources: prev.resources.map((r) =>
        r.id === id ? { ...r, ...payload } : r
      ),
      activities: prependActivity(
        prev.activities,
        `Updated study material – ${payload.title}`,
        'bg-[#e37c24]'
      ),
    }))
    notify('Study material updated')
  }

  const handleDeleteResource = (id) => {
    const target = state.resources.find((r) => r.id === id)
    updateState((prev) => ({
      ...prev,
      resources: prev.resources.filter((r) => r.id !== id),
      activities: prependActivity(
        prev.activities,
        `Deleted study material – ${target?.title || id}`,
        'bg-[#e37c24]'
      ),
    }))
    notify('Resource deleted')
  }

  // Communication Broadcasts
  const handleSendBroadcast = (payload, alsoPublishNotice) => {
    const broadcast = {
      id: Date.now(),
      ...payload,
      sentAt: formatTimeNow(),
    }
    updateState((prev) => {
      const nextNotices = alsoPublishNotice
        ? [
            {
              id: Date.now() + 1,
              title: payload.title,
              summary: payload.message,
              date: formatShortDate(),
              audience:
                payload.audience === 'Faculty & Staff'
                  ? 'Faculty Only'
                  : 'All Staff & Students',
              category: 'General',
              attachmentName: '',
              attachmentDataUrl: '',
              read: false,
            },
            ...prev.notices,
          ]
        : prev.notices
      return {
        ...prev,
        broadcasts: [broadcast, ...prev.broadcasts],
        notices: nextNotices,
        activities: prependActivity(
          prev.activities,
          `Announcement sent to ${payload.audience}: ${payload.title}`,
          'bg-[#1c4b8f]'
        ),
      }
    })
    notify(
      alsoPublishNotice
        ? 'Broadcast sent & mirrored to Notices'
        : 'Announcement sent to class stream'
    )
  }

  const handleDeleteBroadcast = (id) => {
    updateState((prev) => ({
      ...prev,
      broadcasts: prev.broadcasts.filter((b) => b.id !== id),
    }))
    notify('Broadcast deleted')
  }

  // Notices & Events CRUD
  const handleAddNotice = (payload) => {
    updateState((prev) => ({
      ...prev,
      notices: [{ id: Date.now(), ...payload, read: false }, ...prev.notices],
      activities: prependActivity(
        prev.activities,
        `Published circular – ${payload.title}`,
        'bg-[#28a76c]'
      ),
    }))
    notify('Notice published')
  }

  const handleUpdateNotice = (id, payload) => {
    updateState((prev) => ({
      ...prev,
      notices: prev.notices.map((n) => (n.id === id ? { ...n, ...payload } : n)),
      activities: prependActivity(
        prev.activities,
        `Updated circular – ${payload.title}`,
        'bg-[#1c4b8f]'
      ),
    }))
    notify('Circular updated')
  }

  const handleDeleteNotice = (id) => {
    const target = state.notices.find((n) => n.id === id)
    updateState((prev) => ({
      ...prev,
      notices: prev.notices.filter((n) => n.id !== id),
      activities: prependActivity(
        prev.activities,
        `Deleted notice – ${target?.title || id}`,
        'bg-[#e37c24]'
      ),
    }))
    notify('Circular deleted')
  }

  const handleMarkAllNoticesRead = () => {
    updateState((prev) => ({
      ...prev,
      notices: prev.notices.map((n) => ({ ...n, read: true })),
    }))
  }

  const handleAddEvent = (ev) => {
    updateState((prev) => ({
      ...prev,
      events: [{ id: Date.now(), ...ev }, ...prev.events],
      activities: prependActivity(
        prev.activities,
        `Added campus event – ${ev.title}`,
        'bg-[#28a76c]'
      ),
    }))
    notify('Campus event added')
  }

  const handleUpdateEvent = (id, ev) => {
    updateState((prev) => ({
      ...prev,
      events: prev.events.map((e) => (e.id === id ? { ...e, ...ev } : e)),
      activities: prependActivity(
        prev.activities,
        `Updated campus event – ${ev.title}`,
        'bg-[#1c4b8f]'
      ),
    }))
    notify('Campus event updated')
  }

  const handleDeleteEvent = (id) => {
    updateState((prev) => ({
      ...prev,
      events: prev.events.filter((e) => e.id !== id),
    }))
    notify('Campus event deleted')
  }

  // Tasks Handlers
  const handleToggleTask = (id) => {
    updateState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    }))
  }

  const handleAddTask = (payload) => {
    updateState((prev) => ({
      ...prev,
      tasks: [{ id: Date.now(), ...payload, completed: false }, ...prev.tasks],
      activities: prependActivity(
        prev.activities,
        `Added staff task – ${payload.title}`,
        'bg-[#1c4b8f]'
      ),
    }))
    notify('Task added to checklist')
  }

  const handleDeleteTask = (id) => {
    updateState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }))
    notify('Task removed')
  }

  // Dashboard Quick Actions (deep-linked to open target tool immediately)
  const quickActions = [
    {
      label: 'Mark Attendance',
      icon: UserCheck,
      onClick: () => selectTab('attendance'),
    },
    {
      label: 'Upload Materials',
      icon: FileUp,
      onClick: () => {
        setAutoOpenResourceForm(true)
        selectTab('resources')
      },
    },
    {
      label: 'Create Assignment',
      icon: CalendarPlus,
      onClick: () => {
        setAssignmentClassFilter('all')
        setAutoOpenAssignmentForm(true)
        selectTab('assignments')
      },
    },
    {
      label: 'View Reports',
      icon: BarChart3,
      onClick: () => setReportsOpen(true),
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-[#e9f0fb] text-[#11264a] relative overflow-x-clip">
      {/* Scroll Progress Gold Line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#f2c253] via-[#fae08a] to-[#dfa12c] origin-left z-[90] pointer-events-none"
      />

      {/* Light Blurred School Campus Backdrop */}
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

      {/* Shared Micro-Dot + Scroll-Parallax Orb Ambient Effects */}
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
              aria-label="Toggle employee menu"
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

          {/* Right Notifications + Employee Profile */}
          <div className="flex items-center gap-2 sm:gap-4 relative shrink-0 ml-2">
            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v)
                  setProfileOpen(false)
                }}
                aria-label="Employee notifications"
                className="relative p-2 rounded-full text-[#1d355e] hover:bg-[#0c234b]/[0.06] transition-colors cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                {unreadNoticesCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#f2c253] text-[#0c234b] text-[10px] font-extrabold flex items-center justify-center ring-2 ring-white">
                    {unreadNoticesCount}
                  </span>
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
                        Staff Circulars ({unreadNoticesCount} unread)
                      </span>
                      <div className="flex items-center gap-2">
                        {unreadNoticesCount > 0 && (
                          <button
                            type="button"
                            onClick={handleMarkAllNoticesRead}
                            className="text-[11px] font-semibold text-[#50668b] hover:text-[#0c234b] cursor-pointer"
                          >
                            Mark read
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => selectTab('notices')}
                          className="text-xs font-semibold text-[#1b4383] hover:text-[#d9971f] cursor-pointer"
                        >
                          Manage
                        </button>
                      </div>
                    </div>
                    <div className="mt-1 divide-y divide-slate-100 max-h-64 overflow-y-auto">
                      {state.notices.slice(0, 5).map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            updateState((prev) => ({
                              ...prev,
                              notices: prev.notices.map((item) =>
                                item.id === n.id
                                  ? { ...item, read: true }
                                  : item
                              ),
                            }))
                            selectTab('notices')
                          }}
                          className="w-full text-left px-2 py-2.5 rounded-lg hover:bg-[#f4f8ff] transition-colors cursor-pointer flex items-start justify-between gap-2"
                        >
                          <div>
                            <p className="text-xs font-semibold text-[#0c234b]">
                              {n.title}
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {n.date}
                            </p>
                          </div>
                          {!n.read && (
                            <span className="w-2 h-2 rounded-full bg-[#d9971f] mt-1 shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((v) => !v)
                  setNotifOpen(false)
                }}
                className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-full hover:bg-[#0c234b]/[0.05] transition-colors cursor-pointer"
              >
                {state.profile.avatar ? (
                  <img
                    src={state.profile.avatar}
                    alt={state.profile.name}
                    className="w-8 h-8 rounded-full object-cover border border-[#f2c253] shrink-0"
                  />
                ) : (
                  <span className="w-8 h-8 rounded-full bg-[#e6eefb] border border-[#c8daf5] text-[#0c234b] flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </span>
                )}
                <span className="hidden sm:inline text-[13.5px] font-bold text-[#0c234b]">
                  {state.profile.name}
                </span>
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
                        {state.profile.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {state.profile.role} &bull; {state.profile.empId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setAutoEditProfile(true)
                        selectTab('profile')
                      }}
                      className="w-full mt-1 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#173a73] hover:bg-[#f2f6fd] transition-colors cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5 text-[#d9971f]" />
                      Edit My Profile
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

          <nav className="p-4 pt-6 space-y-1.5 relative z-10" aria-label="Employee Portal Navigation">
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
                      layoutId="empActiveSidebar"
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
                  {tab.id === 'assignments' && activeAssignmentsCount > 0 && (
                    <span className="relative z-10 px-1.5 py-0.5 rounded-full bg-[#f2c253] text-[#0c234b] text-[10px] font-extrabold">
                      {activeAssignmentsCount}
                    </span>
                  )}
                  {tab.id === 'notices' && unreadNoticesCount > 0 && (
                    <span className="relative z-10 px-1.5 py-0.5 rounded-full bg-[#f2c253] text-[#0c234b] text-[10px] font-extrabold">
                      {unreadNoticesCount}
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

        {/* Main Content Area */}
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
                {/* Welcome Banner Card */}
                <Reveal delay={0.02} y={16}>
                  <div className="relative rounded-2xl overflow-hidden portal-glass-card min-h-[145px] sm:min-h-[160px] flex items-center justify-between">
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
                        {state.profile.name}
                      </h1>
                      <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#3b527a]">
                        Employee Portal &ndash; Mary Jesus Senior Secondary
                        School
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setAutoEditProfile(true)
                          selectTab('profile')
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 border border-white text-[#0c234b] text-xs font-bold shadow-xs hover:bg-[#0c234b] hover:text-white transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3 h-3 text-[#d9971f]" />
                        Edit Own Profile
                      </button>
                    </div>
                  </div>
                </Reveal>

                {/* 4 Connected Live KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {kpiCards.map((stat, idx) => {
                    const Icon = STAT_ICONS[stat.icon]
                    return (
                      <Reveal key={stat.label} delay={0.05 + idx * 0.04} y={18}>
                        <button
                          type="button"
                          onClick={stat.onClick}
                          className={`w-full text-left rounded-2xl backdrop-blur-xl border shadow-[0_12px_30px_rgba(12,35,75,0.06)] p-4 sm:p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-all cursor-pointer ${stat.bgClass}`}
                        >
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
                        </button>
                      </Reveal>
                    )
                  })}
                </div>

                {/* Middle Row: Quick Actions + Today's Schedule */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  {/* Quick Actions */}
                  <Reveal delay={0.12} y={20} className="lg:col-span-6">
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

                  {/* Today's Schedule */}
                  <Reveal delay={0.16} y={20} className="lg:col-span-6">
                    <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6">
                      <div className="flex items-center justify-between pb-3 border-b border-[#0c234b]/10">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#fff7e2] text-[#d9971f]">
                            <CalendarDays className="w-4.5 h-4.5" />
                          </span>
                          <h2 className="font-serif text-[19px] sm:text-[21px] font-bold text-[#0c234b]">
                            Today&apos;s Schedule
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => selectTab('classes')}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#173a73] hover:text-[#d9971f] transition-colors cursor-pointer group"
                        >
                          <span>Manage</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </div>

                      <div className="mt-3.5 space-y-2">
                        {state.schedule.slice(0, 4).map((slot) => (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={() => {
                              if (slot.classId) {
                                setSelectedAttendanceClassId(slot.classId)
                                selectTab('attendance')
                              } else {
                                selectTab('classes')
                              }
                            }}
                            className={`w-full text-left rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 transition-colors cursor-pointer ${
                              slot.highlight
                                ? 'bg-[#e5effc]/85 border border-white'
                                : 'bg-white/45 border border-white/75 hover:bg-white/75'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold text-[#0c234b] tabular-nums">
                              <span className="w-2 h-2 rounded-full bg-[#e6a62e]" />
                              <span>{slot.time}</span>
                            </div>
                            <span className="text-xs sm:text-[13.5px] font-bold text-[#143772]">
                              {slot.session}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </div>

                {/* Bottom Row: Notices & Circulars + Recent Activities */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  {/* Notices & Circulars */}
                  <Reveal delay={0.2} y={22} className="lg:col-span-6">
                    <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6">
                      <div className="flex items-center justify-between pb-3 border-b border-[#0c234b]/10">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#fff7e2] text-[#d9971f]">
                            <Bell className="w-4.5 h-4.5" />
                          </span>
                          <h2 className="font-serif text-[19px] sm:text-[21px] font-bold text-[#0c234b]">
                            Notices &amp; Circulars
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => selectTab('notices')}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#173a73] hover:text-[#d9971f] transition-colors cursor-pointer group"
                        >
                          <span>View All</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </div>

                      <div className="mt-2.5 divide-y divide-slate-200/50">
                        {state.notices.slice(0, 4).map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => selectTab('notices')}
                            className="w-full py-3 px-2 rounded-xl flex items-start sm:items-center justify-between gap-3 text-left hover:bg-white/60 transition-colors cursor-pointer group"
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <span className="w-9 h-9 rounded-xl bg-[#e9f1fc] text-[#143772] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                                <FileText className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="text-[13.5px] font-bold text-[#0c234b]">
                                  {n.title}
                                </p>
                                <p className="text-[11.5px] text-[#50668b] mt-0.5 line-clamp-1">
                                  {n.summary}
                                </p>
                              </div>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#50668b] whitespace-nowrap shrink-0">
                              <CalendarDays className="w-3.5 h-3.5 text-[#d9971f]" />
                              {n.date}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </Reveal>

                  {/* Live Recent Activities Timeline */}
                  <Reveal delay={0.24} y={22} className="lg:col-span-6">
                    <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6">
                      <div className="flex items-center justify-between pb-3 border-b border-[#0c234b]/10">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#fff7e2] text-[#d9971f]">
                            <Clock className="w-4.5 h-4.5" />
                          </span>
                          <h2 className="font-serif text-[19px] sm:text-[21px] font-bold text-[#0c234b]">
                            Recent Activities
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => setReportsOpen(true)}
                          className="text-xs font-semibold text-[#173a73] hover:text-[#d9971f] cursor-pointer"
                        >
                          View Reports &rarr;
                        </button>
                      </div>

                      <div className="mt-4 relative pl-6 space-y-4 before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-slate-200/80">
                        {state.activities.slice(0, 5).map((act) => (
                          <div key={act.id} className="relative">
                            <span
                              className={`absolute -left-[20px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-white/90 ${act.dotColor}`}
                            />
                            <p className="text-[13.5px] font-bold text-[#0c234b]">
                              {act.text}
                            </p>
                            <p className="text-[11.5px] font-medium text-[#50668b] mt-0.5">
                              {act.time}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </div>
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <ProfileTab
                profile={state.profile}
                classesCount={state.classes.length}
                totalStudents={totalStudents}
                attendancePct={myAttendancePct}
                autoEdit={autoEditProfile}
                onConsumeAutoEdit={() => setAutoEditProfile(false)}
                onSaveProfile={handleSaveProfile}
                onResetPortal={handleResetPortal}
                onBackDashboard={() => selectTab('dashboard')}
                notify={notify}
              />
            )}

            {activeTab === 'classes' && (
              <ClassesTab
                classes={state.classes}
                schedule={state.schedule}
                rosters={state.rosters}
                onAddClass={handleAddClass}
                onUpdateClass={handleUpdateClass}
                onDeleteClass={handleDeleteClass}
                onAddSchedule={handleAddSchedule}
                onUpdateSchedule={handleUpdateSchedule}
                onDeleteSchedule={handleDeleteSchedule}
                onJumpAttendance={(cid) => {
                  setSelectedAttendanceClassId(cid)
                  selectTab('attendance')
                }}
                onJumpAssignments={(cid) => {
                  setAssignmentClassFilter(cid)
                  selectTab('assignments')
                }}
                onBackDashboard={() => selectTab('dashboard')}
              />
            )}

            {activeTab === 'assignments' && (
              <AssignmentsTab
                assignments={state.assignments}
                classes={state.classes}
                initialClassFilter={assignmentClassFilter}
                autoOpenForm={autoOpenAssignmentForm}
                onConsumeAutoOpen={() => setAutoOpenAssignmentForm(false)}
                onCreateAssignment={handleCreateAssignment}
                onUpdateAssignment={handleUpdateAssignment}
                onDeleteAssignment={handleDeleteAssignment}
                onToggleStatus={handleToggleAssignmentStatus}
                onBackDashboard={() => selectTab('dashboard')}
                notify={notify}
              />
            )}

            {activeTab === 'attendance' && (
              <AttendanceTab
                classes={state.classes}
                rosters={state.rosters}
                attendanceLogs={state.attendanceLogs}
                myAttendance={state.myAttendance}
                selectedClassId={selectedAttendanceClassId}
                onSelectClassId={setSelectedAttendanceClassId}
                onToggleStudent={handleToggleStudent}
                onMarkAllPresent={handleMarkAllPresent}
                onAddStudent={handleAddStudent}
                onRemoveStudent={handleRemoveStudent}
                onSaveAttendance={handleSaveAttendance}
                onDeleteAttendanceLog={handleDeleteAttendanceLog}
                onToggleMyAttendance={handleToggleMyAttendance}
                onBackDashboard={() => selectTab('dashboard')}
              />
            )}

            {activeTab === 'resources' && (
              <ResourcesTab
                resources={state.resources}
                classes={state.classes}
                autoOpenForm={autoOpenResourceForm}
                onConsumeAutoOpen={() => setAutoOpenResourceForm(false)}
                onAddResource={handleAddResource}
                onUpdateResource={handleUpdateResource}
                onDeleteResource={handleDeleteResource}
                onBackDashboard={() => selectTab('dashboard')}
                notify={notify}
              />
            )}

            {activeTab === 'communication' && (
              <CommunicationTab
                classes={state.classes}
                broadcasts={state.broadcasts}
                onSendBroadcast={handleSendBroadcast}
                onDeleteBroadcast={handleDeleteBroadcast}
                onBackDashboard={() => selectTab('dashboard')}
              />
            )}

            {activeTab === 'notices' && (
              <NoticesTab
                notices={state.notices}
                events={state.events}
                onAddNotice={handleAddNotice}
                onUpdateNotice={handleUpdateNotice}
                onDeleteNotice={handleDeleteNotice}
                onAddEvent={handleAddEvent}
                onUpdateEvent={handleUpdateEvent}
                onDeleteEvent={handleDeleteEvent}
                onBackDashboard={() => selectTab('dashboard')}
                notify={notify}
              />
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Drawer (Outside z-10 wrapper so header cannot overlap) */}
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
                    EMPLOYEE MENU
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                    aria-label="Close employee menu"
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

      {/* Connected Tasks & Reports Modal */}
      <ReportsAndTasksModal
        open={reportsOpen}
        onClose={() => setReportsOpen(false)}
        state={state}
        onToggleTask={handleToggleTask}
        onAddTask={handleAddTask}
        onDeleteTask={handleDeleteTask}
        onJumpTab={selectTab}
      />

      {/* Live Action Feedback Toast */}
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
