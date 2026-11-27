import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  Home,
  ChevronRight,
  ArrowRight,
  BookOpen,
  Users,
  GraduationCap,
  Layers,
  Microscope,
  TrendingUp,
  Atom,
  Calculator,
  Languages,
  Globe2,
  Monitor,
  Palette,
  Activity,
  Music,
  HeartHandshake,
  Presentation,
  ClipboardCheck,
  Trophy,
  CalendarDays,
  CalendarCheck,
  BookOpenCheck,
  FileSpreadsheet,
  Download,
  CheckCircle2,
} from 'lucide-react'
import { Reveal } from './Reveal'
import {
  CURRICULUM_LEVELS,
  SENIOR_STREAMS,
  DEPARTMENT_AREAS,
  ACADEMIC_MILESTONES,
  BOARD_HIGHLIGHTS,
} from '../data/academicsData'

const LEVEL_ICONS = { Users, GraduationCap, Layers }
const STREAM_ICONS = { Microscope, TrendingUp, BookOpen }
const DEPT_ICONS = {
  Atom,
  Calculator,
  BookOpen,
  Languages,
  Globe2,
  Monitor,
  Palette,
  Activity,
  Music,
  HeartHandshake,
}
const MILESTONE_ICONS = {
  CalendarCheck,
  BookOpenCheck,
  FileSpreadsheet,
  GraduationCap,
}

