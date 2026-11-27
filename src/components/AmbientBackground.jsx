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
        className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#c9ddf9]/45 blur-[110px] animate-ambient-slow"
      />

      {/* Soft warm gold glow mid-right */}
      <motion.div
        style={{ y: goldOrbY }}
        className="absolute top-[38%] -right-28 w-[420px] h-[420px] rounded-full bg-[#f4cc6c]/20 blur-[120px] animate-ambient-reverse"
      />

      {/* Deep slate-blue ambient halo lower-left */}
      <motion.div
        style={{ y: midOrbY }}
        className="absolute bottom-[10%] -left-20 w-[480px] h-[480px] rounded-full bg-[#b9d0f2]/35 blur-[120px] animate-ambient-slow"
      />
    </div>
  )
}
