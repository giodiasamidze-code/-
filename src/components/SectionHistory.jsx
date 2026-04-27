import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { IMAGES, SECTION_HISTORY, TIMELINE } from '../data/content'
import { PresentationCard, SectionHeading } from './PresentationCard'

const fadeLine = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-24px' },
}

export function SectionHistory() {
  const [active, setActive] = useState(null)

  return (
    <section
      id="history"
      className="relative scroll-mt-24 border-t border-white/5 bg-gradient-to-b from-guria-night via-guria-citrus/10 to-guria-night py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PresentationCard>
          <SectionHeading icon="🏹" title={SECTION_HISTORY.title} />
          <div className="max-w-none">
            {SECTION_HISTORY.body.split('\n').map((para, i) => (
              <motion.p
                key={i}
                {...fadeLine}
                transition={{ delay: i * 0.07, duration: 0.45 }}
                whileHover={{ x: 4 }}
                className="mb-4 text-base leading-relaxed text-guria-cream/88 transition-colors duration-300 hover:text-guria-cream sm:text-lg"
              >
                {para}
              </motion.p>
            ))}
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <motion.figure
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="group/hist overflow-hidden rounded-2xl border border-amber-200/20 sepia-[.35] shadow-lg transition-[border-color,box-shadow] duration-300 hover:border-amber-200/45 hover:shadow-[0_22px_50px_-14px_rgba(0,0,0,0.5)]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={IMAGES.history}
                    alt="ისტორიული ატმოსფეროს ვიზუალური რეფერენსი"
                    className="aspect-[4/3] w-full object-cover transition duration-700 ease-out group-hover/hist:scale-105 group-hover/hist:sepia-[0.2]"
                    loading="lazy"
                  />
                </div>
                <figcaption className="bg-black/50 px-3 py-2 text-xs text-guria-cream/65 transition-colors duration-300 group-hover/hist:text-guria-cream/85">
                  სტილიზებული „არქივის“ განწყობა — ტრადიციის ფენები
                </figcaption>
              </motion.figure>
              <motion.figure
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.06 }}
                whileHover={{ y: -4 }}
                className="group/hist overflow-hidden rounded-2xl border border-white/10 shadow-lg transition-[border-color,box-shadow] duration-300 hover:border-guria-sand/40 hover:shadow-[0_22px_50px_-14px_rgba(0,0,0,0.5)]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={IMAGES.horse}
                    alt="ცხენი და მოძრაობა"
                    className="aspect-video w-full object-cover transition duration-700 ease-out group-hover/hist:scale-105"
                    loading="lazy"
                  />
                </div>
                <figcaption className="bg-black/40 px-3 py-2 text-xs text-guria-cream/65 transition-colors duration-300 group-hover/hist:text-guria-cream/85">
                  მოჯირითეების ეპოქის განწყობა — ვაჟკაცობა და სიმარჯვე
                </figcaption>
              </motion.figure>
            </div>

            <div>
              <motion.h3
                initial={{ opacity: 0, x: 8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="mb-6 font-serif text-xl text-guria-cream"
              >
                ინტერაქტიული ცალი დროის ღერძი
              </motion.h3>
              <ol className="relative border-s border-guria-sand/30 ps-6">
                {TIMELINE.map((item, index) => {
                  const open = active === index
                  return (
                    <li key={item.year} className="mb-6 ms-1">
                      <motion.button
                        type="button"
                        onClick={() => setActive(open ? null : index)}
                        whileHover={{ scale: 1.01, x: 4 }}
                        whileTap={{ scale: 0.99 }}
                        aria-expanded={open}
                        className={`group/tl relative flex w-full flex-col rounded-2xl border px-4 py-3 text-left transition-[border-color,background-color,box-shadow] duration-300 ${
                          open
                            ? 'border-guria-sunset/55 bg-white/[0.09] shadow-[0_0_28px_rgba(244,162,97,0.12)]'
                            : 'border-white/10 bg-white/[0.04] hover:border-guria-sunset/45 hover:bg-white/[0.08] hover:shadow-lg'
                        }`}
                      >
                        <motion.span
                          className="absolute -start-[29px] top-4 h-3 w-3 rounded-full border-2 border-guria-night bg-guria-sunset shadow-[0_0_12px_rgba(244,162,97,0.6)]"
                          animate={
                            open
                              ? { scale: 1.2, boxShadow: '0 0 20px rgba(244,162,97,0.75)' }
                              : { scale: 1 }
                          }
                          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                        />
                        <span className="text-sm font-semibold text-guria-sunset transition-colors group-hover/tl:text-guria-sand">
                          {item.year}
                        </span>
                        <span className="font-serif text-lg text-guria-cream transition-colors group-hover/tl:text-white">
                          {item.title}
                        </span>
                      </motion.button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <motion.p
                              initial={{ y: -6, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: -4, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="mt-2 rounded-xl border border-white/5 bg-black/25 px-4 py-3 text-sm leading-relaxed text-guria-cream/80"
                            >
                              {item.detail}
                            </motion.p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
        </PresentationCard>
      </div>
    </section>
  )
}
