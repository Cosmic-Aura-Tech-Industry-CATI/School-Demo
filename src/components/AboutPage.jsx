import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import {
  Home,
  ChevronRight,
  ArrowRight,
  Play,
  Eye,
  Target,
  HeartHandshake,
  Check,
  Users,
  GraduationCap,
  UserCheck,
  Trophy,
  Landmark,
  BookOpen,
  Sprout,
  MonitorPlay,
  FlaskConical,
  Library,
  Medal,
} from 'lucide-react'
import { Reveal } from './Reveal'
import {
  VISION_MISSION_VALUES,
  ABOUT_STATS,
  LEGACY_MILESTONES,
  PRINCIPAL_MESSAGE,
  LEADERSHIP_TEAM,
  CAMPUS_HIGHLIGHTS,
} from '../data/aboutData'

const STAT_ICONS = {
  Users,
  GraduationCap,
  UserCheck,
  Trophy,
}

const MILESTONE_ICONS = {
  Church: Landmark,
  Users,
  BookOpen,
  Trophy,
  Sprout,
}

const CAMPUS_ICONS = {
  MonitorPlay,
  FlaskConical,
  Library,
  Medal,
}

function CountUpStat({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1100
    const start = performance.now()
    let raf

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(eased * value))
      if (t < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  )
}

