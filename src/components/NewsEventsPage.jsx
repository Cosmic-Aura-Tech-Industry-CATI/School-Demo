import { useState, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
  Newspaper,
  CalendarDays,
  ArrowRight,
  MapPin,
  Trophy,
  Users,
  Music,
  Clock,
  X,
} from 'lucide-react'
import { Reveal } from './Reveal'
import { Breadcrumb } from './Breadcrumb'
import {
  LATEST_NEWS_ITEMS,
  EXTRA_NEWS_ITEMS,
  UPCOMING_EVENTS_LIST,
} from '../data/newsEventsData'

const EVENT_ICONS = {
  Trophy,
  Users,
  Music,
}

const HERO_MOTES = [
  { left: '15%', top: '26%', size: 5, delay: 0 },
  { left: '34%', top: '18%', size: 4, delay: 1.0 },
  { left: '24%', top: '64%', size: 4, delay: 1.8 },
]

export function NewsEventsPage({ onGoHome, currentPage = 'News & Events' }) {
  const heroRef = useRef(null)
  const [showAllNews, setShowAllNews] = useState(false)
  const [activeDetail, setActiveDetail] = useState(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])

  const newsList = showAllNews
    ? [...LATEST_NEWS_ITEMS, ...EXTRA_NEWS_ITEMS]
    : LATEST_NEWS_ITEMS

  return (
    <div id="news-events" className="relative overflow-x-clip">
      {/* Unified Atmospheric Hero + Floating Glass Cards Backdrop */}
      <section ref={heroRef} className="relative pt-14 sm:pt-18 pb-20 sm:pb-24">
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

          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(102deg, rgba(7, 25, 58, 0.94) 0%, rgba(12, 37, 84, 0.86) 40%, rgba(16, 48, 102, 0.4) 66%, rgba(8, 25, 58, 0.14) 100%)',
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

        {/* Hero Heading + 2-Column Glass Cards */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-white pb-10 sm:pb-14"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[1.5px] w-7 bg-[#f2c253]/85" />
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-slate-100/95">
                News &amp; Events
              </p>
              <span className="h-[1.5px] w-7 bg-[#f2c253]/85" />
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
              News &amp; Events
            </h1>
            <p className="mt-2.5 text-sm sm:text-[15px] text-slate-100/90 leading-relaxed max-w-lg">
              Stay updated with the latest happenings, achievements and upcoming
              events at Mary Jesus Senior Secondary School.
            </p>
            <Breadcrumb currentPage={currentPage} onGoHome={onGoHome} />
          </motion.div>

          {/* 2-Column Frosted Glass Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Latest News */}
            <Reveal delay={0.05} className="lg:col-span-6">
              <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3.5 border-b border-[#0c234b]/10">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-[#e9f1fc] border border-white text-[#143772] flex items-center justify-center shrink-0">
                        <Newspaper className="w-4.5 h-4.5" />
                      </span>
                      <h2 className="font-serif text-xl sm:text-[22px] font-bold text-[#0c234b]">
                        Latest News
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowAllNews((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#173a73] hover:text-[#d9971f] transition-colors cursor-pointer group"
                    >
                      <span>{showAllNews ? 'Show Less' : 'View All'}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>

                  <div className="mt-3 divide-y divide-slate-200/60">
                    {newsList.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          setActiveDetail({ kind: 'news', data: item })
                        }
                        className="w-full py-3.5 px-2.5 rounded-xl flex flex-col sm:flex-row gap-4 text-left hover:bg-white/60 transition-colors cursor-pointer group"
                      >
                        <div className="w-full sm:w-40 h-32 sm:h-24 rounded-xl overflow-hidden shrink-0 border border-white shadow-xs bg-slate-100">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        <div className="min-w-0 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-serif text-[15.5px] font-bold text-[#0c234b] leading-snug group-hover:text-[#173f82] transition-colors">
                              {item.title}
                            </h3>
                            <p className="mt-1 text-[12.5px] leading-relaxed text-[#384d70] line-clamp-2">
                              {item.summary}
                            </p>
                          </div>

                          <div className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#50668b]">
                            <CalendarDays className="w-3.5 h-3.5 text-[#d9971f]" />
                            <span>{item.date}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: Upcoming Events */}
            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3.5 border-b border-[#0c234b]/10">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-[#e9f1fc] border border-white text-[#143772] flex items-center justify-center shrink-0">
                        <CalendarDays className="w-4.5 h-4.5" />
                      </span>
                      <h2 className="font-serif text-xl sm:text-[22px] font-bold text-[#0c234b]">
                        Upcoming Events
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveDetail({
                          kind: 'event',
                          data: UPCOMING_EVENTS_LIST[0],
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#173a73] hover:text-[#d9971f] transition-colors cursor-pointer group"
                    >
                      <span>View All</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>

                  <div className="mt-3 divide-y divide-slate-200/60">
                    {UPCOMING_EVENTS_LIST.map((ev) => {
                      const EvIcon = EVENT_ICONS[ev.icon] || CalendarDays
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() =>
                            setActiveDetail({ kind: 'event', data: ev })
                          }
                          className="w-full py-4 px-2.5 rounded-xl flex items-center justify-between gap-4 text-left hover:bg-white/60 transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className="w-12 h-13 rounded-xl bg-[#eef3fb] border border-white group-hover:bg-[#0c234b] flex flex-col items-center justify-center shrink-0 transition-colors duration-300">
                              <span className="text-[16px] font-extrabold text-[#0c234b] group-hover:text-white leading-none">
                                {ev.day}
                              </span>
                              <span className="text-[11px] font-semibold text-[#4a628a] group-hover:text-[#f2c253] mt-0.5">
                                {ev.month}
                              </span>
                            </div>

                            <span className="hidden sm:inline-flex w-10 h-10 rounded-xl bg-white/75 border border-white text-[#143772] items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                              <EvIcon className="w-5 h-5 stroke-[1.75]" />
                            </span>

                            <div className="min-w-0">
                              <h3 className="font-serif text-[16px] font-bold text-[#0c234b] leading-snug">
                                {ev.title}
                              </h3>
                              <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#50668b]">
                                <MapPin className="w-3.5 h-3.5 text-[#d9971f]" />
                                <span>{ev.venue}</span>
                              </p>
                            </div>
                          </div>

                          <span className="w-8 h-8 rounded-full bg-[#eef3fb] border border-white text-[#143772] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </Reveal>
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

      {/* Glass Reader Modal for News / Event Details */}
      <AnimatePresence>
        {activeDetail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveDetail(null)}
            className="fixed inset-0 z-[95] bg-[#061229]/72 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[90dvh] overflow-y-auto bg-white/95 backdrop-blur-xl rounded-2xl border border-white shadow-2xl"
            >
              <div className="bg-gradient-to-r from-[#0c234b] to-[#163a74] px-6 py-4 text-white flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#f2c253]">
                    {activeDetail.kind === 'news'
                      ? activeDetail.data.date
                      : `${activeDetail.data.day} ${activeDetail.data.month} • Upcoming Event`}
                  </p>
                  <h3 className="font-serif text-xl font-bold mt-0.5">
                    {activeDetail.data.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveDetail(null)}
                  aria-label="Close modal"
                  className="p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                {activeDetail.kind === 'news' ? (
                  <>
                    <img
                      src={activeDetail.data.image}
                      alt={activeDetail.data.title}
                      className="w-full h-48 object-cover rounded-xl border border-slate-200"
                    />
                    <p className="text-sm leading-relaxed text-[#384d70]">
                      {activeDetail.data.fullStory}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-sm leading-relaxed text-[#384d70]">
                      {activeDetail.data.description}
                    </p>
                    <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-[#0c234b]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#d9971f]" />
                        {activeDetail.data.venue}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#d9971f]" />
                        {activeDetail.data.time}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
