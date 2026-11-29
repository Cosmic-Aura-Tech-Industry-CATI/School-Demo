import { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  User,
  MessageSquare,
  PenLine,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'
import { Reveal } from './Reveal'
import { Breadcrumb } from './Breadcrumb'

const HERO_MOTES = [
  { left: '16%', top: '26%', size: 5, delay: 0 },
  { left: '34%', top: '18%', size: 4, delay: 1.0 },
  { left: '24%', top: '66%', size: 4, delay: 1.8 },
]

const CONTACT_ITEMS = [
  {
    label: 'Address',
    value:
      'Mary Jesus Senior Secondary School, Civil Lines, Prayagraj – 211001, Uttar Pradesh',
    icon: MapPin,
  },
  {
    label: 'Phone',
    value: '+91 532 240 4820',
    icon: Phone,
  },
  {
    label: 'Email',
    value: 'admissions@maryjesusschool.edu.in',
    icon: Mail,
  },
  {
    label: 'Office Hours',
    value: 'Mon – Fri : 9:00 AM – 4:00 PM',
    icon: Clock,
  },
]

export function ContactPage({ onGoHome, currentPage = 'Contact' }) {
  const heroRef = useRef(null)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    queryType: '',
    message: '',
  })
  const [sent, setSent] = useState(false)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bannerY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  const handleReset = () => {
    setFormState({
      name: '',
      email: '',
      phone: '',
      queryType: '',
      message: '',
    })
    setSent(false)
  }

  return (
    <div id="contact-page" className="relative">
      {/* Contact Hero Banner */}
      <section
        ref={heroRef}
        className="relative min-h-[265px] sm:min-h-[300px] lg:min-h-[330px] pt-10 pb-16 sm:pt-12 sm:pb-20 flex items-center overflow-hidden bg-[#0a2147]"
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

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(102deg, rgba(7, 25, 58, 0.94) 0%, rgba(12, 37, 84, 0.86) 40%, rgba(16, 48, 102, 0.42) 66%, rgba(8, 25, 58, 0.14) 100%)',
          }}
        />

        {/* Subtle Light Sweep */}
        <svg
          viewBox="0 0 1440 340"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none hidden md:block"
        >
          <path
            d="M0,0 L650,0 C515,115 505,235 610,340 L0,340 Z"
            fill="rgba(10, 32, 74, 0.34)"
          />
          <line
            x1="450"
            y1="0"
            x2="670"
            y2="320"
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
                Get In Touch
              </p>
              <span className="h-[1.5px] w-8 bg-[#f2c253]/85" />
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">
              Contact Us
            </h1>
            <p className="mt-2 text-sm sm:text-[15.5px] text-slate-200/90 font-medium">
              We&apos;re here to help. Reach out to us for any queries or
              information.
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

      {/* Main Contact Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Column: Contact Info + Find Us on Map */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <Reveal delay={0.04} className="flex-1">
              <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-3 pb-3.5 border-b border-[#0c234b]/10">
                  <span className="w-9 h-9 rounded-xl bg-[#fff7e2] border border-[#f5dfa9] text-[#d9971f] flex items-center justify-center shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </span>
                  <h2 className="font-serif text-xl sm:text-[22px] font-bold text-[#0c234b]">
                    Contact Information
                  </h2>
                </div>

                <div className="mt-4 space-y-4">
                  {CONTACT_ITEMS.map((item) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={item.label}
                        className="flex items-start gap-3.5 group"
                      >
                        <span className="w-10 h-10 rounded-xl bg-[#e9f1fc] border border-white text-[#143772] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors duration-300">
                          <Icon className="w-4.5 h-4.5 stroke-[1.8]" />
                        </span>
                        <div className="min-w-0 leading-snug">
                          <div className="text-xs font-bold text-[#0c234b]">
                            {item.label}
                          </div>
                          <div className="mt-0.5 text-[13px] font-medium text-[#384d70] break-words">
                            {item.value}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </Reveal>

            {/* Find Us on Map Card */}
            <Reveal delay={0.1}>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Civil+Lines+Prayagraj+Uttar+Pradesh+211001"
                target="_blank"
                rel="noopener noreferrer"
                className="portal-glass-card rounded-2xl p-3 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  {/* Clean Styled Campus Vector Map Preview */}
                  <div className="w-32 sm:w-36 h-18 rounded-xl overflow-hidden bg-[#eaf1fb] border border-white shrink-0 relative flex items-center justify-center">
                    <svg
                      viewBox="0 0 160 80"
                      className="w-full h-full opacity-80"
                      fill="none"
                    >
                      <rect width="160" height="80" fill="#eef4fc" />
                      <path
                        d="M0 24 L160 44 M0 58 L160 32 M38 0 L52 80 M108 0 L94 80"
                        stroke="#ffffff"
                        strokeWidth="6"
                      />
                      <path
                        d="M12 10 L148 70"
                        stroke="#dce7f7"
                        strokeWidth="3"
                      />
                    </svg>
                    <span className="absolute w-8 h-8 rounded-full bg-[#0c234b] text-[#f2c253] shadow-md flex items-center justify-center group-hover:scale-110 transition-transform">
                      <MapPin className="w-4 h-4 fill-[#f2c253]/20" />
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="font-serif text-[15.5px] font-bold text-[#0c234b]">
                      Find Us on Map
                    </div>
                    <p className="text-xs text-[#4b6186] mt-0.5">
                      Get directions to our campus.
                    </p>
                  </div>
                </div>

                <span className="w-9 h-9 rounded-xl bg-[#e9f1fc] border border-white text-[#143772] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] flex items-center justify-center shrink-0 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </span>
              </a>
            </Reveal>
          </div>

          {/* Right Column: Send us a Message Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="h-full portal-glass-card rounded-2xl p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 pb-3.5 border-b border-[#0c234b]/10">
                  <span className="w-9 h-9 rounded-xl bg-[#fff7e2] border border-[#f5dfa9] text-[#d9971f] flex items-center justify-center shrink-0">
                    <Mail className="w-4.5 h-4.5" />
                  </span>
                  <h2 className="font-serif text-xl sm:text-[22px] font-bold text-[#0c234b]">
                    Send us a Message
                  </h2>
                </div>

                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-14 text-center max-w-md mx-auto"
                  >
                    <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-bold text-[#0c234b]">
                      Message Sent Successfully
                    </h3>
                    <p className="mt-2 text-sm text-[#384d70]">
                      Thank you, {formState.name || 'Friend'}. Our school office
                      will respond within one working day.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 px-6 py-2.5 rounded-full bg-[#0c234b] text-white text-xs font-semibold hover:bg-[#143773] transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="relative">
                        <User className="w-4 h-4 text-[#4a628a] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                          placeholder="Your Name"
                          aria-label="Your Name"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/70 border border-white/90 text-sm text-[#0c234b] placeholder:text-[#5c7296] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0c234b]/20 transition-all"
                        />
                      </div>

                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#4a628a] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                          placeholder="Your Email"
                          aria-label="Your Email"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/70 border border-white/90 text-sm text-[#0c234b] placeholder:text-[#5c7296] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0c234b]/20 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#4a628a] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="tel"
                          required
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({ ...formState, phone: e.target.value })
                          }
                          placeholder="Your Phone"
                          aria-label="Your Phone"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/70 border border-white/90 text-sm text-[#0c234b] placeholder:text-[#5c7296] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0c234b]/20 transition-all"
                        />
                      </div>

                      <div className="relative">
                        <MessageSquare className="w-4 h-4 text-[#4a628a] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          required
                          value={formState.queryType}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              queryType: e.target.value,
                            })
                          }
                          aria-label="Query Type"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/70 border border-white/90 text-sm text-[#0c234b] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0c234b]/20 transition-all"
                        >
                          <option value="">Query Type</option>
                          <option value="admissions">Admissions Enquiry</option>
                          <option value="academics">
                            Academics &amp; Curriculum
                          </option>
                          <option value="portal">
                            Student / Employee Portal Support
                          </option>
                          <option value="transport">
                            Transport &amp; Facilities
                          </option>
                          <option value="general">General Information</option>
                        </select>
                      </div>
                    </div>

                    <div className="relative">
                      <PenLine className="w-4 h-4 text-[#4a628a] absolute left-3.5 top-3.5 pointer-events-none" />
                      <textarea
                        rows={5}
                        required
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            message: e.target.value,
                          })
                        }
                        placeholder="Your Message"
                        aria-label="Your Message"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/70 border border-white/90 text-sm text-[#0c234b] placeholder:text-[#5c7296] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0c234b]/20 transition-all resize-none"
                      />
                    </div>

                    <div className="pt-1">
                      <button
                        type="submit"
                        className="shimmer-sweep inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#0c234b] hover:bg-[#143773] text-white font-bold text-sm shadow-[0_10px_24px_rgba(12,35,75,0.22)] hover:-translate-y-0.5 transition-all cursor-pointer group"
                      >
                        <span>Send Message</span>
                        <ArrowRight className="w-4 h-4 text-[#f2c253] transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Sweeping Navy + Gold Wave Bottom */}
      <svg
        viewBox="0 0 1440 75"
        preserveAspectRatio="none"
        className="w-full h-12 sm:h-16 -mb-1 pointer-events-none relative z-10"
      >
        <path
          d="M0,75 L0,44 Q360,72 820,40 T1440,22 L1440,75 Z"
          fill="#0c234b"
        />
        <path
          d="M0,40 Q360,70 820,36 T1440,16"
          fill="none"
          stroke="#f2c253"
          strokeWidth="3.2"
        />
      </svg>
    </div>
  )
}
