import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  Pencil,
  Trash2,
  Plus,
  Upload,
  Download,
  FileText,
  CheckCircle2,
  X,
  CalendarDays,
  Clock,
  MapPin,
  Search,
  Send,
  BookOpen,
  UserCheck,
  RotateCcw,
  Save,
  Camera,
  Check,
  BarChart3,
  ListChecks,
  Paperclip,
} from 'lucide-react'
import {
  readUploadedFile,
  downloadAttachment,
  formatShortDate,
} from '../data/portalStore'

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
    const timer = setTimeout(() => setConfirming(false), 3000)
    return () => clearTimeout(timer)
  }, [confirming])

  if (confirming) {
    return (
      <button
        type="button"
        onClick={() => {
          setConfirming(false)
          onConfirm()
        }}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold hover:bg-rose-700 transition-colors cursor-pointer"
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
      title={label}
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-rose-600 hover:bg-rose-50 text-[11px] font-semibold transition-colors cursor-pointer"
    >
      <Trash2 className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  )
}

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-white text-sm text-[#0c234b] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0c234b]/20'

/* -------------------------------------------------------------------------- */
/*                               1. PROFILE TAB                               */
/* -------------------------------------------------------------------------- */

export function ProfileTab({
  profile,
  classesCount,
  totalStudents,
  attendancePct,
  autoEdit,
  onConsumeAutoEdit,
  onSaveProfile,
  onResetPortal,
  onBackDashboard,
  notify,
}) {
  const [editing, setEditing] = useState(Boolean(autoEdit))
  const [draft, setDraft] = useState(profile)
  const [confirmReset, setConfirmReset] = useState(false)

  useEffect(() => {
    setDraft(profile)
  }, [profile])

  useEffect(() => {
    if (autoEdit) {
      setEditing(true)
      onConsumeAutoEdit?.()
    }
  }, [autoEdit, onConsumeAutoEdit])

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const parsed = await readUploadedFile(file, 900000)
      setDraft((prev) => ({ ...prev, avatar: parsed.dataUrl }))
      notify('Profile photo loaded — click Save Changes to apply.')
    } catch (err) {
      notify(err.message || 'Image could not be loaded.', 'error')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!draft.name.trim() || !draft.email.trim()) return
    onSaveProfile({
      ...draft,
      name: draft.name.trim(),
      role: draft.role.trim(),
      department: draft.department.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      joiningDate: draft.joiningDate.trim(),
      qualification: draft.qualification.trim(),
      officeRoom: draft.officeRoom.trim(),
      bio: draft.bio.trim(),
    })
    setEditing(false)
  }

  return (
    <motion.div
      key="profile"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="portal-glass-card rounded-2xl p-5 sm:p-8 space-y-6"
    >
      <TabHeader
        title="Faculty & Admin Profile"
        subtitle="Manage your personal information displayed across headers, banners, and circulars"
        onBackDashboard={onBackDashboard}
        actions={
          !editing && (
            <button
              type="button"
              onClick={() => {
                setDraft(profile)
                setEditing(true)
              }}
              className="shimmer-sweep inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0c234b] text-white text-xs font-semibold hover:bg-[#143772] transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5 text-[#f2c253]" />
              Edit Profile
            </button>
          )
        }
      />

      {/* Top Identity Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0c234b] via-[#13356d] to-[#1a4488] text-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 relative overflow-hidden">
        <div className="flex items-center gap-4 relative z-10">
          <div className="relative">
            {draft.avatar ? (
              <img
                src={draft.avatar}
                alt={draft.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#f2c253]"
              />
            ) : (
              <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/15 border-2 border-[#f2c253]/70 flex items-center justify-center">
                <User className="w-8 h-8 text-[#f2c253]" />
              </span>
            )}
          </div>
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f2c253]/20 border border-[#f2c253]/40 text-[10.5px] font-bold tracking-wider text-[#fae08a] uppercase">
              {profile.empId}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold mt-1">
              {profile.name}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200">{profile.role}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-3 relative z-10">
          {[
            ['Classes', classesCount],
            ['Students', totalStudents],
            ['Attendance', `${attendancePct}%`],
          ].map(([label, val]) => (
            <div
              key={label}
              className="rounded-xl bg-white/12 border border-white/15 px-3.5 py-2.5 text-center backdrop-blur-md"
            >
              <div className="text-lg sm:text-xl font-bold text-[#f2c253] tabular-nums">
                {val}
              </div>
              <div className="text-[11px] text-slate-200">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {editing ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="rounded-2xl bg-white/60 border border-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#e9f1fc] text-[#143772] flex items-center justify-center">
                <Camera className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0c234b]">Profile Photo</p>
                <p className="text-xs text-[#50668b]">
                  Upload JPG/PNG photo (synced across header and banner)
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0c234b] text-white text-xs font-semibold cursor-pointer hover:bg-[#143772] transition-colors">
                <Upload className="w-3.5 h-3.5 text-[#f2c253]" />
                Upload Photo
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
                  Remove Photo
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#384d70] mb-1">
                Full Name *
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
                Designation / Role *
              </label>
              <input
                type="text"
                required
                value={draft.role}
                onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#384d70] mb-1">
                Department
              </label>
              <input
                type="text"
                value={draft.department}
                onChange={(e) =>
                  setDraft({ ...draft, department: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#384d70] mb-1">
                Official Email *
              </label>
              <input
                type="email"
                required
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#384d70] mb-1">
                Phone Number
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
                Qualification
              </label>
              <input
                type="text"
                value={draft.qualification || ''}
                onChange={(e) =>
                  setDraft({ ...draft, qualification: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#384d70] mb-1">
                Staff Room / Cabin
              </label>
              <input
                type="text"
                value={draft.officeRoom || ''}
                onChange={(e) =>
                  setDraft({ ...draft, officeRoom: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#384d70] mb-1">
                Joining Date
              </label>
              <input
                type="text"
                value={draft.joiningDate}
                onChange={(e) =>
                  setDraft({ ...draft, joiningDate: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#384d70] mb-1">
                Employee ID (System Locked)
              </label>
              <input
                type="text"
                disabled
                value={draft.empId}
                className={`${INPUT_CLASS} opacity-65 cursor-not-allowed`}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#384d70] mb-1">
              Academic Bio / Responsibilities
            </label>
            <textarea
              rows={3}
              value={draft.bio || ''}
              onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              className={`${INPUT_CLASS} resize-none`}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setDraft(profile)
                setEditing(false)
              }}
              className="px-5 py-2.5 rounded-xl bg-white/80 border border-slate-200 text-xs font-bold text-[#0c234b] hover:bg-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="shimmer-sweep inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#f8d573] to-[#dfa12c] text-[#0c234b] text-xs font-bold shadow-md hover:brightness-105 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Profile Changes
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            {[
              ['Full Name', profile.name],
              ['Employee ID', profile.empId],
              ['Designation', profile.role],
              ['Department', profile.department],
              ['Email', profile.email],
              ['Phone', profile.phone],
              ['Qualification', profile.qualification || 'M.Sc., B.Ed.'],
              ['Office Room', profile.officeRoom || 'Faculty Wing'],
              ['Joined', profile.joiningDate],
            ].map(([k, v]) => (
              <div
                key={k}
                className="rounded-xl bg-white/55 border border-white p-4"
              >
                <div className="text-xs font-semibold text-[#50668b]">{k}</div>
                <div className="mt-1 font-bold text-[#0c234b] break-all">
                  {v}
                </div>
              </div>
            ))}
          </div>

          {profile.bio && (
            <div className="rounded-xl bg-white/55 border border-white p-4">
              <div className="text-xs font-semibold text-[#50668b]">
                Academic Responsibilities
              </div>
              <p className="mt-1 text-sm font-medium text-[#0c234b]">
                {profile.bio}
              </p>
            </div>
          )}

          <div className="pt-2 border-t border-[#0c234b]/10 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#50668b]">
              All profile updates, uploads, attendance, and assignments save automatically in your browser.
            </p>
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
                  Confirm Reset Demo Data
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
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-rose-200 bg-rose-50/70 text-rose-700 text-xs font-semibold hover:bg-rose-100 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Demo Data
              </button>
            )}
          </div>
        </>
      )}
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                         2. CLASSES & SCHEDULE TAB                          */
/* -------------------------------------------------------------------------- */

export function ClassesTab({
  classes,
  schedule,
  rosters,
  onAddClass,
  onUpdateClass,
  onDeleteClass,
  onAddSchedule,
  onUpdateSchedule,
  onDeleteSchedule,
  onJumpAttendance,
  onJumpAssignments,
  onBackDashboard,
}) {
  const [classFormOpen, setClassFormOpen] = useState(false)
  const [editingClassId, setEditingClassId] = useState(null)
  const [classDraft, setClassDraft] = useState({
    name: '',
    subject: '',
    room: '',
    students: '40',
  })

  const [schedFormOpen, setSchedFormOpen] = useState(false)
  const [editingSchedId, setEditingSchedId] = useState(null)
  const [schedDraft, setSchedDraft] = useState({
    time: '12:30 PM – 01:15 PM',
    classId: classes[0]?.id || '',
    session: '',
    room: '',
    highlight: false,
  })

  const startNewClass = () => {
    setEditingClassId(null)
    setClassDraft({ name: '', subject: '', room: '', students: '40' })
    setClassFormOpen(true)
  }

  const startEditClass = (cls) => {
    setEditingClassId(cls.id)
    setClassDraft({
      name: cls.name,
      subject: cls.subject,
      room: cls.room,
      students: String(cls.students),
    })
    setClassFormOpen(true)
  }

  const handleClassSubmit = (e) => {
    e.preventDefault()
    if (!classDraft.name.trim() || !classDraft.subject.trim()) return
    const payload = {
      name: classDraft.name.trim(),
      subject: classDraft.subject.trim(),
      room: classDraft.room.trim() || 'Room TBD',
      students: Math.max(1, Number(classDraft.students) || 0),
    }
    if (editingClassId) {
      onUpdateClass(editingClassId, payload)
    } else {
      onAddClass(payload)
    }
    setClassFormOpen(false)
    setEditingClassId(null)
  }

  const startNewSched = () => {
    const first = classes[0]
    setEditingSchedId(null)
    setSchedDraft({
      time: '01:30 PM – 02:15 PM',
      classId: first?.id || '',
      session: first ? `${first.name.split('–')[0].trim()} – ${first.subject}` : '',
      room: first?.room || '',
      highlight: false,
    })
    setSchedFormOpen(true)
  }

  const startEditSched = (slot) => {
    setEditingSchedId(slot.id)
    setSchedDraft({
      time: slot.time,
      classId: slot.classId || classes[0]?.id || '',
      session: slot.session,
      room: slot.room || '',
      highlight: Boolean(slot.highlight),
    })
    setSchedFormOpen(true)
  }

  const handleSchedClassSelect = (cid) => {
    const match = classes.find((c) => c.id === cid)
    setSchedDraft((prev) => ({
      ...prev,
      classId: cid,
      session: match ? `${match.name.split('–')[0].trim()} – ${match.subject}` : prev.session,
      room: match?.room || prev.room,
    }))
  }

  const handleSchedSubmit = (e) => {
    e.preventDefault()
    if (!schedDraft.time.trim() || !schedDraft.session.trim()) return
    if (editingSchedId) {
      onUpdateSchedule(editingSchedId, schedDraft)
    } else {
      onAddSchedule(schedDraft)
    }
    setSchedFormOpen(false)
    setEditingSchedId(null)
  }

  return (
    <motion.div
      key="classes"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-5"
    >
      {/* Assigned Classes CRUD Card */}
      <div className="portal-glass-card rounded-2xl p-5 sm:p-7">
        <TabHeader
          title="Assigned Classes & Batches"
          subtitle="Create, update, or remove classes — Dashboard metrics and attendance rosters sync automatically"
          onBackDashboard={onBackDashboard}
          actions={
            <button
              type="button"
              onClick={startNewClass}
              className="shimmer-sweep inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0c234b] text-white text-xs font-semibold hover:bg-[#143772] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#f2c253]" />
              Add Class
            </button>
          }
        />

        <AnimatePresence>
          {classFormOpen && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleClassSubmit}
              className="mt-4 rounded-2xl bg-white/75 border border-[#f2c253]/50 p-4 sm:p-5 space-y-3 overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-[#0c234b]">
                  {editingClassId ? 'Edit Class Details' : 'Create New Class'}
                </h3>
                <button
                  type="button"
                  onClick={() => setClassFormOpen(false)}
                  className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4 text-[#384d70]" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Class & Section (e.g. Class VIII – A)"
                  value={classDraft.name}
                  onChange={(e) =>
                    setClassDraft({ ...classDraft, name: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
                <input
                  type="text"
                  required
                  placeholder="Subject (e.g. Mathematics)"
                  value={classDraft.subject}
                  onChange={(e) =>
                    setClassDraft({ ...classDraft, subject: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
                <input
                  type="text"
                  placeholder="Room (e.g. Room 205)"
                  value={classDraft.room}
                  onChange={(e) =>
                    setClassDraft({ ...classDraft, room: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
                <input
                  type="number"
                  min={1}
                  required
                  placeholder="Students Count"
                  value={classDraft.students}
                  onChange={(e) =>
                    setClassDraft({ ...classDraft, students: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setClassFormOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0c234b] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#0c234b] text-white text-xs font-bold cursor-pointer"
                >
                  {editingClassId ? 'Save Class' : 'Create Class'}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {classes.map((cls) => {
            const rosterList = rosters[cls.id] || []
            const presentCount = rosterList.filter(
              (s) => s.status === 'Present'
            ).length
            return (
              <div
                key={cls.id}
                className="rounded-2xl bg-white/60 border border-white p-5 flex flex-col justify-between gap-4 hover:bg-white/85 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#0c234b]">
                      {cls.name}
                    </h3>
                    <p className="text-xs text-[#4a628a] mt-0.5">
                      {cls.subject} &bull; {cls.room}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#e9f1fc] text-[#0c234b] text-xs font-bold shrink-0">
                    {cls.students} Students
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200/70">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onJumpAttendance(cls.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#e5f7ee] text-[#177a4d] text-[11px] font-bold hover:brightness-95 cursor-pointer"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      Attendance ({presentCount}/{rosterList.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpAssignments(cls.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#e9f1fc] text-[#143772] text-[11px] font-bold hover:brightness-95 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Assignments
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => startEditClass(cls)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[#173a73] hover:bg-[#e9f1fc] text-[11px] font-semibold cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <ConfirmDeleteButton
                      onConfirm={() => onDeleteClass(cls.id)}
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Today's Timetable / Schedule Manager */}
      <div className="portal-glass-card rounded-2xl p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#0c234b]/10">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#0c234b]">
              Today&apos;s Teaching Schedule
            </h3>
            <p className="text-xs text-[#50668b] mt-0.5">
              Synced live with Dashboard Today&apos;s Schedule widget
            </p>
          </div>
          <button
            type="button"
            onClick={startNewSched}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#f8d573] to-[#dfa12c] text-[#0c234b] text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Session
          </button>
        </div>

        <AnimatePresence>
          {schedFormOpen && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleSchedSubmit}
              className="mt-4 rounded-2xl bg-white/75 border border-[#f2c253]/50 p-4 space-y-3 overflow-hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Time (e.g. 01:30 PM – 02:15 PM)"
                  value={schedDraft.time}
                  onChange={(e) =>
                    setSchedDraft({ ...schedDraft, time: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
                <select
                  value={schedDraft.classId}
                  onChange={(e) => handleSchedClassSelect(e.target.value)}
                  className={INPUT_CLASS}
                >
                  <option value="">Custom Session</option>
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.subject})
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Session Title"
                  value={schedDraft.session}
                  onChange={(e) =>
                    setSchedDraft({ ...schedDraft, session: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
                <input
                  type="text"
                  placeholder="Room"
                  value={schedDraft.room}
                  onChange={(e) =>
                    setSchedDraft({ ...schedDraft, room: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0c234b] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={schedDraft.highlight}
                    onChange={(e) =>
                      setSchedDraft({
                        ...schedDraft,
                        highlight: e.target.checked,
                      })
                    }
                    className="rounded accent-[#0c234b]"
                  />
                  Highlight as active session on Dashboard
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSchedFormOpen(false)}
                    className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0c234b] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#0c234b] text-white text-xs font-bold cursor-pointer"
                  >
                    {editingSchedId ? 'Update Session' : 'Add Session'}
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="mt-4 space-y-2.5">
          {schedule.map((slot) => (
            <div
              key={slot.id}
              className={`rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 border transition-colors ${
                slot.highlight
                  ? 'bg-[#e5effc]/90 border-[#9dc0ef]'
                  : 'bg-white/60 border-white'
              }`}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0c234b] tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#d9971f]" />
                  {slot.time}
                </span>
                <span className="text-sm font-bold text-[#143772]">
                  {slot.session}
                </span>
                {slot.room && (
                  <span className="inline-flex items-center gap-1 text-xs text-[#50668b]">
                    <MapPin className="w-3 h-3 text-[#d9971f]" />
                    {slot.room}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                {slot.classId && (
                  <button
                    type="button"
                    onClick={() => onJumpAttendance(slot.classId)}
                    className="px-2.5 py-1 rounded-lg bg-[#e9f1fc] text-[#143772] text-[11px] font-bold hover:brightness-95 cursor-pointer"
                  >
                    Mark Roll
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startEditSched(slot)}
                  className="p-1.5 rounded-lg text-[#173a73] hover:bg-white cursor-pointer"
                  title="Edit slot"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <ConfirmDeleteButton
                  onConfirm={() => onDeleteSchedule(slot.id)}
                  label="Remove"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                         3. ASSIGNMENTS CRUD + UPLOAD                       */
/* -------------------------------------------------------------------------- */

export function AssignmentsTab({
  assignments,
  classes,
  initialClassFilter,
  autoOpenForm,
  onConsumeAutoOpen,
  onCreateAssignment,
  onUpdateAssignment,
  onDeleteAssignment,
  onToggleStatus,
  onBackDashboard,
  notify,
}) {
  const [search, setSearch] = useState('')
  const [classFilter, setClassFilter] = useState(initialClassFilter || 'all')
  const [statusFilter, setStatusFilter] = useState('All')
  const [formOpen, setFormOpen] = useState(Boolean(autoOpenForm))
  const [editingId, setEditingId] = useState(null)
  const [alsoNotify, setAlsoNotify] = useState(true)

  const defaultClass = classes[0] || {
    id: 'cls-10a',
    name: 'Class X – Section A',
    subject: 'Mathematics',
  }

  const [draft, setDraft] = useState({
    title: '',
    classId: defaultClass.id,
    className: defaultClass.name,
    subject: defaultClass.subject,
    due: '2026-03-10',
    details: '',
    status: 'Active',
    attachmentName: '',
    attachmentSize: '',
    attachmentDataUrl: '',
  })

  useEffect(() => {
    if (initialClassFilter) setClassFilter(initialClassFilter)
  }, [initialClassFilter])

  useEffect(() => {
    if (autoOpenForm) {
      setEditingId(null)
      setFormOpen(true)
      onConsumeAutoOpen?.()
    }
  }, [autoOpenForm, onConsumeAutoOpen])

  const openCreateForm = () => {
    const chosen =
      classes.find((c) => c.id === classFilter) || defaultClass
    setEditingId(null)
    setDraft({
      title: '',
      classId: chosen.id,
      className: chosen.name,
      subject: chosen.subject,
      due: '2026-03-10',
      details: '',
      status: 'Active',
      attachmentName: '',
      attachmentSize: '',
      attachmentDataUrl: '',
    })
    setFormOpen(true)
  }

  const openEditForm = (item) => {
    setEditingId(item.id)
    setDraft({
      title: item.title,
      classId: item.classId,
      className: item.className,
      subject: item.subject,
      due: item.due,
      details: item.details,
      status: item.status,
      attachmentName: item.attachmentName || '',
      attachmentSize: item.attachmentSize || '',
      attachmentDataUrl: item.attachmentDataUrl || '',
    })
    setFormOpen(true)
  }

  const handleClassChange = (cid) => {
    if (cid === 'all') {
      setDraft((prev) => ({
        ...prev,
        classId: 'all',
        className: 'All Classes',
      }))
      return
    }
    const cls = classes.find((c) => c.id === cid)
    setDraft((prev) => ({
      ...prev,
      classId: cid,
      className: cls?.name || prev.className,
      subject: cls?.subject || prev.subject,
    }))
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const uploaded = await readUploadedFile(file)
      setDraft((prev) => ({
        ...prev,
        attachmentName: uploaded.name,
        attachmentSize: uploaded.size,
        attachmentDataUrl: uploaded.dataUrl,
      }))
      notify(`Attached ${uploaded.name}`)
    } catch (err) {
      notify(err.message || 'Could not attach file', 'error')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!draft.title.trim()) return
    const payload = {
      ...draft,
      title: draft.title.trim(),
      subject: draft.subject.trim() || 'General',
      details:
        draft.details.trim() ||
        'Follow classroom guidelines and upload or submit before due date.',
    }
    if (editingId) {
      onUpdateAssignment(editingId, payload)
    } else {
      onCreateAssignment(payload, alsoNotify)
    }
    setFormOpen(false)
    setEditingId(null)
  }

  const visibleAssignments = assignments.filter((a) => {
    const matchClass = classFilter === 'all' || a.classId === classFilter
    const matchStatus = statusFilter === 'All' || a.status === statusFilter
    const q = search.trim().toLowerCase()
    const matchSearch =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.subject.toLowerCase().includes(q) ||
      a.className.toLowerCase().includes(q)
    return matchClass && matchStatus && matchSearch
  })

  return (
    <motion.div
      key="assignments"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="portal-glass-card rounded-2xl p-5 sm:p-7 space-y-5"
    >
      <TabHeader
        title="Assignments & Homework Manager"
        subtitle="Create, upload worksheets, edit, or delete assignments — Class XII updates sync directly with Student Portal"
        onBackDashboard={onBackDashboard}
        actions={
          <button
            type="button"
            onClick={openCreateForm}
            className="shimmer-sweep inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0c234b] text-white text-xs font-semibold hover:bg-[#143772] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#f2c253]" />
            Create Assignment
          </button>
        }
      />

      {/* Create / Edit / Upload Assignment Form */}
      <AnimatePresence>
        {formOpen && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white/80 border border-[#f2c253]/60 p-4 sm:p-5 space-y-4 overflow-hidden shadow-sm"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-[#0c234b]">
                {editingId ? 'Edit Assignment' : 'Create & Upload Assignment'}
              </h3>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4 text-[#384d70]" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#384d70] mb-1">
                  Assignment Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Calculus Practice Problem Set 3"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#384d70] mb-1">
                  Target Class
                </label>
                <select
                  value={draft.classId}
                  onChange={(e) => handleClassChange(e.target.value)}
                  className={INPUT_CLASS}
                >
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                  <option value="all">All Classes</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#384d70] mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={draft.subject}
                  onChange={(e) =>
                    setDraft({ ...draft, subject: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#384d70] mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  required
                  value={draft.due}
                  onChange={(e) => setDraft({ ...draft, due: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#384d70] mb-1">
                  Workflow Status
                </label>
                <select
                  value={draft.status}
                  onChange={(e) =>
                    setDraft({ ...draft, status: e.target.value })
                  }
                  className={INPUT_CLASS}
                >
                  <option value="Active">Active (Published)</option>
                  <option value="Completed">Completed / Closed</option>
                  <option value="Draft">Draft (Hidden from Students)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#384d70] mb-1">
                  Upload Worksheet / File
                </label>
                <div className="flex items-center gap-2">
                  <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#e9f1fc] hover:bg-[#dce9fb] text-[#0c234b] text-xs font-bold cursor-pointer transition-colors truncate">
                    <Upload className="w-3.5 h-3.5 text-[#143772] shrink-0" />
                    <span className="truncate">
                      {draft.attachmentName || 'Choose File (PDF/Doc/Img)'}
                    </span>
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  {draft.attachmentName && (
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          attachmentName: '',
                          attachmentSize: '',
                          attachmentDataUrl: '',
                        })
                      }
                      className="p-2.5 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                      title="Remove attachment"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#384d70] mb-1">
                Instructions &amp; Grading Criteria
              </label>
              <textarea
                rows={3}
                placeholder="Write clear instructions for students..."
                value={draft.details}
                onChange={(e) =>
                  setDraft({ ...draft, details: e.target.value })
                }
                className={`${INPUT_CLASS} resize-none`}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {!editingId ? (
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0c234b] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={alsoNotify}
                    onChange={(e) => setAlsoNotify(e.target.checked)}
                    className="rounded accent-[#0c234b]"
                  />
                  Automatically post circular in Notices &amp; Student Portal
                </label>
              ) : (
                <span />
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0c234b] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="shimmer-sweep px-5 py-2 rounded-xl bg-gradient-to-r from-[#f8d573] to-[#dfa12c] text-[#0c234b] text-xs font-bold shadow-sm cursor-pointer"
                >
                  {editingId ? 'Save Changes' : 'Publish Assignment'}
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Filters Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#50668b] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search assignments or subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/75 border border-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0c234b]/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-white/80 border border-white text-xs font-semibold text-[#0c234b]"
          >
            <option value="all">All Classes</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {['All', 'Active', 'Completed', 'Draft'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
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

      {/* Assignment Cards */}
      {visibleAssignments.length === 0 ? (
        <div className="rounded-2xl bg-white/50 border border-white p-8 text-center">
          <BookOpen className="w-9 h-9 text-[#50668b] mx-auto opacity-70" />
          <p className="mt-2 text-sm font-bold text-[#0c234b]">
            No assignments match your filter
          </p>
          <p className="text-xs text-[#50668b] mt-1">
            Click &ldquo;Create Assignment&rdquo; to publish a new task.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleAssignments.map((item) => {
            const cls = classes.find((c) => c.id === item.classId)
            const targetStrength = cls?.students || 45
            const pct = Math.min(
              100,
              Math.round(((item.submissionsCount || 0) / targetStrength) * 100)
            )
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white/60 border border-white p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-white/85 transition-colors"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#e9f1fc] text-[#143772] text-[11px] font-bold">
                      {item.className}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#fef6e4] text-[#b87b12] text-[11px] font-bold">
                      {item.subject}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#50668b]">
                      <CalendarDays className="w-3 h-3 text-[#d9971f]" />
                      Due {formatShortDate(item.due)}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-[#0c234b]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#384d70] leading-relaxed">
                    {item.details}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    {item.attachmentName && (
                      <button
                        type="button"
                        onClick={() =>
                          downloadAttachment(
                            item.attachmentName,
                            item.attachmentDataUrl,
                            `${item.title}\nClass: ${item.className}\nDue: ${item.due}\n\n${item.details}`
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#f4f8ff] border border-[#dce8fb] text-[11px] font-semibold text-[#143772] hover:bg-[#e7f0fd] cursor-pointer"
                      >
                        <Paperclip className="w-3 h-3 text-[#d9971f]" />
                        <span>{item.attachmentName}</span>
                        {item.attachmentSize && (
                          <span className="text-slate-400">
                            ({item.attachmentSize})
                          </span>
                        )}
                        <Download className="w-3 h-3" />
                      </button>
                    )}

                    <div className="flex items-center gap-2 text-[11px] font-semibold text-[#50668b]">
                      <span>
                        Submissions: {item.submissionsCount || 0}/{targetStrength}
                      </span>
                      <div className="w-20 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-[#1d9a61]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleStatus(item.id)}
                    className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                      item.status === 'Active'
                        ? 'bg-[#fff2d2] text-[#a56b08] hover:bg-[#ffe7af]'
                        : item.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                          : 'bg-slate-200 text-slate-700'
                    }`}
                    title="Click to cycle status"
                  >
                    {item.status}
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditForm(item)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[#173a73] hover:bg-[#e9f1fc] text-[11px] font-semibold cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>

                  <ConfirmDeleteButton
                    onConfirm={() => onDeleteAssignment(item.id)}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                       4. ATTENDANCE REGISTER + CHECK-IN                    */
/* -------------------------------------------------------------------------- */

export function AttendanceTab({
  classes,
  rosters,
  attendanceLogs,
  myAttendance,
  selectedClassId,
  onSelectClassId,
  onToggleStudent,
  onMarkAllPresent,
  onAddStudent,
  onRemoveStudent,
  onSaveAttendance,
  onDeleteAttendanceLog,
  onToggleMyAttendance,
  onBackDashboard,
}) {
  const activeClass =
    classes.find((c) => c.id === selectedClassId) || classes[0]
  const roster = activeClass ? rosters[activeClass.id] || [] : []

  const [newStudentOpen, setNewStudentOpen] = useState(false)
  const [newRoll, setNewRoll] = useState('')
  const [newName, setNewName] = useState('')

  const presentCount = roster.filter((s) => s.status === 'Present').length
  const absentCount = roster.filter((s) => s.status === 'Absent').length
  const classPct = roster.length
    ? Math.round((presentCount / roster.length) * 100)
    : 0

  const facultyPct = Math.round(
    (myAttendance.presentDays / Math.max(1, myAttendance.totalDays)) * 100
  )

  const handleAddStudentSubmit = (e) => {
    e.preventDefault()
    if (!activeClass || !newName.trim() || !newRoll.trim()) return
    onAddStudent(activeClass.id, {
      roll: newRoll.trim(),
      name: newName.trim(),
      status: 'Present',
    })
    setNewRoll('')
    setNewName('')
    setNewStudentOpen(false)
  }

  return (
    <motion.div
      key="attendance"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-5"
    >
      {/* Faculty Own Check-in Card */}
      <div className="portal-glass-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="w-11 h-11 rounded-2xl bg-[#e5f7ee] text-[#1d9a61] flex items-center justify-center">
            <UserCheck className="w-5 h-5" />
          </span>
          <div>
            <h3 className="font-serif text-lg font-bold text-[#0c234b]">
              My Attendance Rate: {facultyPct}%
            </h3>
            <p className="text-xs text-[#50668b]">
              {myAttendance.presentDays} present out of {myAttendance.totalDays}{' '}
              working days &bull; Updates Dashboard KPI card live
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleMyAttendance}
          className={`shimmer-sweep inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
            myAttendance.checkedInToday
              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
              : 'bg-[#0c234b] text-white hover:bg-[#143772]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {myAttendance.checkedInToday
            ? 'Checked In Present Today (Click to Undo)'
            : 'Check In Today (Mark Present)'}
        </button>
      </div>

      {/* Student Class Roster Attendance */}
      <div className="portal-glass-card rounded-2xl p-5 sm:p-7 space-y-4">
        <TabHeader
          title="Class Attendance Register"
          subtitle="Select any class to mark attendance, add/remove students, and save dated snapshots"
          onBackDashboard={onBackDashboard}
          actions={
            activeClass && (
              <button
                type="button"
                onClick={() => onSaveAttendance(activeClass.id, activeClass.name)}
                className="shimmer-sweep inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#f8d573] to-[#dfa12c] text-[#0c234b] text-xs font-bold cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Save Register
              </button>
            )
          }
        />

        {/* Dynamic Class Selector + Metrics */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {classes.map((cls) => (
              <button
                key={cls.id}
                type="button"
                onClick={() => onSelectClassId(cls.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  activeClass?.id === cls.id
                    ? 'bg-[#0c234b] text-white shadow-xs'
                    : 'bg-white/75 text-[#28426f] border border-white hover:bg-white'
                }`}
              >
                {cls.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700">
              Present: {presentCount}
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800">
              Absent: {absentCount}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#e9f1fc] text-[#0c234b]">
              Rate: {classPct}%
            </span>
          </div>
        </div>

        {/* Toolbar */}
        {activeClass && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onMarkAllPresent(activeClass.id)}
                className="px-3 py-1.5 rounded-lg bg-white/80 border border-white text-xs font-semibold text-[#143772] hover:bg-white cursor-pointer"
              >
                Mark All Present
              </button>
              <button
                type="button"
                onClick={() => setNewStudentOpen((v) => !v)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#e9f1fc] text-xs font-bold text-[#143772] hover:brightness-95 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Student
              </button>
            </div>
            <span className="text-xs text-[#50668b]">
              Click Present / Absent pill to toggle status
            </span>
          </div>
        )}

        <AnimatePresence>
          {newStudentOpen && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleAddStudentSubmit}
              className="rounded-xl bg-white/80 border border-[#f2c253]/50 p-3 flex flex-col sm:flex-row gap-2 overflow-hidden"
            >
              <input
                type="text"
                required
                placeholder="Roll No (e.g. 106)"
                value={newRoll}
                onChange={(e) => setNewRoll(e.target.value)}
                className="sm:w-36 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs"
              />
              <input
                type="text"
                required
                placeholder="Student Full Name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#0c234b] text-white text-xs font-bold cursor-pointer"
              >
                Enroll Student
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="space-y-2">
          {roster.map((stu) => (
            <div
              key={stu.roll}
              className="rounded-xl bg-white/60 border border-white px-4 py-2.5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#50668b] tabular-nums">
                  #{stu.roll}
                </span>
                <span className="text-sm font-bold text-[#0c234b]">
                  {stu.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleStudent(activeClass.id, stu.roll)}
                  className={`px-3.5 py-1 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                    stu.status === 'Present'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {stu.status}
                </button>
                <ConfirmDeleteButton
                  onConfirm={() => onRemoveStudent(activeClass.id, stu.roll)}
                  label="Remove"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Saved Register Snapshots */}
      {attendanceLogs.length > 0 && (
        <div className="portal-glass-card rounded-2xl p-5 sm:p-6">
          <h3 className="font-serif text-lg font-bold text-[#0c234b] pb-3 border-b border-[#0c234b]/10">
            Saved Register Snapshots
          </h3>
          <div className="mt-3 space-y-2">
            {attendanceLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-xl bg-white/55 border border-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="font-bold text-[#0c234b]">{log.className}</span>
                  <span className="text-[#50668b] ml-2">
                    &bull; {log.savedAt}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-emerald-700">
                    {log.present}/{log.total} Present ({log.rate}%)
                  </span>
                  <ConfirmDeleteButton
                    onConfirm={() => onDeleteAttendanceLog(log.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                      5. ACADEMIC RESOURCES CRUD + UPLOAD                   */
/* -------------------------------------------------------------------------- */

export function ResourcesTab({
  resources,
  classes,
  autoOpenForm,
  onConsumeAutoOpen,
  onAddResource,
  onUpdateResource,
  onDeleteResource,
  onBackDashboard,
  notify,
}) {
  const [search, setSearch] = useState('')
  const [classFilter, setClassFilter] = useState('All')
  const [formOpen, setFormOpen] = useState(Boolean(autoOpenForm))
  const [editingId, setEditingId] = useState(null)

  const [draft, setDraft] = useState({
    title: '',
    classLevel: classes[0]?.name || 'Class X – Section A',
    category: 'Notes',
    description: '',
    fileName: '',
    fileSize: '',
    fileDataUrl: '',
  })

  useEffect(() => {
    if (autoOpenForm) {
      setFormOpen(true)
      onConsumeAutoOpen?.()
    }
  }, [autoOpenForm, onConsumeAutoOpen])

  const openCreate = () => {
    setEditingId(null)
    setDraft({
      title: '',
      classLevel: classes[0]?.name || 'Class X – Section A',
      category: 'Notes',
      description: '',
      fileName: '',
      fileSize: '',
      fileDataUrl: '',
    })
    setFormOpen(true)
  }

  const openEdit = (res) => {
    setEditingId(res.id)
    setDraft({
      title: res.title,
      classLevel: res.classLevel,
      category: res.category || 'Notes',
      description: res.description || '',
      fileName: res.fileName || '',
      fileSize: res.fileSize || '',
      fileDataUrl: res.fileDataUrl || '',
    })
    setFormOpen(true)
  }

  const handleFilePick = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const f = await readUploadedFile(file)
      setDraft((p) => ({
        ...p,
        fileName: f.name,
        fileSize: f.size,
        fileDataUrl: f.dataUrl,
      }))
      notify(`Attached ${f.name}`)
    } catch (err) {
      notify(err.message || 'Upload failed', 'error')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!draft.title.trim()) return
    const payload = {
      ...draft,
      title: draft.title.trim(),
      description: draft.description.trim(),
    }
    if (editingId) {
      onUpdateResource(editingId, payload)
    } else {
      onAddResource(payload)
    }
    setFormOpen(false)
    setEditingId(null)
  }

  const filtered = resources.filter((r) => {
    const matchCls = classFilter === 'All' || r.classLevel === classFilter
    const q = search.trim().toLowerCase()
    const matchQ =
      !q ||
      r.title.toLowerCase().includes(q) ||
      (r.category || '').toLowerCase().includes(q)
    return matchCls && matchQ
  })

  return (
    <motion.div
      key="resources"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="portal-glass-card rounded-2xl p-5 sm:p-7 space-y-5"
    >
      <TabHeader
        title="Academic Resources & Study Material"
        subtitle="Upload notes, solved question papers, worksheets, or delete outdated files"
        onBackDashboard={onBackDashboard}
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="shimmer-sweep inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0c234b] text-white text-xs font-semibold cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#f2c253]" />
            Upload Material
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
            className="rounded-2xl bg-white/80 border border-[#f2c253]/50 p-4 space-y-3 overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#0c234b]">
                {editingId ? 'Edit Study Material' : 'Upload Study Material'}
              </h3>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4 text-[#384d70]" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Material Title *"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className={INPUT_CLASS}
              />
              <select
                value={draft.classLevel}
                onChange={(e) =>
                  setDraft({ ...draft, classLevel: e.target.value })
                }
                className={INPUT_CLASS}
              >
                {classes.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
                <option value="All Classes">All Classes</option>
              </select>
              <select
                value={draft.category}
                onChange={(e) =>
                  setDraft({ ...draft, category: e.target.value })
                }
                className={INPUT_CLASS}
              >
                <option>Notes</option>
                <option>Worksheet</option>
                <option>Question Bank</option>
                <option>Presentation</option>
                <option>Lab Manual</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Short description..."
                value={draft.description}
                onChange={(e) =>
                  setDraft({ ...draft, description: e.target.value })
                }
                className={INPUT_CLASS}
              />
              <div className="flex items-center gap-2">
                <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#e9f1fc] hover:bg-[#dce9fb] text-[#0c234b] text-xs font-bold cursor-pointer truncate">
                  <Upload className="w-3.5 h-3.5 text-[#143772] shrink-0" />
                  <span className="truncate">
                    {draft.fileName || 'Select File to Upload'}
                  </span>
                  <input
                    type="file"
                    onChange={handleFilePick}
                    className="hidden"
                  />
                </label>
                {draft.fileName && (
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        fileName: '',
                        fileSize: '',
                        fileDataUrl: '',
                      })
                    }
                    className="p-2.5 rounded-xl bg-rose-50 text-rose-600 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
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
                {editingId ? 'Save Changes' : 'Upload Resource'}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#50668b] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search study resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/75 border border-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0c234b]/20"
          />
        </div>
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-white/80 border border-white text-xs font-semibold text-[#0c234b]"
        >
          <option value="All">All Classes</option>
          {classes.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Resource List */}
      <div className="space-y-2.5">
        {filtered.map((r) => (
          <div
            key={r.id}
            className="rounded-2xl bg-white/60 border border-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/85 transition-colors"
          >
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#e9f1fc] text-[#143772] text-[11px] font-bold">
                  {r.classLevel}
                </span>
                {r.category && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#fef6e4] text-[#b87b12] text-[11px] font-bold">
                    {r.category}
                  </span>
                )}
                <span className="text-[11px] text-[#50668b]">
                  Added {r.uploaded}
                </span>
              </div>
              <p className="text-sm font-bold text-[#0c234b]">{r.title}</p>
              {r.description && (
                <p className="text-xs text-[#384d70]">{r.description}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  downloadAttachment(
                    r.fileName || `${r.title}.txt`,
                    r.fileDataUrl,
                    `${r.title}\nClass: ${r.classLevel}\n\n${r.description || ''}`
                  )
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#e9f1fc] text-[#143772] text-[11px] font-bold hover:brightness-95 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{r.fileName ? `Download (${r.fileSize || 'File'})` : 'Download'}</span>
              </button>
              <button
                type="button"
                onClick={() => openEdit(r)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[#173a73] hover:bg-[#e9f1fc] text-[11px] font-semibold cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit
              </button>
              <ConfirmDeleteButton onConfirm={() => onDeleteResource(r.id)} />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                       6. COMMUNICATION BROADCASTS TAB                      */
/* -------------------------------------------------------------------------- */

export function CommunicationTab({
  classes,
  broadcasts,
  onSendBroadcast,
  onDeleteBroadcast,
  onBackDashboard,
}) {
  const [title, setTitle] = useState('')
  const [audience, setAudience] = useState('All Classes')
  const [message, setMessage] = useState('')
  const [alsoPublishNotice, setAlsoPublishNotice] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !message.trim()) return
    onSendBroadcast(
      {
        title: title.trim(),
        audience,
        message: message.trim(),
      },
      alsoPublishNotice
    )
    setTitle('')
    setMessage('')
    setAlsoPublishNotice(false)
  }

  return (
    <motion.div
      key="communication"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="portal-glass-card rounded-2xl p-5 sm:p-7 space-y-6"
    >
      <TabHeader
        title="Faculty & Class Communication"
        subtitle="Send targeted announcements to specific sections or mirror them to the official notice board"
        onBackDashboard={onBackDashboard}
      />

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white/75 border border-white p-4 sm:p-5 space-y-3"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#384d70] mb-1">
              Announcement Subject *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Extra Practical Revision Session"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#384d70] mb-1">
              Audience
            </label>
            <select
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="All Classes">All Classes</option>
              <option value="Faculty & Staff">Faculty &amp; Staff</option>
              {classes.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <textarea
          rows={3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your announcement message..."
          className={`${INPUT_CLASS} resize-none`}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0c234b] cursor-pointer">
            <input
              type="checkbox"
              checked={alsoPublishNotice}
              onChange={(e) => setAlsoPublishNotice(e.target.checked)}
              className="rounded accent-[#0c234b]"
            />
            Also publish as official Notice &amp; Student Circular
          </label>
          <button
            type="submit"
            className="shimmer-sweep inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0c234b] text-white text-xs font-bold cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 text-[#f2c253]" />
            Send Announcement
          </button>
        </div>
      </form>

      <div>
        <h3 className="font-serif text-lg font-bold text-[#0c234b] mb-3">
          Sent Broadcast Stream ({broadcasts.length})
        </h3>
        <div className="space-y-3">
          {broadcasts.map((b) => (
            <div
              key={b.id}
              className="rounded-2xl bg-white/60 border border-white p-4 flex items-start justify-between gap-3"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#e9f1fc] text-[#143772] text-[11px] font-bold">
                    {b.audience}
                  </span>
                  <span className="text-[11px] text-[#50668b]">
                    {b.sentAt}
                  </span>
                </div>
                <h4 className="font-bold text-sm text-[#0c234b] mt-1">
                  {b.title}
                </h4>
                <p className="text-xs text-[#384d70] mt-1">{b.message}</p>
              </div>
              <ConfirmDeleteButton onConfirm={() => onDeleteBroadcast(b.id)} />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                      7. NOTICES, CIRCULARS & EVENTS TAB                    */
/* -------------------------------------------------------------------------- */

export function NoticesTab({
  notices,
  events,
  onAddNotice,
  onUpdateNotice,
  onDeleteNotice,
  onAddEvent,
  onUpdateEvent,
  onDeleteEvent,
  onBackDashboard,
  notify,
}) {
  const [subTab, setSubTab] = useState('notices')
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [editingEventId, setEditingEventId] = useState(null)

  const [noticeDraft, setNoticeDraft] = useState({
    title: '',
    summary: '',
    audience: 'All Staff & Students',
    category: 'General',
    date: formatShortDate(),
    attachmentName: '',
    attachmentDataUrl: '',
  })

  const [eventDraft, setEventDraft] = useState({
    title: '',
    day: '15',
    month: 'Mar',
    venue: 'School Auditorium',
    time: '09:00 AM – 12:00 PM',
  })

  const openNewNotice = () => {
    setEditingId(null)
    setNoticeDraft({
      title: '',
      summary: '',
      audience: 'All Staff & Students',
      category: 'General',
      date: formatShortDate(),
      attachmentName: '',
      attachmentDataUrl: '',
    })
    setFormOpen(true)
  }

  const openEditNotice = (n) => {
    setEditingId(n.id)
    setNoticeDraft({
      title: n.title,
      summary: n.summary,
      audience: n.audience || 'All Staff & Students',
      category: n.category || 'General',
      date: n.date,
      attachmentName: n.attachmentName || '',
      attachmentDataUrl: n.attachmentDataUrl || '',
    })
    setFormOpen(true)
  }

  const handleNoticeFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const f = await readUploadedFile(file)
      setNoticeDraft((p) => ({
        ...p,
        attachmentName: f.name,
        attachmentDataUrl: f.dataUrl,
      }))
      notify(`Attached circular ${f.name}`)
    } catch (err) {
      notify(err.message || 'Could not upload file', 'error')
    }
  }

  const handleNoticeSubmit = (e) => {
    e.preventDefault()
    if (!noticeDraft.title.trim() || !noticeDraft.summary.trim()) return
    const payload = {
      ...noticeDraft,
      title: noticeDraft.title.trim(),
      summary: noticeDraft.summary.trim(),
    }
    if (editingId) {
      onUpdateNotice(editingId, payload)
    } else {
      onAddNotice(payload)
    }
    setFormOpen(false)
    setEditingId(null)
  }

  const handleEventSubmit = (e) => {
    e.preventDefault()
    if (!eventDraft.title.trim()) return
    const payload = {
      ...eventDraft,
      title: eventDraft.title.trim(),
      venue: eventDraft.venue.trim() || 'School Campus',
    }
    if (editingEventId) {
      onUpdateEvent(editingEventId, payload)
      setEditingEventId(null)
    } else {
      onAddEvent(payload)
    }
    setEventDraft({
      title: '',
      day: '15',
      month: 'Mar',
      venue: 'School Auditorium',
      time: '09:00 AM – 12:00 PM',
    })
  }

  const startEditEvent = (ev) => {
    setEditingEventId(ev.id)
    setEventDraft({
      title: ev.title,
      day: ev.day,
      month: ev.month,
      venue: ev.venue,
      time: ev.time,
    })
  }

  return (
    <motion.div
      key="notices"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="portal-glass-card rounded-2xl p-5 sm:p-7 space-y-5"
    >
      <TabHeader
        title="Notices, Circulars & Campus Events"
        subtitle="Create, upload PDF circulars, edit, or delete announcements synced across header bell and Student Portal"
        onBackDashboard={onBackDashboard}
        actions={
          subTab === 'notices' && (
            <button
              type="button"
              onClick={openNewNotice}
              className="shimmer-sweep inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0c234b] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#f2c253]" />
              Publish Circular
            </button>
          )
        }
      />

      <div className="flex items-center gap-2">
        {[
          ['notices', `Notices & Circulars (${notices.length})`],
          ['events', `Campus Events (${events.length})`],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSubTab(id)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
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
                className="rounded-2xl bg-white/80 border border-[#f2c253]/50 p-4 space-y-3 overflow-hidden"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Circular Title *"
                    value={noticeDraft.title}
                    onChange={(e) =>
                      setNoticeDraft({ ...noticeDraft, title: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                  <select
                    value={noticeDraft.audience}
                    onChange={(e) =>
                      setNoticeDraft({
                        ...noticeDraft,
                        audience: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  >
                    <option>All Staff &amp; Students</option>
                    <option>Students Only</option>
                    <option>Faculty Only</option>
                  </select>
                  <select
                    value={noticeDraft.category}
                    onChange={(e) =>
                      setNoticeDraft({
                        ...noticeDraft,
                        category: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  >
                    <option>General</option>
                    <option>Examination</option>
                    <option>Staff Meeting</option>
                    <option>Event</option>
                    <option>Urgent</option>
                  </select>
                </div>

                <textarea
                  rows={3}
                  required
                  placeholder="Circular body & instructions *"
                  value={noticeDraft.summary}
                  onChange={(e) =>
                    setNoticeDraft({ ...noticeDraft, summary: e.target.value })
                  }
                  className={`${INPUT_CLASS} resize-none`}
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#e9f1fc] text-[#0c234b] text-xs font-bold cursor-pointer">
                    <Upload className="w-3.5 h-3.5 text-[#143772]" />
                    <span>
                      {noticeDraft.attachmentName || 'Attach Circular File (Optional)'}
                    </span>
                    <input
                      type="file"
                      onChange={handleNoticeFile}
                      className="hidden"
                    />
                  </label>
                  <div className="flex gap-2">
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
                      {editingId ? 'Save Notice' : 'Publish Circular'}
                    </button>
                  </div>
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
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#b87b12]">
                      {n.date}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#e9f1fc] text-[#143772] text-[10.5px] font-bold">
                      {n.audience || 'All Staff & Students'}
                    </span>
                    {n.category && (
                      <span className="px-2 py-0.5 rounded-full bg-white text-[#384d70] text-[10.5px] font-semibold">
                        {n.category}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-base text-[#0c234b]">
                    {n.title}
                  </h3>
                  <p className="text-sm text-[#384d70]">{n.summary}</p>
                  {n.attachmentName && (
                    <button
                      type="button"
                      onClick={() =>
                        downloadAttachment(
                          n.attachmentName,
                          n.attachmentDataUrl,
                          `${n.title}\n${n.date}\n\n${n.summary}`
                        )
                      }
                      className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#143772] hover:text-[#d9971f] cursor-pointer"
                    >
                      <Paperclip className="w-3.5 h-3.5" />
                      {n.attachmentName}
                    </button>
                  )}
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
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 px-4 py-2 rounded-xl bg-[#0c234b] text-white text-xs font-bold cursor-pointer"
              >
                {editingEventId ? 'Save Event' : 'Add Event'}
              </button>
              {editingEventId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingEventId(null)
                    setEventDraft({
                      title: '',
                      day: '15',
                      month: 'Mar',
                      venue: 'School Auditorium',
                      time: '09:00 AM – 12:00 PM',
                    })
                  }}
                  className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0c234b] cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="rounded-2xl bg-white/60 border border-white p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-[#fef6e4] border border-[#f5dfa9] flex flex-col items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-[#b87b12] uppercase">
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
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEditEvent(ev)}
                    className="p-1.5 rounded-lg text-[#173a73] hover:bg-[#e9f1fc] cursor-pointer"
                    title="Edit event"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <ConfirmDeleteButton onConfirm={() => onDeleteEvent(ev.id)} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                     8. TASKS & CONNECTED ANALYTICS MODAL                   */
/* -------------------------------------------------------------------------- */

export function ReportsAndTasksModal({
  open,
  onClose,
  state,
  onToggleTask,
  onAddTask,
  onDeleteTask,
  onJumpTab,
}) {
  const [taskInput, setTaskInput] = useState('')
  const [taskPriority, setTaskPriority] = useState('Normal')

  if (!open) return null

  const activeAssignments = state.assignments.filter(
    (a) => a.status === 'Active'
  )
  const openTasks = state.tasks.filter((t) => !t.completed)
  const totalStudents = state.classes.reduce(
    (sum, c) => sum + Number(c.students || 0),
    0
  )

  const handleTaskSubmit = (e) => {
    e.preventDefault()
    if (!taskInput.trim()) return
    onAddTask({
      title: taskInput.trim(),
      priority: taskPriority,
      due: 'This Week',
    })
    setTaskInput('')
  }

  const handleExportCsv = () => {
    const rows = [
      ['Metric', 'Value'],
      ['Faculty Name', state.profile.name],
      ['Total Classes', state.classes.length],
      ['Total Students', totalStudents],
      ['Active Assignments', activeAssignments.length],
      ['Total Study Resources', state.resources.length],
      ['Published Notices', state.notices.length],
      ['Open Faculty Tasks', openTasks.length],
    ]
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n')
    downloadAttachment('employee-portal-report.csv', null, csv)
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[80] bg-[#071633]/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-3xl max-h-[90dvh] overflow-y-auto overscroll-contain bg-[#f6f9ff] rounded-3xl shadow-2xl border border-white p-5 sm:p-7 space-y-5"
        >
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#0c234b] text-[#f2c253] flex items-center justify-center">
                <BarChart3 className="w-4.5 h-4.5" />
              </span>
              <div>
                <h2 className="font-serif text-xl font-bold text-[#0c234b]">
                  Connected Tasks &amp; Academic Reports
                </h2>
                <p className="text-xs text-[#50668b]">
                  Pending Tasks KPI = {activeAssignments.length} Active
                  Assignments + {openTasks.length} Staff Tasks
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#e9f1fc] text-[#143772] text-xs font-bold hover:brightness-95 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white cursor-pointer"
              >
                <X className="w-4 h-4 text-[#384d70]" />
              </button>
            </div>
          </div>

          {/* Live Cross-Tab Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            {[
              ['Classes', state.classes.length],
              ['Total Students', totalStudents],
              ['Resources', state.resources.length],
              ['Notices', state.notices.length],
            ].map(([label, val]) => (
              <div
                key={label}
                className="rounded-xl bg-white border border-slate-100 p-3"
              >
                <div className="font-serif text-xl font-bold text-[#0c234b] tabular-nums">
                  {val}
                </div>
                <div className="text-[11px] font-semibold text-[#50668b]">
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Staff Tasks Checklist */}
          <div className="rounded-2xl bg-white/85 border border-white p-4 space-y-3">
            <div className="flex items-center gap-2">
              <ListChecks className="w-4 h-4 text-[#d9971f]" />
              <h3 className="font-bold text-sm text-[#0c234b]">
                Faculty Action Checklist ({openTasks.length} Open)
              </h3>
            </div>

            <form onSubmit={handleTaskSubmit} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Add new task..."
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#f4f8ff] border border-slate-200 text-xs"
              />
              <select
                value={taskPriority}
                onChange={(e) => setTaskPriority(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#f4f8ff] border border-slate-200 text-xs font-semibold text-[#0c234b]"
              >
                <option>Normal</option>
                <option>High</option>
              </select>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#0c234b] text-white text-xs font-bold cursor-pointer"
              >
                Add Task
              </button>
            </form>

            <div className="space-y-2">
              {state.tasks.map((t) => (
                <div
                  key={t.id}
                  className="rounded-xl bg-[#f9fbff] border border-slate-100 px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <label className="flex items-center gap-2.5 text-xs font-semibold text-[#0c234b] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={t.completed}
                      onChange={() => onToggleTask(t.id)}
                      className="rounded accent-[#0c234b] w-4 h-4"
                    />
                    <span className={t.completed ? 'line-through opacity-50' : ''}>
                      {t.title}
                    </span>
                  </label>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        t.priority === 'High'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {t.priority}
                    </span>
                    <ConfirmDeleteButton onConfirm={() => onDeleteTask(t.id)} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Assignments Snapshot */}
          <div className="rounded-2xl bg-white/85 border border-white p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#0c234b]">
                Active Assignments Included in Pending Tasks ({activeAssignments.length})
              </h3>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onJumpTab('assignments')
                }}
                className="text-xs font-bold text-[#143772] hover:text-[#d9971f] cursor-pointer"
              >
                Manage All &rarr;
              </button>
            </div>
            {activeAssignments.map((a) => (
              <div
                key={a.id}
                className="rounded-xl bg-[#f9fbff] border border-slate-100 px-3.5 py-2 flex items-center justify-between text-xs"
              >
                <span className="font-bold text-[#0c234b]">{a.title}</span>
                <span className="text-[#50668b]">
                  {a.className} &bull; Due {formatShortDate(a.due)}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
