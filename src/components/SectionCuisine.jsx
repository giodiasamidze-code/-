import { motion } from 'framer-motion'
import { IMAGES, SECTION_CUISINE } from '../data/content'
import { PresentationCard, SectionHeading } from './PresentationCard'

function Tip({ children, tip }) {
  return (
    <motion.span
      className="group/tip relative inline cursor-help border-b border-dotted border-guria-sunset/60 text-guria-mist"
      whileHover={{ scale: 1.04, color: 'rgba(254, 250, 224, 0.98)' }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 500, damping: 22 }}
    >
      {children}
      <span
        className="tooltip-bubble pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-20 w-[min(280px,calc(100vw-2rem))] -translate-x-1/2 rounded-xl border border-white/15 bg-guria-deep/95 px-3 py-2 text-left text-xs leading-snug text-guria-cream shadow-xl ring-1 ring-guria-sunset/20 transition-[box-shadow] duration-300 group-hover/tip:shadow-[0_12px_40px_-8px_rgba(0,0,0,0.55)]"
        role="tooltip"
      >
        {tip}
      </span>
    </motion.span>
  )
}

function CuisineBody() {
  return (
    <div className="max-w-none text-base leading-relaxed text-guria-cream/88 sm:text-lg">
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-4"
      >
        „ბოლოს კი ყველაზე მთავარი — ვინ არის გურული? გურული არის ადამიანი,
        რომელიც ისე სწრაფად ლაპარაკობს, რომ შეიძლება აზრი ვერ გააყოლოთ,
        მაგრამ ისეთ{' '}
        <Tip tip="გურული იუმორი ხშირად ორმაგი აზრითაა — გაღიმება გარანტირებულია!">
          იუმორს
        </Tip>{' '}
        ჩააქსოვს, რომ სიცილით ჩაიბჟირებით. გურულს ყველაზე რთულ დროსაც კი
        ენამახვილური ხუმრობა მზად აქვს.
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="mb-4"
      >
        და სანამ დავასრულებდეთ, გურიიდან ისე როგორ გაგიშვებთ, რომ ჩვენი{' '}
        <Tip tip="ნახევარმთვარე, კვერცხი შიგნით — შობის სუფრის სიმბოლო.">
          „გურული ღვეზელი“
        </Tip>{' '}
        არ გაგასინჯოთ? ეს არ არის ჩვეულებრივი ხაჭაპური. ეს არის ნახევარმთვარის
        ფორმის საოცრება, შიგნით მოხარშული კვერცხით, რომელიც ტრადიციულად შობას
        ცხვება და ბარაქის სიმბოლოა.
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        მოკლედ, გურია არის{' '}
        <Tip tip="სიჩქარე + სტუმართმოყვარეობა = გურული კომბო.">ემოცია</Tip>, სიჩქარე,
        საოცარი გემო და ყველაზე სტუმართმოყვარე ხალხი. გვეწვიეთ და თქვენ თვითონ
        დარწმუნდებით, რომ გურია მართლაც ერთი დიდი დღესასწაულია!“
      </motion.p>
    </div>
  )
}

export function SectionCuisine() {
  return (
    <section
      id="cuisine"
      className="relative scroll-mt-24 border-t border-white/5 bg-gradient-to-b from-guria-night via-guria-sunset/10 to-guria-night py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PresentationCard>
          <SectionHeading icon="🥟" title={SECTION_CUISINE.title} />
          <CuisineBody />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, rotate: -1.2, scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              className="group/food overflow-hidden rounded-2xl border border-guria-sand/25 shadow-xl transition-[border-color,box-shadow] duration-300 hover:border-guria-sunset/50 hover:shadow-[0_24px_56px_-16px_rgba(231,111,81,0.25)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={IMAGES.food}
                  alt="ქართული სამზარეულო და ცხვილი პური"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover/food:scale-110"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-guria-night/50 to-transparent opacity-0 transition-opacity duration-300 group-hover/food:opacity-100" />
              </div>
              <p className="bg-black/45 px-3 py-2 text-sm text-guria-cream/80 transition-colors duration-300 group-hover/food:text-guria-cream">
                სამზარეულოს სიმდიდრე — გემო, რომელიც მოგვითხრობს
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06 }}
              whileHover={{ y: -6, rotate: 1.2, scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              className="group/food overflow-hidden rounded-2xl border border-guria-sand/25 shadow-xl transition-[border-color,box-shadow] duration-300 hover:border-guria-sand/55 hover:shadow-[0_24px_56px_-16px_rgba(233,196,106,0.2)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={IMAGES.bread}
                  alt="პური და სუფრა"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover/food:scale-110"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-guria-night/50 to-transparent opacity-0 transition-opacity duration-300 group-hover/food:opacity-100" />
              </div>
              <p className="bg-black/45 px-3 py-2 text-sm text-guria-cream/80 transition-colors duration-300 group-hover/food:text-guria-cream">
                პური და ბარაქი — სტუმრის პატივის ნიშანი
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.01, borderColor: 'rgba(148, 210, 189, 0.45)' }}
            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            className="mt-10 rounded-2xl border border-dashed border-guria-mist/35 bg-gradient-to-r from-guria-sea/25 to-guria-forest/25 px-4 py-4 text-center text-sm text-guria-cream/80 shadow-inner transition-shadow duration-300 hover:shadow-[inset_0_0_40px_rgba(148,210,189,0.06)]"
          >
            მინიშნება: მიუკარეთ წყლულებს ტექსტში — პატარა გურული ხუმრობები
            გამოჩნდება.
          </motion.div>
        </PresentationCard>
      </div>
    </section>
  )
}
