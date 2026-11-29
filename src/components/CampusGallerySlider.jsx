import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight, Camera } from 'lucide-react'
import { GALLERY_SLIDES } from '../data/schoolData'
import { Reveal } from './Reveal'

const CATEGORIES = ['All', 'Campus', 'Academics', 'Sports', 'Library']

const galleryVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 70 : -70,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir) => ({
    x: dir > 0 ? -70 : 70,
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  }),
}

export function CampusGallerySlider() {
  const [category, setCategory] = useState('All')
  const [[index, direction], setSlide] = useState([0, 1])
  const [paused, setPaused] = useState(false)
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  })
  const frameScale = useTransform(scrollYProgress, [0, 1], [0.96, 1])

  const filtered =
    category === 'All'
      ? GALLERY_SLIDES
      : GALLERY_SLIDES.filter((item) => item.category === category)

  const safeIndex = index % filtered.length

  const move = useCallback(
    (dir) => {
      setSlide(([prev]) => [(prev + dir + filtered.length) % filtered.length, dir])
    },
    [filtered.length]
  )

  useEffect(() => {
    setSlide([0, 1])
  }, [category])

  useEffect(() => {
    if (paused || filtered.length <= 1) return
    const id = setInterval(() => move(1), 5000)
    return () => clearInterval(id)
  }, [paused, filtered.length, move])

  const active = filtered[safeIndex]

  return (
    <section
      ref={containerRef}
      id="gallery"
      className="relative py-14 sm:py-18"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 text-[#112d5e] border border-slate-200/80 text-xs font-bold uppercase tracking-[0.2em]">
              <Camera className="w-3.5 h-3.5 text-[#d9971f]" />
              Campus Photo Tour
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-[#0c234b]">
              Life at Mary Jesus
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  category === cat
                    ? 'bg-[#0c234b] text-white shadow-sm'
                    : 'bg-white/90 text-[#27406b] border border-slate-200 hover:border-[#0c234b]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Scroll-Scaled Sliding Carousel */}
        <motion.div
          style={{ scale: frameScale }}
          className="transform-gpu relative rounded-3xl overflow-hidden bg-[#0c234b] shadow-[0_20px_50px_rgba(12,35,75,0.14)] border border-white/80"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative h-[320px] sm:h-[420px] lg:h-[470px] overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="sync">
              <motion.div
                key={active.id}
                custom={direction}
                variants={galleryVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 w-full h-full"
              >
                <img
                  src={active.image}
                  alt={active.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081936]/90 via-[#081936]/20 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Caption Overlay */}
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-xl text-white">
                <span className="inline-block px-3 py-1 rounded-full bg-[#f2c253] text-[#0c234b] text-[11px] font-bold uppercase tracking-wider mb-2">
                  {active.category}
                </span>
                <h3 className="font-serif text-xl sm:text-3xl font-bold">
                  {active.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-200/90">
                  {active.caption}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Previous gallery photo"
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Next gallery photo"
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="bg-white/95 backdrop-blur-sm p-2.5 sm:p-4 border-t border-slate-200/70">
            <div className="grid grid-cols-5 gap-1.5 sm:gap-3">
              {filtered.map((item, idx) => {
                const isCurrent = idx === safeIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSlide([idx, idx > safeIndex ? 1 : -1])}
                    className={`relative rounded-xl overflow-hidden h-12 sm:h-20 transition-all cursor-pointer ${
                      isCurrent
                        ? 'ring-2 ring-[#dfa12c] ring-offset-2 scale-[1.02]'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </button>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
