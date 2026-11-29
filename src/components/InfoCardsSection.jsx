import { motion } from 'framer-motion'
import {
  Bell,
  CalendarDays,
  ArrowRight,
  ChevronDown,
} from 'lucide-react'
import { LATEST_NOTICES, UPCOMING_EVENTS } from '../data/schoolData'
import { SchoolCrest } from './SchoolCrest'
import { Reveal } from './Reveal'

export function InfoCardsSection({
  onOpenAbout,
  onOpenNotices,
  onSelectNotice,
  onSelectEvent,
}) {
  return (
    <section
      id="about"
      className="relative pt-12 sm:pt-14 pb-16 sm:pb-20 overflow-hidden"
    >
      {/* Subtle School Crest Watermark in background like reference */}
      <div
        className="pointer-events-none absolute left-[42%] top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.045] select-none"
        aria-hidden="true"
      >
        <SchoolCrest className="w-64 h-64 sm:w-80 sm:h-80 grayscale" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Left: Clean Editorial About Block matching Reference */}
          <Reveal delay={0.05} className="md:col-span-2 lg:col-span-5">
            <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-center sm:items-stretch group">
              <div className="w-full sm:w-[46%] shrink-0 overflow-hidden rounded-2xl shadow-[0_14px_34px_rgba(12,35,75,0.12)] border border-white/80 bg-slate-100 h-60 sm:h-auto">
                <img
                  src="/images/about-statue.jpg"
                  alt="Mary Jesus School Sanctuary Statue"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col justify-between py-1">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b8821d]">
                    About Our School
                  </p>
                  <h2 className="mt-1.5 font-serif text-[23px] sm:text-[26px] font-bold text-[#0c234b] leading-[1.2]">
                    A Legacy of Faith, Learning and Excellence
                  </h2>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#384d70]">
                    Mary Jesus Senior Secondary School is a renowned institution
                    dedicated to academic excellence, moral values, and the
                    all-round development of every student.
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={onOpenAbout}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#0c234b]/30 bg-white/80 backdrop-blur-sm text-[#0c234b] text-[13px] font-semibold hover:bg-[#0c234b] hover:text-white transition-all group/btn cursor-pointer"
                  >
                    <span>Know More</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Center: Latest Notices Card */}
          <Reveal delay={0.12} className="lg:col-span-4" id="updates">
            <div className="h-full bg-white/88 backdrop-blur-md rounded-2xl shadow-[0_12px_32px_rgba(12,35,75,0.06)] border border-white/90 p-5 flex flex-col justify-between hover:shadow-[0_16px_38px_rgba(12,35,75,0.1)] transition-shadow duration-300">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#fff7e2] text-[#d9971f]">
                      <Bell className="w-4 h-4" />
                    </span>
                    <h2 className="font-serif text-[19px] font-bold text-[#0c234b]">
                      Latest Notices
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenNotices}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#173a73] hover:text-[#d9971f] transition-colors cursor-pointer group"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>

                <div className="mt-2.5 divide-y divide-slate-100">
                  {LATEST_NOTICES.map((notice) => (
                    <button
                      key={notice.id}
                      type="button"
                      onClick={() => onSelectNotice(notice)}
                      className="w-full py-2.5 flex items-center gap-3 text-left group hover:bg-[#f5f8fe] px-2 rounded-lg transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#eef3fb] border border-[#dce6f7] flex flex-col items-center justify-center shrink-0 group-hover:bg-[#0c234b] group-hover:border-[#0c234b] transition-colors">
                        <span className="text-[13px] font-bold text-[#0c234b] leading-none group-hover:text-white">
                          {notice.day}
                        </span>
                        <span className="text-[10px] font-medium text-[#4a628a] mt-0.5 group-hover:text-[#f2c253]">
                          {notice.month}
                        </span>
                      </div>

                      <p className="text-[13.5px] font-semibold text-[#172c50] group-hover:text-[#0c234b] leading-snug">
                        {notice.title}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Upcoming Events Card */}
          <Reveal delay={0.18} className="lg:col-span-3">
            <div className="h-full bg-white/88 backdrop-blur-md rounded-2xl shadow-[0_12px_32px_rgba(12,35,75,0.06)] border border-white/90 p-5 flex flex-col justify-between hover:shadow-[0_16px_38px_rgba(12,35,75,0.1)] transition-shadow duration-300">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#fff7e2] text-[#d9971f]">
                      <CalendarDays className="w-4 h-4" />
                    </span>
                    <h2 className="font-serif text-[19px] font-bold text-[#0c234b]">
                      Upcoming Events
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectEvent(UPCOMING_EVENTS[0])}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#173a73] hover:text-[#d9971f] transition-colors cursor-pointer group"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>

                <div className="mt-2.5 divide-y divide-slate-100">
                  {UPCOMING_EVENTS.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => onSelectEvent(ev)}
                      className="w-full py-2.5 flex items-center gap-3 text-left group hover:bg-[#f5f8fe] px-2 rounded-lg transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#eef3fb] border border-[#dce6f7] flex flex-col items-center justify-center shrink-0 group-hover:bg-[#0c234b] group-hover:border-[#0c234b] transition-colors">
                        <span className="text-[13px] font-bold text-[#0c234b] leading-none group-hover:text-white">
                          {ev.day}
                        </span>
                        <span className="text-[10px] font-medium text-[#4a628a] mt-0.5 group-hover:text-[#f2c253]">
                          {ev.month}
                        </span>
                      </div>

                      <span className="text-[13.5px] font-semibold text-[#172c50] group-hover:text-[#0c234b] leading-snug">
                        {ev.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Centered "Scroll to Explore" Indicator matching Reference */}
        <div className="mt-8 flex justify-center">
          <a
            href="#essentials"
            className="inline-flex flex-col items-center gap-1 text-[#253f6d] hover:text-[#0c234b] transition-colors group"
          >
            <span className="w-5 h-8 rounded-full border-2 border-[#0c234b]/45 flex justify-center pt-1.5">
              <motion.span
                animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1 h-1.5 rounded-full bg-[#0c234b]"
              />
            </span>
            <span className="text-xs font-semibold tracking-wide">
              Scroll to Explore
            </span>
            <ChevronDown className="w-4 h-4 -mt-0.5 animate-bounce text-[#0c234b]/70" />
          </a>
        </div>
      </div>

      {/* Sweeping Navy + Gold Ribbon Wave at bottom matching Reference */}
      <div className="pointer-events-none mt-2 -mb-16 sm:-mb-20 relative z-10">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="w-full h-16 sm:h-24"
        >
          <path
            d="M0,110 L0,46 Q320,96 760,52 T1440,34 L1440,110 Z"
            fill="#0c234b"
          />
          <path
            d="M0,42 Q340,94 780,48 T1440,28"
            fill="none"
            stroke="#f2c253"
            strokeWidth="3.2"
          />
        </svg>
      </div>
    </section>
  )
}
