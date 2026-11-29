import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  CheckCircle2,
  GraduationCap,
  Lock,
  Bell,
  CalendarDays,
  MapPin,
  Clock,
} from 'lucide-react'
import { LATEST_NOTICES } from '../data/schoolData'
import { lockPageScroll } from '../utils/scrollLock'

function ModalShell({ open, onClose, title, subtitle, children }) {
  useEffect(() => {
    if (!open) return
    const unlockScroll = lockPageScroll()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-4 bg-[#061229]/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[90dvh] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-[#0c234b] to-[#163a74] px-5 sm:px-6 py-4 text-white flex items-start justify-between gap-4 shrink-0">
              <div>
                {subtitle && (
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#f2c253]">
                    {subtitle}
                  </p>
                )}
                <h3 className="font-serif text-lg sm:text-xl font-bold mt-0.5">{title}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6 overflow-y-auto overscroll-contain flex-1">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function AdmissionsModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const resetAndClose = () => {
    setSubmitted(false)
    onClose()
  }

  return (
    <ModalShell
      open={open}
      onClose={resetAndClose}
      subtitle="Academic Session 2025–26"
      title="Admission Enquiry Form"
    >
      {submitted ? (
        <div className="text-center py-6">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="mt-4 font-serif text-xl font-bold text-[#0c234b]">
            Enquiry Submitted Successfully
          </h4>
          <p className="mt-2 text-sm text-slate-600">
            Thank you for choosing Mary Jesus Senior Secondary School. Our
            admissions counsellor will contact you within one working day.
          </p>
          <button
            type="button"
            onClick={resetAndClose}
            className="mt-6 px-6 py-2.5 rounded-full bg-[#0c234b] text-white text-sm font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#1b335c] mb-1">
                Student Full Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Aarav Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0c234b]/25 focus:border-[#0c234b]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1b335c] mb-1">
                Applying For Grade
              </label>
              <select
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0c234b]/25 focus:border-[#0c234b] bg-white"
              >
                <option value="">Select Class</option>
                <option>Nursery – KG</option>
                <option>Classes I – V</option>
                <option>Classes VI – VIII</option>
                <option>Class IX – X</option>
                <option>Class XI (Science / Commerce / Humanities)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#1b335c] mb-1">
                Parent / Guardian Name
              </label>
              <input
                type="text"
                required
                placeholder="Parent full name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0c234b]/25 focus:border-[#0c234b]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1b335c] mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0c234b]/25 focus:border-[#0c234b]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1b335c] mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="parent@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0c234b]/25 focus:border-[#0c234b]"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#f4c658] to-[#dfa12c] text-[#0c234b] font-bold text-sm shadow-md hover:brightness-105 transition-all cursor-pointer"
          >
            <GraduationCap className="w-4.5 h-4.5" />
            Submit Admission Enquiry
          </button>
        </form>
      )}
    </ModalShell>
  )
}

export function PortalModal({
  mode,
  onClose,
  onStudentLogin,
  onEmployeeLogin,
  onPrincipalLogin,
  employeeName = 'Mr. Amrit Awasthi',
  employeeId = 'MJ-EMP-2025-042',
  principalId = 'MJ-PRI-2025-001',
  principalEmail = 'principal@maryjesusschool.edu.in',
}) {
  const [signedIn, setSignedIn] = useState(false)
  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const isEmployee = mode === 'employee'
  const title = isEmployee ? 'Employee Portal Login' : 'Student Portal Login'

  const close = () => {
    setSignedIn(false)
    setAuthError('')
    onClose()
  }

  const isPrincipalAccount = (rawId) => {
    const val = rawId.trim().toLowerCase()
    return (
      val === principalId.toLowerCase() ||
      val === principalEmail.toLowerCase() ||
      val === 'principal' ||
      val === 'dr.sharma@maryjesusschool.edu.in' ||
      val === 'r.sharma@maryjesusschool.edu.in'
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setAuthError('')

    if (mode === 'student' && onStudentLogin) {
      onClose()
      onStudentLogin()
      return
    }

    if (isEmployee) {
      if (isPrincipalAccount(loginId)) {
        const pass = password.trim()
        const validPrincipalPass =
          pass === 'principal2025' || pass === 'maryjesus2025'
        if (!validPrincipalPass) {
          setAuthError('Invalid password for Principal account (use principal2025).')
          return
        }
        if (onPrincipalLogin) {
          setLoginId('')
          setPassword('')
          onClose()
          onPrincipalLogin()
          return
        }
      }

      if (onEmployeeLogin) {
        setLoginId('')
        setPassword('')
        onClose()
        onEmployeeLogin()
        return
      }
    }

    setSignedIn(true)
  }

  const handleQuickDemo = () => {
    setAuthError('')
    setLoginId(isEmployee ? employeeId : 'MJ-STU-2025-104')
    setPassword('maryjesus2025')
    if (mode === 'student' && onStudentLogin) {
      onClose()
      onStudentLogin()
    } else if (isEmployee && onEmployeeLogin) {
      onClose()
      onEmployeeLogin()
    }
  }

  return (
    <ModalShell
      open={Boolean(mode)}
      onClose={close}
      subtitle="Mary Jesus Campus Connect"
      title={title}
    >
      {signedIn ? (
        <div className="text-center py-5">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <p className="mt-3 text-sm font-medium text-[#0c234b]">
            Portal authentication UI ready. Connect your backend API endpoint to
            enable live {mode} login.
          </p>
          <button
            type="button"
            onClick={close}
            className="mt-5 px-5 py-2 rounded-full bg-[#0c234b] text-white text-xs font-semibold cursor-pointer"
          >
            Close Preview
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1b335c] mb-1">
              {isEmployee ? 'Employee ID / Email' : 'Admission / Roll Number'}
            </label>
            <input
              type="text"
              required
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              placeholder={isEmployee ? 'MJ-EMP-2025-042' : 'MJ-STU-2025-104'}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0c234b]/25 focus:border-[#0c234b]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1b335c] mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setAuthError('')
              }}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0c234b]/25 focus:border-[#0c234b]"
            />
          </div>
          {authError && (
            <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
              {authError}
            </p>
          )}
          {isEmployee && (
            <div className="rounded-xl bg-[#f4f7fb] border border-slate-200/80 px-3 py-2 text-[11px] text-[#3b527a] leading-relaxed">
              <div>
                <span className="font-bold text-[#0c234b]">Faculty:</span>{' '}
                {employeeId} &bull; Pass: maryjesus2025
              </div>
              <div>
                <span className="font-bold text-[#0c234b]">Principal:</span>{' '}
                {principalId} ({principalEmail}) &bull; Pass: principal2025
              </div>
            </div>
          )}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0c234b] text-white font-semibold text-sm hover:bg-[#133267] transition-colors cursor-pointer"
          >
            <Lock className="w-4 h-4 text-[#f2c253]" />
            Access {isEmployee ? 'Employee Portal' : 'Student Dashboard'}
          </button>
          <button
            type="button"
            onClick={handleQuickDemo}
            className="w-full py-2.5 rounded-xl border border-[#0c234b]/20 bg-[#f4f7fb] text-[#0c234b] font-semibold text-xs hover:bg-[#e8eff9] transition-colors cursor-pointer"
          >
            {isEmployee
              ? `Demo Sign In (${employeeName} – Faculty)`
              : 'Demo Sign In (Ananya Thomas – Class XII-A)'}
          </button>
        </form>
      )}
    </ModalShell>
  )
}

