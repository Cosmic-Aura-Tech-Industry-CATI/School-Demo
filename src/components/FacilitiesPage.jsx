import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  BookOpen,
  FlaskConical,
  Monitor,
  Trophy,
  Sprout,
  Users,
  BriefcaseMedical,
  Bus,
} from 'lucide-react'
import { Reveal } from './Reveal'
import { Breadcrumb } from './Breadcrumb'
import { FacilityArtwork } from './FacilityArtwork'
import { FACILITIES_ITEMS } from '../data/facilitiesData'

const FACILITY_ICONS = {
  BookOpen,
  FlaskConical,
  Monitor,
  Trophy,
  Sprout,
  Users,
  BriefcaseMedical,
  Bus,
}

const HERO_MOTES = [
  { left: '14%', top: '26%', size: 5, delay: 0 },
  { left: '34%', top: '18%', size: 4, delay: 1.1 },
  { left: '24%', top: '64%', size: 4, delay: 1.9 },
]

export function FacilitiesPage({ onGoHome, currentPage = 'Facilities' }) {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])

  return (
    <div id="facilities" className="relative overflow-x-clip">
      {/* Unified Hero + Atmospheric Glass Cards Backdrop */}
      <section ref={heroRef} className="relative pt-12 sm:pt-16 pb-20 sm:pb-24">
        {/* Scroll-Parallax Campus Backdrop fading softly into ice mist */}
        <div className="absolute inset-x-0 top-0 h-[500px] sm:h-[540px] overflow-hidden pointer-events-none">
          <motion.div
            style={{ y: bgY }}
            className="absolute inset-0 w-full h-[116%] -top-[4%]"
          >
            <img
              src="/images/hero-campus.jpg"
              alt="Mary Jesus Senior Secondary School Campus"
              className="w-full h-full object-cover object-center select-none"
            />
          </motion.div>

          {/* Deep Navy Sweep matching Homepage */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(102deg, rgba(7, 25, 58, 0.94) 0%, rgba(12, 37, 84, 0.85) 38%, rgba(16, 48, 102, 0.4) 64%, rgba(8, 25, 58, 0.14) 100%)',
            }}
          />

          {/* Soft Diagonal Glass Light Streaks */}
          <svg
            viewBox="0 0 1440 540"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full hidden md:block"
          >
            <path
              d="M0,0 L700,0 C550,160 540,360 660,540 L0,540 Z"
              fill="rgba(10, 32, 74, 0.34)"
            />
            <path
              d="M280,10 Q520,120 790,260"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.5"
            />
          </svg>

          {/* Subtle Floating Gold Motes */}
          <div className="absolute inset-0 overflow-hidden">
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

          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#f4f7fb] via-[#eef4fc]/85 to-transparent" />
        </div>

        {/* Hero Heading + 8 Photo-Backed Glass Facility Cards */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-white pb-10 sm:pb-14"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[1.5px] w-8 bg-[#f2c253]/85" />
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-slate-100/95">
                Our
              </p>
              <span className="h-[1.5px] w-8 bg-[#f2c253]/85" />
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
              Facilities
            </h1>
            <p className="mt-2.5 text-sm sm:text-[15.5px] text-slate-100/90 font-medium">
              A Safe, Modern and Enriching Learning Environment
            </p>
            <Breadcrumb currentPage={currentPage} onGoHome={onGoHome} />
          </motion.div>

          {/* 8 Glassmorphic Photo Cards (4x2 Desktop Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FACILITIES_ITEMS.map((item, idx) => {
              const Icon = FACILITY_ICONS[item.icon]
              return (
                <Reveal key={item.title} delay={idx * 0.05} y={22}>
                  <div className="h-full portal-glass-card rounded-2xl p-3.5 flex flex-col group">
                    {/* Top Visual Thumbnail */}
                    <div className="h-36 sm:h-38 w-full rounded-xl overflow-hidden border border-white/85 bg-slate-100 shrink-0">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
                          <FacilityArtwork kind={item.illustration} />
                        </div>
                      )}
                    </div>

                    {/* Icon + Text Row */}
                    <div className="mt-3.5 px-1 pb-1 flex items-start gap-3">
                      <span className="w-11 h-11 rounded-xl bg-[#e9f1fc] border border-white text-[#143772] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] group-hover:scale-105 flex items-center justify-center shrink-0 transition-all duration-300 shadow-2xs">
                        <Icon className="w-5 h-5 stroke-[1.75]" />
                      </span>

                      <div className="min-w-0">
                        <h2 className="font-serif text-[16.5px] sm:text-[17.5px] font-bold text-[#0c234b] leading-snug">
                          {item.title}
                        </h2>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-[#384d70]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        {/* Sweeping Navy + Gold Wave Bottom */}
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 right-0 w-full h-14 sm:h-20 pointer-events-none z-10"
        >
          <path
            d="M0,90 L0,46 Q340,86 780,50 T1440,26 L1440,90 Z"
            fill="#0c234b"
          />
          <path
            d="M0,42 Q340,84 780,46 T1440,20"
            fill="none"
            stroke="#f2c253"
            strokeWidth="3.2"
          />
        </svg>
      </section>
    </div>
  )
}
