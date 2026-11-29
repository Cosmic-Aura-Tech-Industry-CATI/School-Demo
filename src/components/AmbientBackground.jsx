import { motion, useScroll, useTransform } from 'framer-motion'

export function AmbientBackground() {
  const { scrollYProgress } = useScroll()
  const topOrbY = useTransform(scrollYProgress, [0, 1], [0, -130])
  const midOrbY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const goldOrbY = useTransform(scrollYProgress, [0, 1], [40, -110])

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Faint micro-dot atmospheric canvas */}
      <div className="absolute inset-0 bg-subtle-grid opacity-55" />

      {/* Soft sky-blue floating aura top-left */}
      <motion.div
        style={{ y: topOrbY }}
        className="transform-gpu absolute -top-20 -left-20 w-56 h-56 sm:w-[440px] sm:h-[440px] rounded-full bg-[#c9ddf9]/45 blur-[48px] md:blur-[95px] animate-ambient-slow"
      />

      {/* Soft warm gold glow mid-right */}
      <motion.div
        style={{ y: goldOrbY }}
        className="transform-gpu absolute top-[38%] -right-24 w-56 h-56 sm:w-[400px] sm:h-[400px] rounded-full bg-[#f4cc6c]/20 blur-[50px] md:blur-[100px] animate-ambient-reverse"
      />

      {/* Deep slate-blue ambient halo lower-left */}
      <motion.div
        style={{ y: midOrbY }}
        className="transform-gpu absolute bottom-[10%] -left-16 w-60 h-60 sm:w-[460px] sm:h-[460px] rounded-full bg-[#b9d0f2]/35 blur-[50px] md:blur-[100px] animate-ambient-slow"
      />
    </div>
  )
}
