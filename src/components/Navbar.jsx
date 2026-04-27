import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const links = [
  { id: 'hero', label: 'მთავარი' },
  { id: 'geography', label: 'ბუნება' },
  { id: 'agriculture', label: 'ჩაი და ციტრუსი' },
  { id: 'culture', label: 'ფოლკლორი' },
  { id: 'history', label: 'ისტორია' },
  { id: 'cuisine', label: 'კულინარია' },
]

const navItem = {
  rest: { y: 0 },
  hover: { y: -2 },
  tap: { scale: 0.97 },
}

const menuContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.04 },
  },
}

const menuItem = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0 },
}

export function Navbar() {
  const [open, setOpen] = useState(false)

  function scrollTo(id) {
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
        <motion.nav
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{
            boxShadow: '0 12px 40px -8px rgba(0,0,0,0.35)',
            borderColor: 'rgba(148, 210, 189, 0.22)',
          }}
          className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-guria-night/70 px-4 py-3 shadow-lg shadow-black/30 backdrop-blur-xl transition-colors duration-300"
          aria-label="მთავარი ნავიგაცია"
        >
          <motion.button
            type="button"
            onClick={() => scrollTo('hero')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="group/brand relative font-serif text-lg font-semibold tracking-tight text-guria-cream transition-colors hover:text-guria-mist"
          >
            <span className="relative z-10">გურია</span>
            <span
              className="absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 max-w-[90%] origin-center scale-x-0 rounded-full bg-gradient-to-r from-transparent via-guria-sunset/80 to-transparent transition-transform duration-300 ease-out group-hover/brand:scale-x-100"
              aria-hidden
            />
          </motion.button>

          <ul className="hidden items-center gap-0.5 md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <motion.button
                  type="button"
                  variants={navItem}
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => scrollTo(l.id)}
                  className="group relative overflow-hidden rounded-xl px-3 py-2 text-sm text-guria-cream/85"
                >
                  <span className="relative z-10 transition-colors group-hover:text-guria-cream">
                    {l.label}
                  </span>
                  <span
                    className="absolute inset-x-2 bottom-1.5 h-px origin-left scale-x-0 rounded-full bg-gradient-to-r from-guria-sunset via-guria-mist to-guria-sea transition-transform duration-300 ease-out group-hover:scale-x-100"
                    aria-hidden
                  />
                  <span className="absolute inset-0 rounded-xl bg-white/0 transition-colors duration-300 group-hover:bg-white/[0.07]" />
                </motion.button>
              </li>
            ))}
          </ul>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05, borderColor: 'rgba(148,210,189,0.35)' }}
            whileTap={{ scale: 0.92 }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">მენიუ</span>
            <span className="flex flex-col gap-1.5">
              <motion.span
                animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="block h-0.5 w-5 rounded-full bg-guria-cream"
              />
              <motion.span
                animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                className="block h-0.5 w-5 rounded-full bg-guria-cream"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="block h-0.5 w-5 rounded-full bg-guria-cream"
              />
            </span>
          </motion.button>
        </motion.nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 rounded-2xl border border-white/10 bg-guria-night/90 p-2 shadow-xl backdrop-blur-xl md:hidden"
            >
              <motion.ul
                className="flex flex-col"
                variants={menuContainer}
                initial="hidden"
                animate="show"
              >
                {links.map((l) => (
                  <motion.li key={l.id} variants={menuItem}>
                    <motion.button
                      type="button"
                      whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.06)' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => scrollTo(l.id)}
                      className="w-full rounded-xl px-4 py-3 text-left text-guria-cream/90 transition-colors"
                    >
                      {l.label}
                    </motion.button>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
