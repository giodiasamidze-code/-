import { motion } from 'framer-motion'
import { IMAGES, SECTION_AGRICULTURE } from '../data/content'
import { PresentationCard, SectionHeading } from './PresentationCard'

const icons = [
  { label: 'ჩაის პლანტაცია', emoji: '🍃', delay: 0 },
  { label: 'მანდარინი', emoji: '🍊', delay: 0.06 },
  { label: 'თხილი', emoji: '🌰', delay: 0.12 },
  { label: 'მზე და ნოტიო ჰავა', emoji: '☀️', delay: 0.18 },
]

const fadeLine = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-30px' },
}

export function SectionAgriculture() {
  return (
    <section
      id="agriculture"
      className="relative scroll-mt-24 border-t border-white/5 bg-gradient-to-b from-guria-night via-guria-forest/15 to-guria-night py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PresentationCard>
          <SectionHeading icon="🍊" title={SECTION_AGRICULTURE.title} />
          <div className="max-w-none">
            {SECTION_AGRICULTURE.body.split('\n').map((para, i) => (
              <motion.p
                key={i}
                {...fadeLine}
                transition={{
                  delay: i * 0.07,
                  duration: 0.48,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ x: 3 }}
                className="mb-4 text-base leading-relaxed text-guria-cream/88 transition-colors duration-300 hover:text-guria-cream sm:text-lg"
              >
                {para}
              </motion.p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-6">
            {icons.map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: item.delay,
                  type: 'spring',
                  stiffness: 260,
                  damping: 18,
                }}
                whileHover={{
                  y: -10,
                  rotate: [0, -5, 5, 0],
                  boxShadow: '0 16px 36px -8px rgba(244, 162, 97, 0.35)',
                  borderColor: 'rgba(233, 196, 106, 0.55)',
                }}
                whileTap={{ scale: 0.92 }}
                className="group/ico flex h-24 w-24 cursor-default flex-col items-center justify-center rounded-2xl border border-guria-sand/25 bg-gradient-to-br from-guria-sunset/20 to-guria-citrus/10 text-3xl shadow-lg shadow-black/30 transition-colors duration-300"
                title={item.label}
              >
                <span
                  aria-hidden
                  className="transition-transform duration-300 ease-out group-hover/ico:scale-125"
                >
                  {item.emoji}
                </span>
                <span className="mt-1 max-w-[5.5rem] text-center text-[10px] font-medium leading-tight text-guria-cream/75">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="group/pic overflow-hidden rounded-2xl border border-white/10 shadow-lg transition-[border-color,box-shadow] duration-300 hover:border-guria-meadow/35 hover:shadow-[0_20px_44px_-14px_rgba(0,0,0,0.5)]"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={IMAGES.tea}
                  alt="ჩაის პლანტაცია"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover/pic:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="bg-black/40 px-3 py-2 text-sm text-guria-cream/80 transition-colors duration-300 group-hover/pic:text-guria-cream">
                ჩაის პლანტაციები — სუბტროპიკული ბაღის სუნთქვა
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="group/pic overflow-hidden rounded-2xl border border-white/10 shadow-lg transition-[border-color,box-shadow] duration-300 hover:border-guria-citrus/40 hover:shadow-[0_20px_44px_-14px_rgba(0,0,0,0.5)]"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={IMAGES.citrus}
                  alt="ციტრუსები"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover/pic:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="bg-black/40 px-3 py-2 text-sm text-guria-cream/80 transition-colors duration-300 group-hover/pic:text-guria-cream">
                ციტრუსი — შემოდგომის ნარინჯისფერი ეზოები
              </p>
            </motion.div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, rotate: -0.5 }}
              className="group/small overflow-hidden rounded-xl border border-white/5 shadow-md transition-[border-color] duration-300 hover:border-guria-sand/30"
            >
              <img
                src={IMAGES.tea2}
                alt="ჩაის ფოთლები"
                className="h-40 w-full object-cover transition duration-700 ease-out group-hover/small:scale-110 sm:h-48"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              whileHover={{ scale: 1.03, rotate: 0.5 }}
              className="group/small overflow-hidden rounded-xl border border-white/5 shadow-md transition-[border-color] duration-300 hover:border-guria-citrus/35"
            >
              <img
                src={IMAGES.citrus2}
                alt="ლიმონი და ციტრუსი"
                className="h-40 w-full object-cover transition duration-700 ease-out group-hover/small:scale-110 sm:h-48"
                loading="lazy"
              />
            </motion.div>
          </div>
        </PresentationCard>
      </div>
    </section>
  )
}
