import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { lockPageScroll } from '../utils/scrollLock'

export function Preloader({ onComplete, variant = 'site', subtitle }) {
  const [progress, setProgress] = useState(0)
  const isEmployee = variant === 'employee'
  const isPrincipal = variant === 'principal'
  const isPortal = variant === 'portal' || isEmployee || isPrincipal

  useEffect(() => {
    const start = performance.now()
    const duration = isPortal ? 1050 : 1650
    let rafId

    const tick = (now) => {
      const elapsed = now - start
      const raw = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - raw, 3)
      setProgress(Math.round(eased * 100))

      if (raw < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => onComplete?.(), 200)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [onComplete, isPortal])

  useEffect(() => {
    return lockPageScroll()
  }, [])

  return (
    <motion.div
      initial={{ opacity: isPortal ? 0 : 1 }}
      animate={{ opacity: 1 }}
      exit={{
        y: '-100%',
        opacity: 0.96,
        transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 h-dvh z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#071633] via-[#0c234b] to-[#123168] text-white px-5 sm:px-6 overflow-hidden select-none"
      aria-label={
        isPrincipal
          ? 'Loading Principal Portal'
          : isEmployee
            ? 'Loading Employee Portal'
            : isPortal
              ? 'Loading Student Portal'
              : 'Loading Mary Jesus Senior Secondary School'
      }
    >
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.22, 0.36, 0.22] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-64 h-64 sm:w-[420px] sm:h-[420px] rounded-full bg-[#f2c253]/20 blur-[70px] sm:blur-[90px] pointer-events-none"
      />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.16 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-[#f2c253]/40 pointer-events-none"
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
        <motion.div
          initial={{ scale: 0.82, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative mb-6"
        >
          <svg viewBox="0 0 120 120" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_12px_32px_rgba(242,194,83,0.28)]" fill="none">
            <defs>
              <linearGradient id="loaderGold" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fae08a" />
                <stop offset="50%" stopColor="#f2c253" />
                <stop offset="100%" stopColor="#c78818" />
              </linearGradient>
            </defs>

            <motion.path
              d="M36 99 C18 85, 14 54, 27 28"
              stroke="url(#loaderGold)"
              strokeWidth="2.6"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: isPortal ? 0.55 : 0.85, ease: 'easeInOut' }}
            />
            <motion.path
              d="M84 99 C102 85, 106 54, 93 28"
              stroke="url(#loaderGold)"
              strokeWidth="2.6"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: isPortal ? 0.55 : 0.85, ease: 'easeInOut' }}
            />

            <motion.path
              d="M32 24 C45 20, 75 20, 88 24 V60 C88 80, 73 95, 60 102 C47 95, 32 80, 32 60 V24Z"
              fill="rgba(16, 45, 96, 0.85)"
              stroke="url(#loaderGold)"
              strokeWidth="3.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: isPortal ? 0.65 : 0.95, ease: [0.4, 0, 0.2, 1] }}
            />

            <motion.path
              d="M57.5 32 H62.5 V42 H71 V47 H62.5 V62 H57.5 V47 H49 V42 H57.5 V32 Z"
              fill="url(#loaderGold)"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: isPortal ? 0.25 : 0.45, duration: 0.4, ease: 'backOut' }}
            />

            <motion.path
              d="M42 66 C48 63, 55 64, 60 68 C65 64, 72 63, 78 66 V80 C72 77, 65 78, 60 82 C55 78, 48 77, 42 80 V66Z"
              fill="#ffffff"
              stroke="url(#loaderGold)"
              strokeWidth="1.5"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: isPortal ? 0.35 : 0.6, duration: 0.4 }}
            />
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.45 }}
        >
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#f2c253] font-semibold mb-1.5">
            {isPrincipal
              ? 'Principal Executive Desk'
              : isEmployee
                ? 'Faculty & Staff Connect'
                : isPortal
                  ? 'Student Connect Portal'
                  : 'Est. Excellence in Education'}
          </p>
          <h1 className="font-crest text-2xl sm:text-3xl font-bold tracking-wider text-white">
            {isPrincipal
              ? 'PRINCIPAL PORTAL'
              : isEmployee
                ? 'EMPLOYEE PORTAL'
                : isPortal
                  ? 'STUDENT PORTAL'
                  : 'MARY JESUS'}
          </h1>
          <p className="text-xs sm:text-sm tracking-[0.22em] text-slate-200/90 uppercase mt-1 font-medium">
            {subtitle || 'Senior Secondary School'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.45 }}
          className="mt-4 flex items-center gap-3 text-xs text-slate-300"
        >
          <span>Knowledge</span>
          <span className="w-1 h-1 rounded-full bg-[#f2c253]" />
          <span>Character</span>
          <span className="w-1 h-1 rounded-full bg-[#f2c253]" />
          <span>Excellence</span>
        </motion.div>

        <div className="mt-7 w-56 sm:w-64">
          <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden p-[1px]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#fae08a] via-[#f2c253] to-[#dfa12c]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-300/80 font-medium tracking-wider">
            <span>{isPortal ? 'LOADING DASHBOARD' : 'PREPARING CAMPUS'}</span>
            <span className="tabular-nums text-[#f2c253]">{progress}%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onComplete?.()}
          className="mt-6 text-[11px] uppercase tracking-[0.2em] text-slate-300/70 hover:text-white transition-colors cursor-pointer"
        >
          Skip →
        </button>
      </div>
    </motion.div>
  )
}
