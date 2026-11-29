import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
  Landmark,
  CalendarDays,
  GraduationCap,
  Trophy,
  Drama,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
} from 'lucide-react'
import { Reveal } from './Reveal'
import { Breadcrumb } from './Breadcrumb'
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  EXTRA_GALLERY_PHOTOS,
  GALLERY_PILLAR_FILTERS,
} from '../data/galleryData'

const ICON_MAP = {
  Landmark,
  CalendarDays,
  GraduationCap,
  Trophy,
  Drama,
}

const HERO_MOTES = [
  { left: '16%', top: '26%', size: 5, delay: 0 },
  { left: '34%', top: '18%', size: 4, delay: 1.0 },
  { left: '25%', top: '68%', size: 4, delay: 1.8 },
]

const lightboxSlideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 70 : -70, opacity: 0, scale: 0.97 }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir) => ({
    x: dir > 0 ? -70 : 70,
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.25, ease: 'easeIn' },
  }),
}

export function GalleryPage({ onGoHome, currentPage = 'Gallery' }) {
  const heroRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [showMore, setShowMore] = useState(false)
  const [[lightboxIdx, lightboxDir], setLightbox] = useState([null, 1])

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  const allPool = showMore
    ? [...GALLERY_PHOTOS, ...EXTRA_GALLERY_PHOTOS]
    : GALLERY_PHOTOS

  const visiblePhotos =
    activeCategory === 'All'
      ? allPool
      : allPool.filter((p) => p.category === activeCategory)

  const openLightbox = (idx) => setLightbox([idx, 1])
  const closeLightbox = () => setLightbox([null, 1])

  const stepLightbox = useCallback(
    (dir) => {
      if (lightboxIdx === null || visiblePhotos.length === 0) return
      setLightbox(([prev]) => [
        (prev + dir + visiblePhotos.length) % visiblePhotos.length,
        dir,
      ])
    },
    [lightboxIdx, visiblePhotos.length]
  )

  useEffect(() => {
    if (lightboxIdx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') stepLightbox(1)
      if (e.key === 'ArrowLeft') stepLightbox(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx, stepLightbox])

  const activePhoto = lightboxIdx !== null ? visiblePhotos[lightboxIdx] : null

  return (
    <div id="gallery-page" className="relative overflow-x-clip">
      {/* Gallery Hero Banner + Tilted Polaroid Collage */}
      <section
        ref={heroRef}
        className="relative min-h-[290px] sm:min-h-[330px] lg:min-h-[360px] pb-14 pt-10 sm:pt-12 overflow-hidden bg-[#0a2147]"
      >
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 w-full h-[118%] -top-[6%] pointer-events-none"
        >
          <img
            src="/images/hero-campus.jpg"
            alt="Mary Jesus Senior Secondary School Campus"
            className="w-full h-full object-cover object-center select-none"
          />
        </motion.div>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(104deg, rgba(7, 25, 58, 0.94) 0%, rgba(12, 37, 84, 0.88) 44%, rgba(16, 48, 102, 0.62) 72%, rgba(8, 25, 58, 0.45) 100%)',
          }}
        />

        {/* Light Diagonal Sweeps */}
        <svg
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none hidden md:block"
        >
          <path
            d="M0,0 L650,0 C515,120 505,250 610,360 L0,360 Z"
            fill="rgba(10, 32, 74, 0.34)"
          />
          <line
            x1="450"
            y1="0"
            x2="680"
            y2="340"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.2"
          />
        </svg>

        {/* Floating Gold Motes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {HERO_MOTES.map((m, i) => (
            <motion.span
              key={i}
              style={{ left: m.left, top: m.top, width: m.size, height: m.size }}
              animate={{ y: [0, -14, 0], opacity: [0.2, 0.55, 0.2] }}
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

        {/* Content: Left Title + Right Polaroid Collage */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md text-white self-start lg:self-center"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[1.5px] w-7 bg-[#f2c253]/85" />
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-slate-100/95">
                Welcome To
              </p>
              <span className="h-[1.5px] w-7 bg-[#f2c253]/85" />
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">
              Gallery
            </h1>
            <p className="mt-2.5 text-sm sm:text-[15.5px] text-slate-200/90 font-medium">
              Capturing School Life, Learning and Celebrations
            </p>
            <Breadcrumb currentPage={currentPage} onGoHome={onGoHome} />
          </motion.div>

          {/* 3 Tilted Framed Collage Photos matching Reference */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="hidden md:flex items-center justify-end gap-2 lg:gap-3 pr-2"
          >
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All')
                openLightbox(7)
              }}
              className="w-40 lg:w-44 h-28 lg:h-30 p-1.5 bg-white/95 rounded-xl shadow-2xl -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <img
                src="/images/hero-student-life.jpg"
                alt="Student Life Moments"
                className="w-full h-full object-cover object-top rounded-lg"
              />
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveCategory('All')
                openLightbox(0)
              }}
              className="w-52 lg:w-60 h-32 lg:h-36 p-1.5 bg-white rounded-xl shadow-2xl rotate-1 z-10 hover:rotate-0 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <img
                src="/images/hero-campus.jpg"
                alt="School Campus"
                className="w-full h-full object-cover rounded-lg"
              />
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveCategory('All')
                openLightbox(4)
              }}
              className="w-40 lg:w-44 h-28 lg:h-30 p-1.5 bg-white/95 rounded-xl shadow-2xl rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <img
                src="/images/gallery-cultural-dance.jpg"
                alt="Cultural Celebrations"
                className="w-full h-full object-cover rounded-lg"
              />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Overlapping Frosted Filter Bar */}
      <div className="relative z-30 -mt-8 sm:-mt-9 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-white/75 backdrop-blur-xl rounded-2xl shadow-[0_14px_38px_rgba(12,35,75,0.1)] border border-white/90 px-2.5 py-2.5 sm:px-5 sm:py-3">
          <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center justify-between gap-1.5 sm:gap-2">
            {GALLERY_CATEGORIES.map((cat) => {
              const Icon = cat.icon ? ICON_MAP[cat.icon] : null
              const active = activeCategory === cat.id

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative sm:flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-full text-[11.5px] sm:text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-[#0c234b] font-bold'
                      : 'text-[#1c345e] hover:text-[#0c234b] hover:bg-white/60'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="galleryFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-b from-[#f8d36b] to-[#dfa12c] shadow-[0_6px_16px_rgba(242,194,83,0.35)]"
                    />
                  )}
                  {Icon && (
                    <Icon className="relative z-10 w-4 h-4 stroke-[1.8]" />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Photo Grid + Summary Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-16 sm:pb-20 relative z-10 space-y-8">
        {/* 4x2 Glassmorphic Photo Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visiblePhotos.map((photo, idx) => (
              <motion.button
                key={photo.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                onClick={() => openLightbox(idx)}
                className="portal-glass-card rounded-2xl p-2 text-left group cursor-pointer flex flex-col overflow-hidden"
              >
                <div className="relative h-44 sm:h-46 w-full rounded-xl overflow-hidden bg-slate-100">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#081936]/0 group-hover:bg-[#081936]/30 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all px-3 py-1.5 rounded-full bg-white/90 text-[#0c234b] text-xs font-bold inline-flex items-center gap-1.5 shadow-md">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </span>
                  </div>
                </div>

                <div className="py-3 px-2 text-center">
                  <h2 className="font-serif text-[15.5px] font-bold text-[#0c234b]">
                    {photo.title}
                  </h2>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom 4-Item Frosted Category Strip */}
        <Reveal delay={0.08}>
          <div className="portal-glass-card rounded-2xl p-2 sm:p-2.5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:divide-x lg:divide-[#0c234b]/10">
              {GALLERY_PILLAR_FILTERS.map((item) => {
                const Icon = ICON_MAP[item.icon]
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setActiveCategory(item.category)
                      window.scrollTo({ top: 300, behavior: 'smooth' })
                    }}
                    className="flex items-center justify-center gap-3 py-2.5 px-3 rounded-xl lg:rounded-none hover:bg-white/60 lg:hover:bg-transparent transition-colors cursor-pointer group"
                  >
                    <span className="w-9 h-9 rounded-xl bg-[#fff7e2] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-4.5 h-4.5 stroke-[1.75]" />
                    </span>
                    <span className="text-[13px] sm:text-[13.5px] font-bold text-[#0c234b]">
                      {item.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* View More Photos Pill Button */}
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            className="shimmer-sweep inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-b from-[#f8d36b] to-[#dfa12c] text-[#0c234b] font-bold text-sm shadow-[0_10px_24px_rgba(242,194,83,0.35)] hover:-translate-y-0.5 transition-all cursor-pointer group"
          >
            <span>{showMore ? 'Show Featured Photos' : 'View More Photos'}</span>
            <ArrowRight
              className={`w-4 h-4 transition-transform ${
                showMore ? 'rotate-180' : 'group-hover:translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Sweeping Navy + Gold Wave Bottom */}
      <svg
        viewBox="0 0 1440 85"
        preserveAspectRatio="none"
        className="w-full h-14 sm:h-18 -mb-1 pointer-events-none relative z-10"
      >
        <path
          d="M0,85 L0,46 Q360,82 820,44 T1440,24 L1440,85 Z"
          fill="#0c234b"
        />
        <path
          d="M0,42 Q360,80 820,40 T1440,18"
          fill="none"
          stroke="#f2c253"
          strokeWidth="3.2"
        />
      </svg>

      {/* Photo Sliding Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[95] bg-[#061229]/82 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto bg-white/12 backdrop-blur-xl border border-white/25 rounded-3xl shadow-2xl"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-9 h-9 rounded-full bg-[#081936]/75 text-white hover:bg-white hover:text-[#081936] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-[240px] sm:h-[420px] lg:h-[460px] bg-[#081936] overflow-hidden">
                <AnimatePresence initial={false} custom={lightboxDir} mode="sync">
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.image}
                    alt={activePhoto.title}
                    custom={lightboxDir}
                    variants={lightboxSlideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous photo"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white text-white hover:text-[#0c234b] backdrop-blur-md flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next photo"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white text-white hover:text-[#0c234b] backdrop-blur-md flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 py-4 bg-[#081936]/90 text-white flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f2c253] text-[#0c234b] text-[10.5px] font-bold uppercase tracking-wider mb-1">
                    {activePhoto.category}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-bold">
                    {activePhoto.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {activePhoto.caption}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#f9d877] tabular-nums">
                  {lightboxIdx + 1} / {visiblePhotos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