export function AboutPage({ onGoHome, onOpenStory, onExploreFacilities }) {
  const heroRef = useRef(null)
  const [selectedLeader, setSelectedLeader] = useState(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bannerY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <div className="relative">
      {/* Page Hero Banner */}
      <section
        ref={heroRef}
        className="relative h-[280px] sm:h-[320px] lg:h-[350px] overflow-hidden bg-[#0a2147]"
      >
        <motion.div
          style={{ y: bannerY }}
          className="absolute inset-0 w-full h-[118%] -top-[6%]"
        >
          <img
            src="/images/hero-campus.jpg"
            alt="Mary Jesus Senior Secondary School Campus"
            className="w-full h-full object-cover object-center select-none"
          />
        </motion.div>

        {/* Faint Sanctuary Blend on Left */}
        <img
          src="/images/about-statue.jpg"
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute left-0 top-0 h-full w-64 object-cover object-top opacity-20 mix-blend-luminosity pointer-events-none select-none"
        />

        {/* Deep Navy Sweep */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(100deg, rgba(7, 25, 58, 0.94) 0%, rgba(12, 37, 84, 0.86) 38%, rgba(16, 48, 102, 0.42) 64%, rgba(8, 25, 58, 0.16) 100%)',
          }}
        />

        {/* Hero Copy + Breadcrumb */}
        <div className="relative z-10 max-w-7xl mx-auto h-full px-5 sm:px-8 lg:px-10 flex items-center pb-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-white"
          >
            {/* Flanked Cross Emblem */}
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[1.5px] w-10 bg-[#f2c253]/80" />
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#f2c253]" fill="currentColor">
                <path d="M10.5 2h3v6H19v3h-5.5v11h-3V11H5V8h5.5V2z" />
              </svg>
              <span className="h-[1.5px] w-10 bg-[#f2c253]/80" />
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              About Us
            </h1>
            <p className="mt-2.5 text-sm sm:text-[15px] text-slate-200/90 leading-relaxed max-w-md">
              Know more about Mary Jesus Senior Secondary School, our
              foundations, values and the journey of inspiring generations.
            </p>

            {/* Breadcrumb Pill */}
            <nav
              aria-label="Breadcrumb"
              className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/25 text-xs font-semibold text-white"
            >
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#f9d877] transition-colors cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#f2c253]" />
              <span className="text-[#f9d877]">About Us</span>
            </nav>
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

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14 sm:space-y-16 relative z-10">
        {/* Row 1: Intro + Vision / Mission / Values */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Intro Block */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <div className="h-full flex flex-col sm:flex-row gap-5 items-center sm:items-stretch">
              <div className="relative w-full sm:w-[46%] shrink-0 rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(12,35,75,0.12)] border border-white group h-60 sm:h-auto">
                <img
                  src="/images/about-statue.jpg"
                  alt="Mary Jesus Sanctuary Courtyard"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={onOpenStory}
                  aria-label="Watch School Story"
                  className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-gradient-to-b from-[#f8d36b] to-[#dfa12c] text-[#0c234b] shadow-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-[#0c234b] ml-0.5" />
                </button>
              </div>

              <div className="flex flex-col justify-between py-1">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b8821d]">
                    About Our School
                  </p>
                  <h2 className="mt-1.5 font-serif text-2xl sm:text-[26px] font-bold text-[#0c234b] leading-[1.2]">
                    A Legacy of Faith, Learning and Excellence
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#384d70]">
                    Mary Jesus Senior Secondary School is a renowned institution
                    dedicated to holistic education, fostering academic
                    excellence, moral values and the all-round development of
                    every learner.
                  </p>
                </div>

                <div className="mt-5">
                  <a
                    href="#legacy"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0c234b]/25 bg-white/85 text-[#0c234b] text-xs font-semibold hover:bg-[#0c234b] hover:text-white transition-all group"
                  >
                    <span>Read Our History</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Vision, Mission, Values Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {/* Vision */}
            <Reveal delay={0.1}>
              <div className="h-full portal-glass-card rounded-2xl p-6 flex flex-col justify-between text-center">
                <div>
                  <div className="w-11 h-11 rounded-full bg-[#fff7e2] border border-[#f5dfa9] text-[#d9971f] flex items-center justify-center mx-auto">
                    <Eye className="w-5 h-5" />
                  </div>
                  <h3 className="mt-3.5 font-serif text-lg font-bold text-[#0c234b]">
                    {VISION_MISSION_VALUES.vision.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#384d70]">
                    {VISION_MISSION_VALUES.vision.text}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Mission */}
            <Reveal delay={0.15}>
              <div className="h-full portal-glass-card rounded-2xl p-6 flex flex-col justify-between text-center">
                <div>
                  <div className="w-11 h-11 rounded-full bg-[#fff7e2] border border-[#f5dfa9] text-[#d9971f] flex items-center justify-center mx-auto">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="mt-3.5 font-serif text-lg font-bold text-[#0c234b]">
                    {VISION_MISSION_VALUES.mission.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#384d70]">
                    {VISION_MISSION_VALUES.mission.text}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Values */}
            <Reveal delay={0.2}>
              <div className="h-full portal-glass-card rounded-2xl p-6 flex flex-col">
                <div className="w-11 h-11 rounded-full bg-[#fff7e2] border border-[#f5dfa9] text-[#d9971f] flex items-center justify-center mx-auto">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h3 className="mt-3.5 font-serif text-lg font-bold text-[#0c234b] text-center">
                  {VISION_MISSION_VALUES.values.title}
                </h3>
                <ul className="mt-3 space-y-2 text-[13px] text-[#284068] font-medium">
                  {VISION_MISSION_VALUES.values.items.map((val) => (
                    <li key={val} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#dfa12c] shrink-0 stroke-[2.5]" />
                      <span>{val}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Navy Laurel Stats Strip */}
        <Reveal y={20}>
          <div className="relative rounded-2xl lg:rounded-full overflow-hidden bg-gradient-to-r from-[#091c3e] via-[#12336b] to-[#091c3e] text-white px-6 py-5 sm:px-10 shadow-[0_16px_40px_rgba(12,35,75,0.18)] border border-white/15">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-center">
              {ABOUT_STATS.map((stat) => {
                const Icon = STAT_ICONS[stat.icon]
                return (
                  <div
                    key={stat.label}
                    className="flex items-center justify-center gap-3.5"
                  >
                    <span className="w-10 h-10 rounded-full bg-white/10 text-[#f2c253] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 stroke-[1.75]" />
                    </span>
                    <div className="leading-tight">
                      <div className="font-serif text-2xl sm:text-[26px] font-bold text-white">
                        <CountUpStat value={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="text-xs text-slate-200/85 font-medium">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Row 2: Our Legacy Timeline + Principal's Message */}
        <div
          id="legacy"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left: Our Legacy */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0c234b]">
                Our Legacy
              </h2>
              <p className="text-xs sm:text-[13px] text-[#455b80] max-w-md">
                A journey of dedication, growth and steadfast commitment to
                quality education and character building.
              </p>
            </div>

            {/* Horizontal Gold Connector Track (XL Desktop) */}
            <div className="hidden xl:grid grid-cols-5 items-center mb-3 relative px-8">
              <div className="absolute left-12 right-12 top-1/2 -translate-y-1/2 h-[2px] bg-[#f2c253]/65" />
              {LEGACY_MILESTONES.map((m) => (
                <div key={m.year} className="flex justify-center relative z-10">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#f2c253] ring-4 ring-[#f4f7fb] shadow-xs" />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3.5">
              {LEGACY_MILESTONES.map((m, idx) => {
                const Icon = MILESTONE_ICONS[m.icon]
                return (
                  <Reveal key={m.year} delay={idx * 0.06} y={16}>
                    <div className="h-full portal-glass-card rounded-2xl p-4 text-center flex flex-col items-center">
                      <span className="w-9 h-9 rounded-xl bg-[#fff7e2] text-[#d9971f] flex items-center justify-center mb-2.5">
                        <Icon className="w-4.5 h-4.5" />
                      </span>
                      <div className="font-serif text-lg font-bold text-[#0c234b]">
                        {m.year}
                      </div>
                      <div className="text-xs font-bold text-[#1b3869] mt-0.5">
                        {m.title}
                      </div>
                      <p className="mt-2 text-[12px] leading-relaxed text-[#475d82]">
                        {m.description}
                      </p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </Reveal>

          {/* Right: Principal's Message */}
          <Reveal delay={0.14} className="lg:col-span-5" id="principal-message">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0c234b] mb-6">
              Principal&apos;s Message
            </h2>

            <div className="portal-glass-card rounded-2xl p-6 sm:p-7 relative">
              <span
                aria-hidden="true"
                className="font-serif text-5xl leading-none text-[#f2c253]/70 select-none block -mb-3"
              >
                &ldquo;
              </span>

              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start mt-1">
                <img
                  src={PRINCIPAL_MESSAGE.photo}
                  alt={PRINCIPAL_MESSAGE.name}
                  className="w-28 h-32 sm:w-32 sm:h-36 rounded-xl object-cover shadow-md border-2 border-white shrink-0"
                />

                <div>
                  <p className="text-[13.5px] leading-relaxed text-[#2f4569]">
                    {PRINCIPAL_MESSAGE.quote}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#0c234b]/10 flex items-center justify-between">
                    <div>
                      <div className="font-serif italic text-lg font-bold text-[#0c234b]">
                        {PRINCIPAL_MESSAGE.name}
                      </div>
                      <div className="text-xs font-semibold text-[#b8821d]">
                        {PRINCIPAL_MESSAGE.role}
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="font-serif text-4xl leading-none text-[#f2c253]/70 select-none"
                    >
                      &rdquo;
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Row 3: Our Leadership & Management + Our Campus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
          {/* Leadership */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#0c234b]">
                  Our Leadership &amp; Management
                </h2>
                <p className="text-xs text-[#455b80] mt-1">
                  Guided by visionary stewardship upholding quality education
                  and character formation.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3.5">
              {LEADERSHIP_TEAM.map((leader) => {
                const isSelected = selectedLeader?.name === leader.name
                return (
                  <button
                    key={leader.name}
                    type="button"
                    onClick={() =>
                      setSelectedLeader(isSelected ? null : leader)
                    }
                    className="portal-glass-card rounded-2xl p-3 text-left flex items-center gap-2.5 cursor-pointer group"
                  >
                    <img
                      src={leader.photo}
                      alt={leader.name}
                      className="w-11 h-12 rounded-xl object-cover border border-white shadow-xs shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-[12.5px] text-[#0c234b] leading-snug">
                        {leader.name}
                      </div>
                      <div className="text-[11px] font-medium text-[#52688d] mt-0.5">
                        {leader.role}
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#d9971f] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </button>
                )
              })}
            </div>

            {selectedLeader && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 p-4 rounded-xl bg-white/80 backdrop-blur-md border border-[#f2c253]/50 text-xs text-[#294066] flex items-center justify-between gap-3"
              >
                <span>
                  <strong className="text-[#0c234b]">
                    {selectedLeader.name} ({selectedLeader.role}):
                  </strong>{' '}
                  {selectedLeader.bio}
                </span>
              </motion.div>
            )}
          </Reveal>

          {/* Our Campus */}
          <Reveal delay={0.14} className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#0c234b]">
                  Our Campus
                </h2>
                <p className="text-xs text-[#455b80] mt-1">
                  A safe, modern and vibrant environment for learning, growth
                  and creativity.
                </p>
              </div>
              <button
                type="button"
                onClick={onExploreFacilities}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#0c234b]/25 bg-white/85 text-[#0c234b] text-xs font-semibold hover:bg-[#0c234b] hover:text-white transition-all cursor-pointer group"
              >
                <span>Explore Facilities</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {CAMPUS_HIGHLIGHTS.map((item) => {
                const Icon = CAMPUS_ICONS[item.icon]
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={onExploreFacilities}
                    className="portal-glass-card rounded-2xl overflow-hidden text-left group cursor-pointer"
                  >
                    <div className="h-24 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.label}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-2.5 py-2.5 flex items-center justify-center gap-1.5">
                      <Icon className="w-3.5 h-3.5 text-[#d9971f] shrink-0" />
                      <span className="text-[11.5px] font-bold text-[#0c234b] truncate">
                        {item.label}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
