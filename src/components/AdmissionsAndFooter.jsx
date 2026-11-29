import {
  MapPin,
  Phone,
  Mail,
  Clock,
  GraduationCap,
  ArrowRight,
  RotateCcw,
} from 'lucide-react'
import { SchoolCrest } from './SchoolCrest'
import { Reveal } from './Reveal'

export function AdmissionsAndFooter({
  onOpenAdmissions,
  onOpenPortal,
  onReplayLoader,
  showCta = true,
  onNavigate,
}) {
  return (
    <>
      {showCta && (
        /* Concise Admissions CTA */
        <section
          id="admissions"
          className="relative py-8 sm:py-12 px-4 sm:px-6 lg:px-8 z-10"
        >
          <Reveal className="max-w-7xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#091c3d] via-[#102d60] to-[#173f82] text-white p-7 sm:p-11 shadow-[0_20px_50px_rgba(12,35,75,0.2)]">
              <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(circle_at_center,rgba(242,194,83,0.18),transparent_70%)] pointer-events-none" />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#f2c253]">
                    <GraduationCap className="w-4 h-4" />
                    Admissions Session 2025–26
                  </span>
                  <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold">
                    Begin Your Child&apos;s Journey at Mary Jesus
                  </h2>
                  <p className="mt-2 text-sm text-slate-200/90">
                    Submit an online admission enquiry for Nursery through Class
                    XI or schedule a guided campus visit.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={onOpenAdmissions}
                    className="shimmer-sweep inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-[#f8d36b] to-[#dfa12c] text-[#0c234b] font-bold text-sm shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <span>Apply Online</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate?.('contact', '#contact-us')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/30 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-all cursor-pointer"
                  >
                    Campus Office
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Essential School Footer */}
      <footer
        id="contact"
        className="relative z-10 bg-[#081936] text-slate-300 pt-12 pb-7 border-t border-[#f2c253]/25"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <SchoolCrest className="w-12 h-12" light />
                <div>
                  <div className="font-crest text-lg font-bold text-white tracking-wide">
                    MARY JESUS
                  </div>
                  <div className="text-[10px] font-semibold tracking-[0.2em] text-[#f2c253] uppercase">
                    Senior Secondary School
                  </div>
                </div>
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-300/85 max-w-sm">
                Nurturing Knowledge · Building Character · Inspiring Excellence.
              </p>
              <button
                type="button"
                onClick={onReplayLoader}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#f9d877] hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Intro Animation</span>
              </button>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-serif text-base font-bold text-white mb-3.5">
                Quick Access
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate?.('site', '#home')}
                    className="hover:text-[#f2c253] transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate?.('about', '#about-us')}
                    className="hover:text-[#f2c253] transition-colors cursor-pointer"
                  >
                    About Our School
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate?.('academics', '#academics')}
                    className="hover:text-[#f2c253] transition-colors cursor-pointer"
                  >
                    Academics
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPortal('student')}
                    className="hover:text-[#f2c253] transition-colors cursor-pointer"
                  >
                    Student Login
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPortal('employee')}
                    className="hover:text-[#f2c253] transition-colors cursor-pointer"
                  >
                    Employee Portal
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h3 className="font-serif text-base font-bold text-white mb-3.5">
                Campus Contact
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#f2c253] shrink-0 mt-1" />
                  <span>
                    Civil Lines, Prayagraj – 211001, Uttar Pradesh
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#f2c253] shrink-0" />
                  <span>+91 532 240 4820</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#f2c253] shrink-0" />
                  <span className="break-all sm:break-normal">admissions@maryjesusschool.edu.in</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#f2c253] shrink-0" />
                  <span>Mon – Fri: 9:00 AM – 4:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} Mary Jesus Senior Secondary School.
              All rights reserved.
            </p>
            <p className="text-slate-400/90">
              Knowledge · Character · Excellence
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
