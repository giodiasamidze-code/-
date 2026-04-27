import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { HERO_GREETING, IMAGES } from '../data/content'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.35])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06])

  function goDiscover() {
    document
      .getElementById('geography')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="hero"
      ref={ref}
      className="group/hero relative flex min-h-svh items-center justify-center overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <motion.div
          className="relative h-full w-full"
          style={{ scale: imgScale }}
        >
          <img
            src={IMAGES.hero}
            alt="გურიის მთები და ზღვისპირა ხედი — სტილიზებული ბუნებრივი პეიზაჟი"
            className="h-full w-full object-cover transition-[transform,filter] duration-[900ms] ease-out group-hover/hero:scale-[1.035] group-hover/hero:brightness-110 group-hover/hero:contrast-[1.03]"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-guria-night/55 via-guria-sea/25 to-guria-night/90 transition-opacity duration-500 group-hover/hero:via-guria-sea/35" />
      </motion.div>

      {/* Light fog / wave layers */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div className="animate-fog absolute -left-1/4 top-0 h-2/3 w-[150%] rounded-full bg-gradient-to-r from-transparent via-teal-200/25 to-transparent blur-3xl" />
        <div className="animate-fog-slow absolute bottom-0 left-0 h-1/2 w-[200%] bg-gradient-to-t from-cyan-100/15 via-transparent to-transparent blur-3xl" />
        <div
          className="animate-wave-bg absolute bottom-0 left-0 h-32 w-[200%] opacity-30 transition-opacity duration-500 group-hover/hero:opacity-[0.45]"
          style={{
            background:
              'repeating-linear-gradient(90deg, transparent 0 40px, rgba(255,255,255,0.06) 40px 80px)',
          }}
        />
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto max-w-4xl px-6 pb-24 pt-28 text-center md:pb-32 md:pt-36"
      >
        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{
            scale: 1.04,
            borderColor: 'rgba(148, 210, 189, 0.45)',
            boxShadow: '0 0 28px rgba(148, 210, 189, 0.15)',
          }}
          className="mb-4 inline-block cursor-default rounded-full border border-white/15 bg-black/25 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-guria-mist/90 backdrop-blur-md transition-colors sm:text-sm"
        >
          საქართველოს მხარე
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl font-semibold leading-snug text-guria-cream drop-shadow-lg sm:text-4xl md:text-5xl"
        >
          {HERO_GREETING}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            type="button"
            onClick={goDiscover}
            whileHover={{
              scale: 1.06,
              boxShadow: '0 12px 40px -6px rgba(231, 111, 81, 0.55)',
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            className="group/btn relative overflow-hidden rounded-full bg-gradient-to-r from-guria-sunset to-guria-citrus px-8 py-3.5 font-semibold text-guria-night shadow-lg shadow-orange-900/30 ring-2 ring-transparent transition-[ring-color] hover:ring-guria-cream/40"
          >
            <span className="relative z-10">გაიცანი გურია</span>
            <span
              className="absolute inset-0 -translate-x-full skew-x-[-14deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-500 ease-out group-hover/btn:translate-x-full"
              aria-hidden
            />
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 pointer-events-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <motion.div
          animate={reduceMotion ? false : { y: [0, 8, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { repeat: Infinity, duration: 2.4, ease: 'easeInOut' }
          }
        >
          <motion.button
            type="button"
            aria-label="გადაიფროლეთ გეოგრაფიის სექციაზე"
            onClick={goDiscover}
            whileHover={{ scale: 1.15, borderColor: 'rgba(255,255,255,0.55)' }}
            whileTap={{ scale: 0.92 }}
            className="flex h-10 w-6 cursor-pointer flex-col items-center rounded-full border-2 border-white/35 bg-transparent p-0 pt-2 transition-colors outline-none ring-offset-2 ring-offset-guria-night focus-visible:ring-2 focus-visible:ring-guria-mist/70"
          >
            <motion.div
              className="h-1.5 w-1 rounded-full bg-white/60"
              animate={
                reduceMotion
                  ? false
                  : { opacity: [0.4, 1, 0.4], y: [0, 6, 0] }
              }
              transition={
                reduceMotion
                  ? undefined
                  : { repeat: Infinity, duration: 1.8, ease: 'easeInOut' }
              }
            />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  )
}
