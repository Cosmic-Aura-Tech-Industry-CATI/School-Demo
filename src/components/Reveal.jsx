import { motion } from 'framer-motion'

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 20,
  scale = 0.985,
  duration = 0.55,
  ...rest
}) {
  return (
    <motion.div
      {...rest}
      initial={{ opacity: 0, y: Math.min(y, 18), scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration,
        delay: Math.min(delay, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
