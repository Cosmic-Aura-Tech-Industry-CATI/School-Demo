import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  Users,
  Trophy,
  Palette,
  Crown,
  CalendarDays,
  HeartHandshake,
  MessageSquare,
  Music,
  Sparkles,
  Drama,
  FlaskConical,
  BookOpen,
  Sprout,
  Flame,
  Atom,
  Award,
  ArrowRight,
  Shield,
  Feather,
  Trees,
} from 'lucide-react'
import { Reveal } from './Reveal'
import { Breadcrumb } from './Breadcrumb'
import {
  STUDENT_LIFE_PILLARS,
  COCURRICULAR_CLUBS,
  SCHOOL_HOUSES,
  SIGNATURE_EVENTS,
} from '../data/studentLifeData'

const PILLAR_ICONS = {
  Users,
  Trophy,
  Palette,
  Crown,
  CalendarDays,
  HeartHandshake,
}

const CLUB_ICONS = {
  MessageSquare,
  Music,
  Sparkles,
  Drama,
  FlaskConical,
  BookOpen,
  Sprout,
}

const EVENT_ICONS = {
  Sparkles,
  Flame,
  Atom,
  Award,
  Music,
}

function HouseShield({ color, emblem }) {
  const Icon =
    emblem === 'shield'
      ? Shield
      : emblem === 'feather'
        ? Feather
        : emblem === 'tree'
          ? Trees
          : Flame

  return (
    <div className="relative w-12 h-13 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 48 54" className="w-full h-full drop-shadow-xs">
        <path
          d="M6 7 C16 3, 32 3, 42 7 V26 C42 38, 32 47, 24 51 C16 47, 6 38, 6 26 V7Z"
          fill={color}
          stroke="#ffffff"
          strokeWidth="2.5"
        />
      </svg>
      <Icon className="w-5 h-5 text-white absolute top-3.5" strokeWidth={2} />
    </div>
  )
}

