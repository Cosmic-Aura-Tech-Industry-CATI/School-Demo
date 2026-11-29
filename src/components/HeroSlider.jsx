import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Play,
} from 'lucide-react'
import { HERO_SLIDES } from '../data/schoolData'

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? '6%' : '-6%',
    opacity: 0,
    scale: 1.03,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
      opacity: { duration: 0.65, ease: 'easeOut' },
      scale: { duration: 0.85, ease: 'easeOut' },
    },
  },
  exit: (direction) => ({
    x: direction > 0 ? '-5%' : '5%',
    opacity: 0,
    transition: {
      x: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      opacity: { duration: 0.5, ease: 'easeIn' },
    },
  }),
}

const MOTES = [
  { left: '16%', top: '26%', size: 6, delay: 0 },
  { left: '34%', top: '18%', size: 4, delay: 1.2 },
  { left: '42%', top: '66%', size: 5, delay: 2.1 },
  { left: '24%', top: '74%', size: 4, delay: 0.7 },
]

export function HeroSlider({ onOpenAdmissions, onOpenStory, ready }) {
  const [[current, direction], setSlide] = useState([0, 1])
  const [isPaused, setIsPaused] = useState(false)
  const heroRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const contentParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25])

  const paginate = useCallback((newDirection) => {
    setSlide(([prev]) => [
      (prev + newDirection + HERO_SLIDES.length) % HERO_SLIDES.length,
      newDirection,
    ])
  }, [])

  const goTo = (index) => {
    if (index === current) return
    setSlide([index, index > current ? 1 : -1])
  }

  useEffect(() => {
    if (isPaused || !ready) return
    const timer = setInterval(() => paginate(1), 6200)
    return () => clearInterval(timer)
  }, [isPaused, ready, paginate])

  const activeSlide = HERO_SLIDES[current]

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full h-[520px] sm:h-[560px] lg:h-[610px] overflow-hidden bg-[#0a2147]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Campus Highlights Slider"
    >
      {/* Scroll-Linked Parallax Photo Sliding Layer */}
      <motion.div style={{ y: bgParallaxY }} className="absolute inset-0 w-full h-[112%] -top-[4%]">
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={activeSlide.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={activeSlide.image}
              alt={`${activeSlide.titleLine1} ${activeSlide.titleLine2}`}
              decoding="async"
              className="w-full h-full object-cover object-center animate-ken-burns select-none"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Deep Royal Navy Atmospheric Sweep matching Reference */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(104deg, rgba(7, 25, 58, 0.94) 0%, rgba(12, 37, 84, 0.86) 36%, rgba(16, 48, 102, 0.48) 56%, rgba(16, 48, 102, 0.08) 78%, rgba(8, 25, 58, 0.18) 100%)',
        }}
      />

      {/* Subtle Diagonal Glass Light Streaks & Curved Sweep */}
      <svg
        viewBox="0 0 1440 620"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none hidden md:block"
      >
        <path
          d="M0,0 L710,0 C570,180 555,420 675,620 L0,620 Z"
          fill="rgba(10, 32, 74, 0.36)"
        />
        <line
          x1="485"
          y1="0"
          x2="740"
          y2="460"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.2"
        />
        <line
          x1="540"
          y1="0"
          x2="820"
          y2="520"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="1"
        />
      </svg>

      {/* Subtle Floating Golden Light Motes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {MOTES.map((m, i) => (
          <motion.span
            key={i}
            style={{ left: m.left, top: m.top, width: m.size, height: m.size }}
            animate={{
              y: [0, -16, 0],
              opacity: [0.18, 0.55, 0.18],
            }}
            transition={{
              duration: 5.5 + i,
              delay: m.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-[#f9d877] blur-[1px]"
          />
        ))}
      </div>

      {/* Left Vertical Slide Counter (01 / 02 / 03) matching Reference */}
      <div className="hidden md:flex flex-col gap-3.5 absolute left-5 lg:left-7 top-1/2 -translate-y-1/2 z-20">
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === current
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Slide ${slide.num}: ${slide.badge}`}
              className="group flex items-center gap-2.5 text-left cursor-pointer"
            >
              <span
                className={`w-[2.5px] rounded-full transition-all duration-300 ${
                  active
                    ? 'h-5 bg-[#f2c253] shadow-[0_0_8px_rgba(242,194,83,0.75)]'
                    : 'h-3.5 bg-white/30 group-hover:bg-white/65'
                }`}
              />
              <span
                className={`text-xs font-semibold tabular-nums tracking-wider transition-colors ${
                  active
                    ? 'text-[#f9d877]'
                    : 'text-white/55 group-hover:text-white'
                }`}
              >
                {slide.num}
              </span>
            </button>
          )
        })}
      </div>

      {/* Main Content Container */}
      <motion.div
        style={{ y: contentParallaxY, opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto h-full px-5 md:pl-16 md:pr-10 lg:px-16 flex items-center pb-24 sm:pb-20"
      >
        <div className="max-w-2xl text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Flanked Kicker: — WELCOME TO — */}
              <div className="flex items-center gap-3 mb-2.5">
                <span className="h-[1.5px] w-7 bg-[#f2c253]/80" />
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-slate-100/95">
                  {activeSlide.kicker}
                </p>
                <span className="h-[1.5px] w-7 bg-[#f2c253]/80" />
              </div>

              {/* Clean Editorial Serif Title */}
              <h1 className="font-serif text-[30px] sm:text-[46px] lg:text-[54px] font-bold leading-[1.09] tracking-tight text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.28)]">
                {activeSlide.titleLine1}
                <br />
                {activeSlide.titleLine2}
              </h1>

              {/* Single-line Pillars separated by middle dots */}
              <p className="mt-3 sm:mt-3.5 text-xs sm:text-[16px] font-medium text-slate-100/90 tracking-wide">
                {activeSlide.pillars.join('  ·  ')}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-5 sm:mt-7 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={onOpenAdmissions}
              className="shimmer-sweep inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-b from-[#f8d36b] to-[#dfa12c] text-[#0c234b] font-bold text-xs sm:text-[15px] shadow-[0_8px_22px_rgba(242,194,83,0.35)] hover:shadow-[0_12px_28px_rgba(242,194,83,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer group"
            >
              <GraduationCap className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              <span>Admissions Open</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onOpenStory}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#0b234d]/65 backdrop-blur-md border border-white/35 text-white font-semibold text-xs sm:text-[15px] hover:bg-white/15 hover:border-white/60 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/15">
                <Play className="w-3 h-3 fill-white text-white ml-0.5" />
              </span>
              <span>Watch Our Story</span>
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Controls Row: Mobile Dots + Slide Arrows */}
      <div className="flex items-center justify-between md:justify-end gap-2.5 absolute inset-x-5 sm:left-auto sm:right-8 lg:right-12 bottom-14 sm:bottom-20 z-20">
        <div className="flex md:hidden items-center gap-2">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Slide ${slide.num}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === current ? 'w-6 bg-[#f2c253]' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label="Previous campus slide"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 hover:bg-white text-[#0c234b] shadow-lg backdrop-blur-md flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label="Next campus slide"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 hover:bg-white text-[#0c234b] shadow-lg backdrop-blur-md flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