export function StoryModal({ open, onClose }) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      subtitle="Our Story & Heritage"
      title="Mary Jesus Senior Secondary School"
    >
      <div className="space-y-4">
        <div className="rounded-xl overflow-hidden border border-slate-200">
          <img
            src="/images/hero-campus.jpg"
            alt="Mary Jesus Campus"
            className="w-full h-52 object-cover"
          />
        </div>
        <p className="text-sm leading-relaxed text-[#344a6e]">
          Committed to <strong>Nurturing Knowledge</strong>,{' '}
          <strong>Building Character</strong>, and{' '}
          <strong>Inspiring Excellence</strong>, Mary Jesus Senior Secondary
          School empowers students from Nursery to Class XII with academic
          rigor, moral clarity, and modern facilities.
        </p>
        <div className="grid grid-cols-3 gap-2.5 pt-1 text-center">
          <div className="p-3 rounded-xl bg-[#f4f7fb]">
            <div className="font-serif text-lg font-bold text-[#0c234b]">35+</div>
            <div className="text-[11px] text-slate-600">Years Legacy</div>
          </div>
          <div className="p-3 rounded-xl bg-[#f4f7fb]">
            <div className="font-serif text-lg font-bold text-[#0c234b]">100%</div>
            <div className="text-[11px] text-slate-600">Board Success</div>
          </div>
          <div className="p-3 rounded-xl bg-[#f4f7fb]">
            <div className="font-serif text-lg font-bold text-[#0c234b]">2400+</div>
            <div className="text-[11px] text-slate-600">Happy Scholars</div>
          </div>
        </div>
      </div>
    </ModalShell>
  )
}

export function NoticeOrEventModal({
  modalState,
  onClose,
}) {
  if (!modalState) return null

  if (modalState.type === 'notices-all') {
    return (
      <ModalShell
        open
        onClose={onClose}
        subtitle="Official Circulars"
        title="School Notice Board"
      >
        <div className="space-y-3">
          {LATEST_NOTICES.map((n) => (
            <div
              key={n.id}
              className="p-3.5 rounded-xl bg-[#f7fafe] border border-slate-200/80"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[#d1901b] uppercase tracking-wider">
                  {n.day} {n.month} • {n.category}
                </span>
                {n.isNew && (
                  <span className="px-2 py-0.5 rounded bg-[#dc3545] text-white text-[10px] font-bold">
                    New
                  </span>
                )}
              </div>
              <h4 className="mt-1 font-semibold text-sm text-[#0c234b]">
                {n.title}
              </h4>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                {n.summary}
              </p>
            </div>
          ))}
        </div>
      </ModalShell>
    )
  }

  if (modalState.type === 'notice') {
    const n = modalState.item
    return (
      <ModalShell
        open
        onClose={onClose}
        subtitle={`${n.day} ${n.month} • ${n.category}`}
        title={n.title}
      >
        <div className="flex items-start gap-3">
          <span className="p-2.5 rounded-xl bg-[#fff7e2] text-[#d9971f] shrink-0">
            <Bell className="w-5 h-5" />
          </span>
          <p className="text-sm leading-relaxed text-[#384d70]">{n.summary}</p>
        </div>
      </ModalShell>
    )
  }

  if (modalState.type === 'event') {
    const ev = modalState.item
    return (
      <ModalShell
        open
        onClose={onClose}
        subtitle={`${ev.day} ${ev.month} • Campus Event`}
        title={ev.title}
      >
        <div className="space-y-3">
          <p className="text-sm leading-relaxed text-[#384d70]">
            {ev.description}
          </p>
          <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-[#0c234b]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#d9971f]" />
              {ev.time}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#d9971f]" />
              {ev.venue}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="w-4 h-4 text-[#d9971f]" />
              {ev.day} {ev.month}
            </span>
          </div>
        </div>
      </ModalShell>
    )
  }

  return null
}
