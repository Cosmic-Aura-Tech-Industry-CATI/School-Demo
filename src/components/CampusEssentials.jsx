import { useEffect, useRef, useState } from 'react'
import { useInView, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, BookOpenCheck } from 'lucide-react'
import { ESSENTIAL_STATS, ACADEMIC_STREAMS } from '../data/schoolData'
import { Reveal } from './Reveal'

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 'some' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1100
    const start = performance.now()
    let raf

    const step = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(eased * value))
      if (t < 1) raf = requestAnimationFrame(step)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export function CampusEssentials({ onOpenAdmissions }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const glowY = useTransform(scrollYProgress, [0, 1], [-40, 50])

  return (
    <section
      ref={sectionRef}
      id="essentials"
      className="relative bg-gradient-to-b from-[#0c234b] via-[#0f2b5c] to-[#12336d] text-white py-14 sm:py-18 overflow-hidden"
    >
      {/* Subtle scroll-parallax golden aura */}
      <motion.div
        style={{ y: glowY }}
        className="absolute -right-24 top-8 w-80 h-80 rounded-full bg-[#f2c253]/12 blur-[110px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Essential Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-12 border-b border-white/15">
          {ESSENTIAL_STATS.map((stat, idx) => (
            <Reveal
              key={stat.label}
              delay={idx * 0.07}
              y={18}
              className="rounded-2xl bg-white/[0.06] backdrop-blur-sm border border-white/10 px-4 py-5 text-center hover:bg-white/[0.1] transition-colors"
            >
              <div className="font-serif text-3xl sm:text-4xl font-bold text-[#f2c253]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-slate-200/90">
                {stat.label}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Streamlined Academic Wings */}
        <div className="pt-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.24em] text-[#f2c253] font-semibold">
                <BookOpenCheck className="w-4 h-4" />
                Academic Wings
              </span>
              <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-white">
                Education Tailored for Every Stage
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenAdmissions}
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#f2c253] text-white hover:text-[#0c234b] border border-white/25 hover:border-[#f2c253] text-xs sm:text-sm font-semibold transition-all cursor-pointer group"
            >
              <span>Admission Enquiry</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {ACADEMIC_STREAMS.map((stream, idx) => (
              <Reveal key={stream.title} delay={idx * 0.09} y={24}>
                <div className="h-full rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 p-6 hover:bg-white/[0.11] hover:border-[#f2c253]/50 transition-all duration-300">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#0c234b] bg-[#f2c253] px-3 py-1 rounded-full">
                    {stream.grades}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-bold text-white">
                    {stream.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200/85">
                    {stream.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
