import { motion } from 'framer-motion'
import { IMAGES, SECTION_GEOGRAPHY } from '../data/content'
import { MapGuria } from './MapGuria'
import { PresentationCard, SectionHeading } from './PresentationCard'

const gallery = [
  {
    src: IMAGES.ureki,
    caption: 'ურეკი — მაგნიტური ქვიშა და სანაპირო',
    alt: 'სანაპირო ქვიშა და ზღვა',
  },
  {
    src: IMAGES.bakhmaro,
    caption: 'ბახმარო — ნისლიანი მთები',
    alt: 'ნისლიანი მთიანი პეიზაჟი',
  },
  {
    src: IMAGES.gomismta,
    caption: 'გომისმთა — მწვანე კლდეები',
    alt: 'მთიანი ხედი',
  },
]

const fadeLine = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-30px' },
}

export function SectionGeography() {
  return (
    <section
      id="geography"
      className="relative scroll-mt-24 border-t border-white/5 bg-gradient-to-b from-guria-night via-guria-deep/40 to-guria-night py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PresentationCard>
          <SectionHeading icon="🌿" title={SECTION_GEOGRAPHY.title} />
          <div className="max-w-none">
            {SECTION_GEOGRAPHY.body.split('\n').map((para, i) => (
              <motion.p
                key={i}
                {...fadeLine}
                transition={{
                  delay: i * 0.08,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ x: 4, color: 'rgba(254, 250, 224, 0.95)' }}
                className="mb-4 text-base leading-relaxed text-guria-cream/88 transition-colors duration-300 sm:text-lg"
              >
                {para}
              </motion.p>
            ))}
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-start">
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {gallery.map((item, index) => (
                <motion.figure
                  key={item.caption}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    delay: index * 0.08,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.99 }}
                  className="group/gal overflow-hidden rounded-2xl border border-white/10 bg-black/20 shadow-lg shadow-black/30 transition-[border-color,box-shadow] duration-300 hover:border-guria-mist/35 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.55)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover/gal:scale-110 group-hover/gal:brightness-105"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-guria-night/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover/gal:opacity-90" />
                    <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-guria-cream/90 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover/gal:opacity-100">
                      + ზუმი
                    </span>
                  </div>
                  <figcaption className="relative px-3 py-2 text-center text-xs text-guria-cream/70 transition-colors duration-300 group-hover/gal:text-guria-cream sm:text-sm">
                    {item.caption}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="transition-transform duration-300"
            >
              <MapGuria />
            </motion.div>
          </div>
        </PresentationCard>
      </div>
    </section>
  )
}
