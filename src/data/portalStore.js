import { useState, useEffect, useCallback } from 'react'
import {
  EMPLOYEE_PROFILE,
  EMPLOYEE_CLASSES,
  TODAY_SCHEDULE,
  EMPLOYEE_NOTICES,
  RECENT_ACTIVITIES,
  CLASS_ATTENDANCE_ROSTERS,
  INITIAL_ASSIGNMENTS,
  ACADEMIC_RESOURCES_LIST,
  INITIAL_TASKS,
  INITIAL_BROADCASTS,
  INITIAL_EVENTS,
} from './employeeData'
import {
  PRINCIPAL_PROFILE,
  INITIAL_STAFF_DIRECTORY,
  INITIAL_STUDENT_RECORDS,
  INITIAL_APPROVALS,
  PRINCIPAL_EVENTS_EXTRA,
} from './principalData'

const STORAGE_KEY = 'mjs_connected_portal_v1'
const SYNC_EVENT = 'mjs-portal-sync'

export function createInitialPortalState() {
  return {
    profile: { ...EMPLOYEE_PROFILE },
    principalProfile: { ...PRINCIPAL_PROFILE },
    classes: EMPLOYEE_CLASSES.map((c) => ({ ...c })),
    schedule: TODAY_SCHEDULE.map((s) => ({ ...s })),
    assignments: INITIAL_ASSIGNMENTS.map((a) => ({ ...a })),
    resources: ACADEMIC_RESOURCES_LIST.map((r) => ({ ...r })),
    notices: EMPLOYEE_NOTICES.map((n) => ({ ...n })),
    events: [PRINCIPAL_EVENTS_EXTRA, ...INITIAL_EVENTS].map((e) => ({ ...e })),
    rosters: JSON.parse(JSON.stringify(CLASS_ATTENDANCE_ROSTERS)),
    attendanceLogs: [],
    myAttendance: {
      presentDays: 24,
      totalDays: 25,
      checkedInToday: false,
    },
    staffDirectory: INITIAL_STAFF_DIRECTORY.map((s) => ({ ...s })),
    studentRecords: INITIAL_STUDENT_RECORDS.map((s) => ({ ...s })),
    approvals: INITIAL_APPROVALS.map((a) => ({ ...a })),
    tasks: INITIAL_TASKS.map((t) => ({ ...t })),
    broadcasts: INITIAL_BROADCASTS.map((b) => ({ ...b })),
    activities: RECENT_ACTIVITIES.map((a) => ({ ...a })),
  }
}

export function loadPortalState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createInitialPortalState()
    const parsed = JSON.parse(raw)
    const fallback = createInitialPortalState()
    return {
      ...fallback,
      ...parsed,
      profile: { ...fallback.profile, ...(parsed.profile || {}) },
      principalProfile: {
        ...fallback.principalProfile,
        ...(parsed.principalProfile || {}),
      },
      staffDirectory: parsed.staffDirectory || fallback.staffDirectory,
      studentRecords: parsed.studentRecords || fallback.studentRecords,
      approvals: parsed.approvals || fallback.approvals,
      myAttendance: {
        ...fallback.myAttendance,
        ...(parsed.myAttendance || {}),
      },
      rosters: parsed.rosters || fallback.rosters,
    }
  } catch {
    return createInitialPortalState()
  }
}

export function savePortalState(nextState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState))
  } catch {
    // Strip heavy inline data URLs if localStorage quota is exceeded
    const light = {
      ...nextState,
      assignments: (nextState.assignments || []).map((a) => ({
        ...a,
        attachmentDataUrl: '',
      })),
      resources: (nextState.resources || []).map((r) => ({
        ...r,
        fileDataUrl: '',
      })),
      notices: (nextState.notices || []).map((n) => ({
        ...n,
        attachmentDataUrl: '',
      })),
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(light))
    } catch {
      // Ignore unrecoverable storage failures in restricted contexts
    }
  }
  window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: nextState }))
}

export function resetPortalState() {
  const fresh = createInitialPortalState()
  savePortalState(fresh)
  return fresh
}

export function formatTimeNow() {
  const now = new Date()
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
  return `Today, ${timeStr}`
}

export function formatShortDate(dateInput) {
  if (!dateInput) {
    return new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }
  const dt = new Date(dateInput)
  if (Number.isNaN(dt.getTime())) return dateInput
  return dt.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function prependActivity(activities, text, dotColor = 'bg-[#1c4b8f]') {
  return [
    {
      id: Date.now() + Math.random(),
      text,
      time: formatTimeNow(),
      dotColor,
    },
    ...(activities || []),
  ].slice(0, 12)
}

export function formatBytes(bytes) {
  if (!bytes) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function readUploadedFile(file, maxBytes = 1500000) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve(null)
      return
    }
    if (file.size > maxBytes) {
      reject(new Error('File exceeds 1.5 MB browser storage limit.'))
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      resolve({
        name: file.name,
        size: formatBytes(file.size),
        dataUrl: typeof reader.result === 'string' ? reader.result : '',
      })
    }
    reader.onerror = () => reject(new Error('Failed to read file.'))
    reader.readAsDataURL(file)
  })
}

export function downloadAttachment(fileName, dataUrl, fallbackContent) {
  if (dataUrl) {
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = fileName || 'document'
    a.click()
    return
  }
  const blob = new Blob(
    [fallbackContent || `Mary Jesus Senior Secondary School\nDocument: ${fileName}`],
    { type: 'text/plain;charset=utf-8' }
  )
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName || 'school-resource.txt'
  a.click()
  URL.revokeObjectURL(url)
}

export function usePortalState() {
  const [state, setState] = useState(loadPortalState)

  useEffect(() => {
    const handleSync = (e) => {
      if (e?.detail) {
        setState(e.detail)
      } else {
        setState(loadPortalState())
      }
    }
    const handleStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        setState(loadPortalState())
      }
    }
    window.addEventListener(SYNC_EVENT, handleSync)
    window.addEventListener('storage', handleStorage)
    return () => {
      window.removeEventListener(SYNC_EVENT, handleSync)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  const updateState = useCallback((updater) => {
    setState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      savePortalState(next)
      return next
    })
  }, [])

  return [state, updateState]
}
