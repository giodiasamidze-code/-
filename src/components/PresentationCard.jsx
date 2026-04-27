import { motion, useReducedMotion } from 'framer-motion'

const cardMotion = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
}

export function PresentationCard({ children, className = '' }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      {...cardMotion}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -6,
              transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
            }
      }
      className={`card-ornament group/card relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-6 shadow-2xl shadow-black/40 backdrop-blur-md transition-[border-color,box-shadow] duration-300 hover:border-guria-mist/25 hover:shadow-[0_28px_60px_-16px_rgba(0,0,0,0.5)] sm:p-10 ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-guria-sunset/15 blur-3xl"
        aria-hidden
        animate={
          reduceMotion
            ? false
            : { opacity: [0.35, 0.55, 0.35], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-guria-sea/25 blur-3xl"
        aria-hidden
        animate={
          reduceMotion
            ? false
            : { opacity: [0.3, 0.5, 0.3], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
        aria-hidden
      >
        <div className="absolute -left-1/4 top-0 h-full w-[42%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-white/14 to-transparent animate-card-shimmer" />
      </div>
      <div className="relative z-10">{children}</div>
    </motion.article>
  )
}

export function SectionHeading({ icon, title }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className="mb-8 flex flex-wrap items-center gap-3"
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.span
        className="flex h-12 w-12 cursor-default items-center justify-center rounded-2xl bg-gradient-to-br from-guria-meadow/40 to-guria-sea/50 text-xl shadow-inner shadow-black/20 ring-1 ring-white/10"
        aria-hidden
        whileHover={
          reduceMotion
            ? { boxShadow: '0 0 20px rgba(244, 162, 97, 0.2)' }
            : {
                scale: 1.12,
                rotate: [0, -6, 6, 0],
                boxShadow: '0 0 24px rgba(244, 162, 97, 0.25)',
              }
        }
        transition={{ type: 'spring', stiffness: 400, damping: 14 }}
      >
        {icon}
      </motion.span>
      <motion.h2
        className="font-serif text-2xl font-bold text-guria-cream sm:text-3xl md:text-4xl"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.06, duration: 0.5 }}
      >
        {title}
      </motion.h2>
    </motion.div>
  )
}