export function StudentLifePage({
  onGoHome,
  onExploreGallery,
  currentPage = 'Student Life',
}) {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bannerY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <div id="student-life" className="relative">
      {/* Student Life Hero Banner (Unified Theme) */}
      <section
        ref={heroRef}
        className="relative min-h-[285px] sm:min-h-[320px] lg:min-h-[350px] pt-10 pb-16 sm:pt-12 sm:pb-20 flex items-center overflow-hidden bg-[#0a2147]"
      >
        <motion.div
          style={{ y: bannerY }}
          className="absolute inset-0 w-full h-[118%] -top-[6%]"
        >
          <img
            src="/images/hero-student-life.jpg"
            alt="Students at Mary Jesus Senior Secondary School"
            className="w-full h-full object-cover object-[center_35%] select-none"
          />
        </motion.div>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(100deg, rgba(7, 25, 58, 0.94) 0%, rgba(12, 37, 84, 0.86) 36%, rgba(16, 48, 102, 0.44) 60%, rgba(8, 25, 58, 0.14) 100%)',
          }}
        />

        {/* Subtle Light Sweep */}
        <svg
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none hidden md:block"
        >
          <path
            d="M0,0 L650,0 C520,120 510,250 615,360 L0,360 Z"
            fill="rgba(10, 32, 74, 0.34)"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-white"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[1.5px] w-8 bg-[#f2c253]/85" />
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-slate-100/95">
                Student Life
              </p>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Student Life
            </h1>
            <p className="mt-2 text-sm sm:text-[15.5px] text-slate-200/90 font-medium">
              Learning Beyond the Classroom
            </p>

            <Breadcrumb currentPage={currentPage} onGoHome={onGoHome} />
          </motion.div>
        </div>

        {/* Sweeping White + Gold Wave Bottom */}
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 right-0 w-full h-10 sm:h-14 pointer-events-none z-20"
        >
          <path
            d="M0,70 L0,48 Q420,16 960,42 T1440,14 L1440,70 Z"
            fill="#f4f7fb"
          />
          <path
            d="M0,46 Q420,14 960,40 T1440,12"
            fill="none"
            stroke="#f2c253"
            strokeWidth="3"
          />
        </svg>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-11 sm:space-y-12 relative z-10">
        {/* Row 1: Our Student Life Intro + 6 Student Life Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <Reveal delay={0.04} className="lg:col-span-4">
            <div className="h-full portal-glass-card rounded-2xl p-6 sm:p-7 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[2px] w-7 bg-[#f2c253]" />
                <h2 className="font-serif text-2xl font-bold text-[#0c234b]">
                  Our Student Life
                </h2>
              </div>
              <p className="text-[13.5px] sm:text-sm leading-relaxed text-[#384d70]">
                At Mary Jesus Senior Secondary School, student life nurtures the
                all-round and holistic development of every learner. Through a
                wide range of activities and meaningful experiences, students
                discover their interests, participate actively, build
                confidence, and grow with strong values and a sense of
                responsibility.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {STUDENT_LIFE_PILLARS.map((item, idx) => {
              const Icon = PILLAR_ICONS[item.icon]
              return (
                <Reveal key={item.title} delay={0.06 + idx * 0.04} y={18}>
                  <div className="h-full portal-glass-card rounded-2xl p-5 flex items-start gap-3.5 group">
                    <span className="w-11 h-11 rounded-2xl bg-[#e9f1fc] border border-white text-[#143772] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] group-hover:scale-105 flex items-center justify-center shrink-0 transition-all duration-300">
                      <Icon className="w-5 h-5 stroke-[1.75]" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-[15.5px] font-bold text-[#0c234b] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#384d70]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        {/* Row 2: Co-curricular Activities */}
        <Reveal id="clubs" delay={0.06}>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-5">
            <div className="flex items-center gap-3 shrink-0">
              <span className="h-[2px] w-7 bg-[#f2c253]" />
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0c234b]">
                Co-curricular Activities
              </h2>
            </div>
            <span className="hidden sm:inline text-slate-300">|</span>
            <p className="text-xs sm:text-[13px] text-[#455b80]">
              A wide range of activities that enrich learning, spark talent and
              build essential life skills.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {COCURRICULAR_CLUBS.map((club) => {
              const Icon = CLUB_ICONS[club.icon]
              return (
                <div
                  key={club.label}
                  className="portal-glass-card rounded-xl px-3.5 py-3 flex items-center justify-center gap-2.5 group"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#e9f1fc] text-[#143772] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-4 h-4 stroke-[1.8]" />
                  </span>
                  <span className="text-xs sm:text-[13px] font-bold text-[#0c234b] leading-tight">
                    {club.label}
                  </span>
                </div>
              )
            })}
          </div>
        </Reveal>

        {/* Row 3: House System / Team Spirit */}
        <Reveal id="houses" delay={0.08}>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-5">
            <div className="flex items-center gap-3 shrink-0">
              <span className="h-[2px] w-7 bg-[#f2c253]" />
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0c234b]">
                House System / Team Spirit
              </h2>
            </div>
            <span className="hidden sm:inline text-slate-300">|</span>
            <p className="text-xs sm:text-[13px] text-[#455b80]">
              Our House System builds team spirit, healthy competition,
              leadership and a strong sense of belonging.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SCHOOL_HOUSES.map((house) => (
              <div
                key={house.name}
                style={{
                  borderColor: house.borderTint,
                  background: `linear-gradient(145deg, rgba(255,255,255,0.72), ${house.bgTint})`,
                }}
                className="portal-glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3.5"
              >
                <HouseShield color={house.accent} emblem={house.emblem} />
                <div className="min-w-0">
                  <h3 className="font-serif text-[15px] font-bold text-[#0c234b] leading-snug">
                    {house.name}
                  </h3>
                  <p className="mt-1 text-[11.5px] font-medium text-[#3b527a]">
                    {house.motto}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Row 4: Signature Events / Annual Highlights */}
        <Reveal delay={0.1}>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-5">
            <div className="flex items-center gap-3 shrink-0">
              <span className="h-[2px] w-7 bg-[#f2c253]" />
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0c234b]">
                Signature Events / Annual Highlights
              </h2>
            </div>
            <span className="hidden sm:inline text-slate-300">|</span>
            <p className="text-xs sm:text-[13px] text-[#455b80]">
              Memorable events that showcase our students&apos; talent,
              creativity, teamwork and school spirit.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SIGNATURE_EVENTS.map((ev) => {
              const Icon = EVENT_ICONS[ev.icon]
              return (
                <div
                  key={ev.title}
                  className="portal-glass-card rounded-2xl p-4 flex items-start gap-3 group"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#e9f1fc] text-[#143772] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-5 h-5 stroke-[1.75]" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-serif text-[14.5px] font-bold text-[#0c234b] leading-snug">
                      {ev.title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#384d70]">
                      {ev.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>

        {/* Bottom Navy CTA Strip matching Website Theme */}
        <Reveal delay={0.08}>
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#091c3d] via-[#113168] to-[#0a2147] text-white px-6 py-6 sm:px-9 sm:py-7 shadow-[0_18px_42px_rgba(12,35,75,0.2)]">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <span className="w-11 h-11 rounded-2xl bg-white/10 text-[#f2c253] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </span>
                <p className="font-serif text-lg sm:text-xl font-semibold text-white">
                  Explore Activities. Discover Your Talent. Be a Part of Our
                  Vibrant <span className="italic text-[#f9d877]">Student Life!</span>
                </p>
              </div>

              <button
                type="button"
                onClick={onExploreGallery}
                className="shimmer-sweep self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#f8d36b] to-[#dfa12c] text-[#0c234b] font-bold text-xs sm:text-sm shadow-md hover:-translate-y-0.5 transition-all cursor-pointer shrink-0 group"
              >
                <span>Explore Student Life</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
