import { motion } from 'framer-motion'

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-guria-night/80 py-10 text-center text-xs text-guria-cream/45 backdrop-blur-sm">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-guria-sunset/40 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.p
        className="mx-auto max-w-2xl px-4 transition-colors duration-300 hover:text-guria-cream/70"
        whileHover={{ y: -1 }}
      >
        ვიზუალური მასალა: სტოკის ფოტოები (Unsplash) ილუსტრაციული მიზნებისთვის.
        აუდიო: „ჩაკრულო“ (1957), Wikimedia Commons — საჯარო დომენი.
      </motion.p>
      <motion.p
        className="mt-2 transition-colors duration-300 hover:text-guria-mist/80"
        whileHover={{ scale: 1.02 }}
      >
        © {new Date().getFullYear()} — გურიის შესახებ ერთი გულით
      </motion.p>
    </footer>
  )
}
