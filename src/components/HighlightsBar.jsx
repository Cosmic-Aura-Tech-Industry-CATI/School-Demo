import { motion } from 'framer-motion'
import {
  GraduationCap,
  Users,
  BookOpen,
  Sprout,
  Trophy,
} from 'lucide-react'
import { FEATURE_PILLARS } from '../data/schoolData'

const ICON_MAP = {
  GraduationCap,
  Users,
  BookOpen,
  Sprout,
  Trophy,
}

export function HighlightsBar({ ready = true }) {
  return (
    <section
      id="highlights"
      className="relative z-30 -mt-8 sm:-mt-12 px-4 sm:px-6 lg:px-8"
      aria-label="Core School Pillars"
    >
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
        transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto bg-white/80 backdrop-blur-lg md:backdrop-blur-xl rounded-2xl shadow-[0_14px_40px_rgba(12,35,75,0.12)] border border-white/90 px-3.5 py-3.5 sm:px-6 sm:py-4"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-1 lg:gap-0 lg:divide-x lg:divide-[#0c234b]/10">
          {FEATURE_PILLARS.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.icon]
            const words = pillar.label.split(' ')
            const line1 = words[0]
            const line2 = words.slice(1).join(' ')

            return (
              <motion.a
                key={pillar.id}
                href="#essentials"
                initial={{ opacity: 0, y: 12 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ delay: 0.2 + idx * 0.06, duration: 0.45 }}
                className="group flex items-center justify-center gap-3 px-3 py-2.5 rounded-xl lg:rounded-none hover:bg-white/60 lg:hover:bg-transparent transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0c234b]/[0.06] text-[#173a73] group-hover:bg-[#0c234b] group-hover:text-[#f2c253] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <Icon className="w-5 h-5 stroke-[1.75]" />
                </span>
                <div className="leading-tight text-left">
                  <div className="text-[13px] font-semibold text-[#13294e] group-hover:text-[#0c234b]">
                    {line1}
                  </div>
                  <div className="text-[12.5px] font-medium text-[#3b527a]">
                    {line2}
                  </div>
                </div>
              </motion.a>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
