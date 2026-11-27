import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  Home,
  ChevronRight,
  Users,
  GraduationCap,
  FileText,
  FileCheck2,
  Award,
  UserSquare2,
  CreditCard,
  MapPin,
  CalendarDays,
  ArrowRight,
  Download,
  CheckCircle2,
  Phone,
  Mail,
  Clock,
} from 'lucide-react'
import { Reveal } from './Reveal'
import { SchoolCrest } from './SchoolCrest'
import {
  ELIGIBILITY_GROUPS,
  REQUIRED_DOCUMENTS,
  IMPORTANT_DATES,
  ADMISSIONS_CONTACT,
} from '../data/admissionsData'

const DOC_ICONS = {
  Award,
  FileText,
  FileCheck2,
  UserSquare2,
  IdCard: CreditCard,
  MapPin,
}

export function AdmissionsPage({ onGoHome, onOpenAdmissions }) {
  const heroRef = useRef(null)
  const [downloaded, setDownloaded] = useState(false)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bannerY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  const handleDownloadProspectus = () => {
    const content = [
      'MARY JESUS SENIOR SECONDARY SCHOOL',
      'Admissions Prospectus Summary | Academic Session 2025-26',
      '',
      'Eligibility:',
      '- Classes VI - VIII: Age-appropriate admission (typically 11-14 years).',
      '- Classes IX - X: Successful completion of Class VIII.',
      '- Classes XI - XII: Class X results (Science, Commerce, Humanities).',
      '',
      'Important Dates:',
      '- Registration Opens: 24 January 2025',
      '- Entrance / Interaction: 15 - 22 February 2025',
      '- Merit / Confirmation: 28 February 2025',
      '- Session Begins: 01 April 2025',
      '',
      `Admissions Office: ${ADMISSIONS_CONTACT.phone} | ${ADMISSIONS_CONTACT.email}`,
    ].join('\n')

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'Mary-Jesus-School-Prospectus-2025-26.txt'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 3000)
  }

  return (
    <div className="relative">
      {/* Admissions Hero Banner */}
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
              Admissions
            </h1>
            <p className="mt-2.5 text-sm sm:text-[15px] text-slate-200/90 leading-relaxed max-w-md">
              Admissions are open for the Academic Session 2025–26 at Mary
              Jesus Senior Secondary School.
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
              <span className="text-[#f9d877]">Admissions</span>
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-10 sm:space-y-12 relative z-10">
        {/* Row 1: Admissions Overview + Classes / Eligibility */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left: Admissions Overview */}
          <Reveal delay={0.04} className="lg:col-span-6">
            <div className="relative h-full portal-glass-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-center sm:items-stretch overflow-hidden group">
              <div className="pointer-events-none absolute right-3 bottom-2 opacity-[0.06]">
                <SchoolCrest className="w-24 h-24 grayscale" />
              </div>

              <div className="w-full sm:w-[44%] shrink-0 rounded-xl overflow-hidden shadow-md border border-white h-52 sm:h-auto">
                <img
                  src="/images/about-statue.jpg"
                  alt="Mary Jesus Sanctuary Courtyard"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col justify-center py-1 relative z-10">
                <h2 className="font-serif text-2xl sm:text-[26px] font-bold text-[#0c234b] leading-snug">
                  Admissions Overview
                </h2>
                <p className="mt-3 text-[13.5px] sm:text-sm leading-relaxed text-[#384d70]">
                  Admissions are open for Classes VI – XII for the Academic
                  Session 2025–26. We provide a nurturing and future-ready
                  learning environment focused on academic excellence, strong
                  values, and the holistic growth of every student.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Classes / Eligibility */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between group">
              <div className="flex items-center gap-3 pb-3.5 border-b border-[#0c234b]/10">
                <span className="w-9 h-9 rounded-xl bg-[#fff7e2] border border-[#f5dfa9] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                  <Users className="w-4.5 h-4.5" />
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#0c234b]">
                  Classes / Eligibility
                </h2>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5 flex-1">
                {ELIGIBILITY_GROUPS.map((item) => (
                  <div
                    key={item.classes}
                    className="rounded-xl bg-white/55 border border-white/85 p-3.5 flex flex-col hover:bg-white/85 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-[#fff7e2] text-[#d9971f] flex items-center justify-center shrink-0">
                        <GraduationCap className="w-4 h-4" />
                      </span>
                      <h3 className="font-serif text-sm font-bold text-[#0c234b]">
                        {item.classes}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-[12px] leading-relaxed text-[#384d70]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Row 2: Required Documents + Important Dates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left: Required Documents */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6 group">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#0c234b]/10">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#fff7e2] border border-[#f5dfa9] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                    <FileText className="w-4.5 h-4.5" />
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#0c234b]">
                    Required Documents
                  </h2>
                </div>
                <p className="text-[11.5px] font-medium text-[#4a628a]">
                  Please keep these ready at admission time.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {REQUIRED_DOCUMENTS.map((doc) => {
                  const Icon = DOC_ICONS[doc.icon]
                  return (
                    <div
                      key={doc.title}
                      className="rounded-xl bg-white/55 border border-white/85 px-3.5 py-3 flex items-center gap-3 hover:bg-white/85 transition-colors group/doc"
                    >
                      <span className="w-9 h-9 rounded-lg bg-[#fff7e2] text-[#d9971f] group-hover/doc:bg-[#0c234b] group-hover/doc:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-4.5 h-4.5" />
                      </span>
                      <div className="min-w-0 leading-snug">
                        <div className="text-[13px] font-bold text-[#0c234b]">
                          {doc.title}
                        </div>
                        <div className="text-[11.5px] font-medium text-[#52688d]">
                          {doc.note}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>

          {/* Right: Important Dates */}
          <Reveal delay={0.14} className="lg:col-span-6">
            <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6 group">
              <div className="flex items-center gap-3 pb-3.5 border-b border-[#0c234b]/10">
                <span className="w-9 h-9 rounded-xl bg-[#fff7e2] border border-[#f5dfa9] text-[#d9971f] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                  <CalendarDays className="w-4.5 h-4.5" />
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#0c234b]">
                  Important Dates
                </h2>
              </div>

              <div className="mt-4 space-y-2.5">
                {IMPORTANT_DATES.map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl overflow-hidden border border-white/85 bg-white/55 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-white/85 transition-colors"
                  >
                    <div className="px-3.5 py-3 flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-[#fff7e2] text-[#d9971f] flex items-center justify-center shrink-0">
                        <CalendarDays className="w-4 h-4" />
                      </span>
                      <span className="text-[13.5px] font-bold text-[#0c234b]">
                        {row.label}
                      </span>
                    </div>
                    <div className="sm:w-[46%] px-3.5 py-2.5 sm:py-3 bg-[#fef6e4]/70 border-t sm:border-t-0 sm:border-l border-[#f5dfa9]/60 text-[13px] font-bold text-[#0c234b]">
                      {row.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Navy Start Your Admission Journey Strip */}
        <Reveal delay={0.08}>
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#091c3d] via-[#113168] to-[#0a2147] text-white p-6 sm:p-8 shadow-[0_18px_42px_rgba(12,35,75,0.2)]">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Headline */}
              <div className="lg:col-span-5 flex items-start sm:items-center gap-4">
                <span className="w-12 h-12 rounded-2xl bg-white/10 text-[#f2c253] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </span>
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold">
                    Start Your Admission Journey
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-200/90">
                    Apply now for Classes VI – XII for the Academic Session
                    2025–26.
                  </p>
                </div>
              </div>

              {/* Center Actions */}
              <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-center">
                <button
                  type="button"
                  onClick={onOpenAdmissions}
                  className="shimmer-sweep inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#f8d36b] to-[#dfa12c] text-[#0c234b] font-bold text-xs sm:text-sm shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={handleDownloadProspectus}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/30 bg-white/10 text-white font-semibold text-xs sm:text-sm hover:bg-white/20 transition-all cursor-pointer"
                >
                  {downloaded ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#f2c253]" />
                      <span>Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Download Prospectus</span>
                    </>
                  )}
                </button>
              </div>

              {/* Right Admissions Contact */}
              <div className="lg:col-span-3 lg:border-l lg:border-white/15 lg:pl-5 space-y-1.5 text-xs text-slate-200">
                <div className="font-serif text-sm font-bold text-white mb-2">
                  Admissions Contact
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#f2c253] shrink-0" />
                  <span>{ADMISSIONS_CONTACT.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#f2c253] shrink-0" />
                  <span className="truncate">{ADMISSIONS_CONTACT.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#f2c253] shrink-0" />
                  <span>{ADMISSIONS_CONTACT.hours}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