export function AcademicsPage({ onGoHome, onOpenAdmissions }) {
  const heroRef = useRef(null)
  const [syllabusDownloaded, setSyllabusDownloaded] = useState(false)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bannerY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  const handleDownloadCurriculum = () => {
    const summary = [
      'MARY JESUS SENIOR SECONDARY SCHOOL',
      'Curriculum Overview (CBSE Pattern | Classes VI - XII)',
      '',
      'Class Wings:',
      '- Middle School: Classes VI - VIII',
      '- Secondary: Classes IX - X',
      '- Senior Secondary: Classes XI - XII (Science, Commerce, Humanities)',
      '',
      'Academic Milestones:',
      '- Session Commencement: April 2025',
      '- Periodic Assessments: July & November 2025',
      '- Term Examinations: September & February 2026',
      '- Result Declaration: March 2026',
    ].join('\n')

    const blob = new Blob([summary], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'Mary-Jesus-School-Curriculum-Overview.txt'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
    setSyllabusDownloaded(true)
    setTimeout(() => setSyllabusDownloaded(false), 3000)
  }

  return (
    <div className="relative">
      {/* Academics Hero Banner */}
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

        <img
          src="/images/about-statue.jpg"
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute left-0 top-0 h-full w-64 object-cover object-top opacity-20 mix-blend-luminosity pointer-events-none select-none"
        />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(100deg, rgba(7, 25, 58, 0.94) 0%, rgba(12, 37, 84, 0.86) 38%, rgba(16, 48, 102, 0.42) 64%, rgba(8, 25, 58, 0.16) 100%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-5 sm:px-8 lg:px-10 flex items-center pb-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-white"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[1.5px] w-10 bg-[#f2c253]/80" />
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#f2c253]" fill="currentColor">
                <path d="M10.5 2h3v6H19v3h-5.5v11h-3V11H5V8h5.5V2z" />
              </svg>
              <span className="h-[1.5px] w-10 bg-[#f2c253]/80" />
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Academics
            </h1>
            <p className="mt-2.5 text-sm sm:text-[15px] text-slate-200/90 leading-relaxed max-w-md">
              Fostering academic excellence through a strong foundation,
              holistic learning and future-ready education.
            </p>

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
              <span className="text-[#f9d877]">Academics</span>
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

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-11 sm:space-y-13 relative z-10">
        {/* Row 1: Learning Philosophy + Curriculum / Classes Offered */}
        <div
          id="curriculum"
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch"
        >
          {/* Left: Classroom Photo + Philosophy */}
          <Reveal delay={0.04} className="lg:col-span-6">
            <div className="h-full flex flex-col sm:flex-row gap-5 items-center sm:items-stretch">
              <div className="w-full sm:w-[46%] shrink-0 rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(12,35,75,0.12)] border border-white group h-56 sm:h-auto">
                <img
                  src="/images/hero-academics.jpg"
                  alt="Students in classroom at Mary Jesus Senior Secondary School"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col justify-between py-1">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b8821d]">
                    Academic Overview
                  </p>
                  <h2 className="mt-1.5 font-serif text-2xl sm:text-[26px] font-bold text-[#0c234b] leading-[1.2]">
                    Our Learning Philosophy
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#384d70]">
                    At Mary Jesus Senior Secondary School, we believe in a
                    learner-centric, value-based and comprehensive education
                    that nurtures curiosity, critical thinking, creativity and
                    character.
                  </p>
                </div>

                <div className="mt-5">
                  <a
                    href="#methodology"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0c234b]/25 bg-white/85 text-[#0c234b] text-xs font-semibold hover:bg-[#0c234b] hover:text-white transition-all group"
                  >
                    <span>Read Our Learning Philosophy</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Curriculum / Classes Offered */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="h-full portal-glass-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#fff7e2] border border-[#f5dfa9] text-[#d9971f] flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#0c234b]">
                    Curriculum / Classes Offered
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#384d70]">
                  A structured and progressive curriculum aligned with CBSE
                  (Classes VI to XII) that builds strong subject knowledge, life
                  skills and global competencies.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CURRICULUM_LEVELS.map((lvl) => {
                  const Icon = LEVEL_ICONS[lvl.icon]
                  return (
                    <div
                      key={lvl.grades}
                      className="rounded-xl bg-[#fef6e4]/75 border border-[#f5dfa9]/80 px-3.5 py-3 flex items-center gap-2.5 hover:bg-[#fff9eb] transition-colors"
                    >
                      <span className="w-8 h-8 rounded-lg bg-white text-[#d9971f] flex items-center justify-center shrink-0 shadow-2xs">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="leading-tight min-w-0">
                        <div className="text-xs font-bold text-[#0c234b]">
                          {lvl.grades}
                        </div>
                        <div className="text-[11px] font-medium text-[#52688d]">
                          ({lvl.label})
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Row 2: Streams Offered + Key Departments */}
        <div
          id="streams"
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start"
        >
          {/* Left: Senior Secondary Streams */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <h2 className="font-serif text-2xl font-bold text-[#0c234b]">
              Streams Offered (Senior Secondary)
            </h2>
            <p className="mt-1.5 text-xs sm:text-[13px] text-[#455b80] leading-relaxed">
              In Classes XI–XII, students choose from three structured streams
              aligned with their strengths and career aspirations.
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3.5">
              {SENIOR_STREAMS.map((stream) => {
                const Icon = STREAM_ICONS[stream.icon]
                return (
                  <div
                    key={stream.name}
                    className="portal-glass-card rounded-2xl p-4 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="w-9 h-9 rounded-xl bg-[#fff7e2] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                          <Icon className="w-4.5 h-4.5" />
                        </span>
                        <h3 className="font-serif text-base font-bold text-[#0c234b]">
                          {stream.name}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-[12px] leading-relaxed text-[#384d70]">
                        {stream.subjects}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>

          {/* Right: Key Departments / Subject Areas */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <h2 className="font-serif text-2xl font-bold text-[#0c234b]">
              Key Departments / Subject Areas
            </h2>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {DEPARTMENT_AREAS.map((dept) => {
                const Icon = DEPT_ICONS[dept.icon]
                return (
                  <div
                    key={dept.name}
                    className="portal-glass-card rounded-2xl px-3 py-4 text-center flex flex-col items-center justify-center group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#fff7e2] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5 stroke-[1.75]" />
                    </span>
                    <div className="mt-2.5 text-[12.5px] font-bold text-[#0c234b] leading-snug">
                      {dept.name}
                    </div>
                    {dept.sub && (
                      <div className="text-[11px] font-medium text-[#52688d]">
                        {dept.sub}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>

        {/* Row 3: Methodology + Examination + Achievements */}
        <div
          id="methodology"
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch"
        >
          {/* Teaching Methodology */}
          <Reveal delay={0.05}>
            <div className="h-full portal-glass-card rounded-2xl p-6 group">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#fff7e2] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                  <Presentation className="w-5 h-5" />
                </span>
                <h2 className="font-serif text-xl font-bold text-[#0c234b] leading-snug">
                  Teaching Methodology / Learning Approach
                </h2>
              </div>
              <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#384d70]">
                A blend of interactive teaching, experiential learning, project
                work and real-life application, encouraging inquiry,
                collaboration and independent thinking.
              </p>
            </div>
          </Reveal>

          {/* Examination and Assessment */}
          <Reveal delay={0.1}>
            <div className="h-full portal-glass-card rounded-2xl p-6 group">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#fff7e2] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                  <ClipboardCheck className="w-5 h-5" />
                </span>
                <h2 className="font-serif text-xl font-bold text-[#0c234b] leading-snug">
                  Examination and Assessment
                </h2>
              </div>
              <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#384d70]">
                A fair, transparent and comprehensive assessment system with
                periodic tests, term examinations, practicals and internal
                assessments to monitor progress continuously.
              </p>
            </div>
          </Reveal>

          {/* Academic Achievements */}
          <Reveal delay={0.15}>
            <div className="h-full portal-glass-card rounded-2xl p-6 flex flex-col justify-between group">
              <div>
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#fff7e2] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                    <Trophy className="w-5 h-5" />
                  </span>
                  <h2 className="font-serif text-xl font-bold text-[#0c234b] leading-snug">
                    Academic Achievements
                  </h2>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#384d70]">
                  Consistently strong CBSE examination results with students
                  securing subject distinctions across all streams.
                </p>
              </div>

              <div className="mt-4 pt-3.5 border-t border-[#0c234b]/10 grid grid-cols-2 gap-3 text-center">
                {BOARD_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-white/60 border border-white px-2.5 py-2.5"
                  >
                    <div className="font-serif text-xl sm:text-2xl font-bold text-[#0c234b] tabular-nums">
                      {item.score}
                    </div>
                    <div className="text-[11px] font-medium text-[#50668b]">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Row 4: Academic Calendar / Important Academic Milestones */}
        <Reveal id="milestones" delay={0.08}>
          <div className="portal-glass-card rounded-2xl p-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-3 flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-[#fff7e2] border border-[#f5dfa9] text-[#d9971f] flex items-center justify-center shrink-0">
                  <CalendarDays className="w-5 h-5" />
                </span>
                <h2 className="font-serif text-xl font-bold text-[#0c234b] leading-snug">
                  Academic Calendar &amp; Milestones
                </h2>
              </div>

              <div className="lg:col-span-9">
                {/* Gold Timeline Track (Desktop) */}
                <div className="hidden md:grid grid-cols-4 items-center mb-3 relative px-10">
                  <div className="absolute left-16 right-16 top-1/2 -translate-y-1/2 h-[2px] bg-[#f2c253]/70" />
                  {ACADEMIC_MILESTONES.map((m) => (
                    <div key={m.title} className="flex justify-center relative z-10">
                      <span className="w-3 h-3 rounded-full bg-[#f2c253] ring-4 ring-white/80 shadow-xs" />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
                  {ACADEMIC_MILESTONES.map((m) => {
                    const Icon = MILESTONE_ICONS[m.icon]
                    return (
                      <div
                        key={m.title}
                        className="rounded-xl bg-white/55 border border-white/85 px-3.5 py-3 flex items-center gap-3 hover:bg-white/85 transition-colors"
                      >
                        <span className="w-9 h-9 rounded-lg bg-[#fff7e2] text-[#d9971f] flex items-center justify-center shrink-0">
                          <Icon className="w-4.5 h-4.5" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#0c234b] leading-snug">
                            {m.title}
                          </div>
                          <div className="text-[11.5px] font-medium text-[#52688d]">
                            {m.period}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom Navy Admissions CTA Strip */}
        <Reveal delay={0.08}>
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#091c3d] via-[#113168] to-[#0a2147] text-white p-6 sm:p-8 shadow-[0_18px_42px_rgba(12,35,75,0.2)]">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex items-start sm:items-center gap-4">
                <span className="w-12 h-12 rounded-2xl bg-white/10 text-[#f2c253] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </span>
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold">
                    Admissions Open for Classes VI – XII
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-200/90">
                    Give your child the advantage of a strong academic
                    foundation and holistic growth at Mary Jesus Senior
                    Secondary School.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleDownloadCurriculum}
                  className="shimmer-sweep inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#f8d36b] to-[#dfa12c] text-[#0c234b] font-bold text-xs sm:text-sm shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  {syllabusDownloaded ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Downloaded Details</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Download Curriculum Details</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onOpenAdmissions}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/30 bg-white/10 text-white font-semibold text-xs sm:text-sm hover:bg-white/20 transition-all cursor-pointer group"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
