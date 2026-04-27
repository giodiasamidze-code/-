import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { FOLK_AUDIO_URL, IMAGES, SECTION_CULTURE } from '../data/content'
import { PresentationCard, SectionHeading } from './PresentationCard'

function Ring({ i, energy }) {
  const base = 80 + i * 36
  const scale = useTransform(energy, [0, 1], [1, 1.12 + i * 0.04])
  const opacity = useTransform(energy, [0, 1], [0.25, 0.62 - i * 0.08])
  return (
    <motion.div
      style={{ scale, opacity }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-guria-mist/50"
      width={base}
      height={base}
    />
  )
}

export function SectionCulture() {
  const audioRef = useRef(null)
  const ctxRef = useRef(null)
  const connectedRef = useRef(false)
  const analyserRef = useRef(null)
  const rafRef = useRef(0)
  const [playing, setPlaying] = useState(false)
  const energy = useMotionValue(0)
  const energySmooth = useSpring(energy, { stiffness: 180, damping: 22 })
  const micScale = useTransform(energySmooth, [0, 1], [1, 1.08])

  const setupAnalyser = useCallback(() => {
    const el = audioRef.current
    if (!el) return

    const pulse = () => {
      const t = performance.now() / 1000
      energy.set(0.42 + Math.sin(t * 6.2) * 0.28)
      rafRef.current = requestAnimationFrame(pulse)
    }

    const startFreqLoop = (analyser) => {
      const data = new Uint8Array(analyser.frequencyBinCount)
      const tick = () => {
        analyser.getByteFrequencyData(data)
        let sum = 0
        for (let i = 0; i < data.length; i++) sum += data[i]
        const avg = sum / data.length / 255
        energy.set(Math.min(1, avg * 2.2))
        rafRef.current = requestAnimationFrame(tick)
      }
      cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(tick)
    }

    try {
      const AC = window.AudioContext || window.webkitAudioContext
      if (!AC) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = requestAnimationFrame(pulse)
        return
      }
      if (!ctxRef.current) ctxRef.current = new AC()
      const ctx = ctxRef.current
      if (ctx.state === 'suspended') void ctx.resume()

      if (!connectedRef.current) {
        const source = ctx.createMediaElementSource(el)
        const analyser = ctx.createAnalyser()
        analyser.fftSize = 256
        source.connect(analyser)
        analyser.connect(ctx.destination)
        connectedRef.current = true
        analyserRef.current = analyser
      }

      const analyser = analyserRef.current
      if (analyser) startFreqLoop(analyser)
      else {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = requestAnimationFrame(pulse)
      }
    } catch {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(pulse)
    }
  }, [energy])

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  async function togglePlay() {
    const el = audioRef.current
    if (!el) return
    if (el.paused) {
      try {
        await el.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    } else {
      el.pause()
      setPlaying(false)
      energy.set(0)
      cancelAnimationFrame(rafRef.current)
    }
  }

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      if (audioRef.current?.paused) {
        setPlaying(false)
        energy.set(0)
      }
    }, 500)
    return () => clearInterval(id)
  }, [playing, energy])

  return (
    <section
      id="culture"
      className="relative scroll-mt-24 border-t border-white/5 bg-gradient-to-b from-guria-night via-guria-sea/20 to-guria-night py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <PresentationCard>
          <SectionHeading icon="🎶" title={SECTION_CULTURE.title} />
          <div className="max-w-none">
            {SECTION_CULTURE.body.split('\n').map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                whileHover={{ x: 3 }}
                className="mb-4 text-base leading-relaxed text-guria-cream/88 transition-colors duration-300 hover:text-guria-cream sm:text-lg"
              >
                {para}
              </motion.p>
            ))}
          </div>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
            <div className="relative flex min-h-[280px] items-center justify-center">
              <div className="relative flex h-64 w-64 items-center justify-center">
                {[0, 1, 2, 3].map((i) => (
                  <Ring key={i} i={i} energy={energySmooth} />
                ))}
                <motion.div
                  animate={playing ? { rotate: 360 } : { rotate: 0 }}
                  transition={
                    playing
                      ? { repeat: Infinity, duration: 14, ease: 'linear' }
                      : {}
                  }
                  className="relative z-10 h-28 w-28 rounded-full bg-gradient-to-br from-guria-sunset to-guria-citrus shadow-xl"
                />
                <motion.span
                  style={{ scale: micScale }}
                  className="pointer-events-none absolute z-20 text-4xl drop-shadow-lg"
                  aria-hidden
                >
                  🎤
                </motion.span>
              </div>
              <p className="absolute bottom-0 left-0 right-0 text-center text-xs text-guria-cream/55">
                ვიზუალიზაცია ერთიებს ხმის ენერგიას — სცადეთ ჩართვა
              </p>
            </div>

            <div className="space-y-4">
              <motion.div
                whileHover={{ y: -3 }}
                className="group/cul overflow-hidden rounded-2xl border border-white/10 shadow-md transition-[border-color,box-shadow] duration-300 hover:border-guria-mist/40 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)]"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={IMAGES.culture}
                    alt="კულტურული შეკრება და სიმღერა"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover/cul:scale-105 group-hover/cul:brightness-105"
                    loading="lazy"
                  />
                </div>
              </motion.div>
              <motion.div
                whileHover={{ y: -3 }}
                className="group/cul overflow-hidden rounded-2xl border border-white/10 shadow-md transition-[border-color,box-shadow] duration-300 hover:border-guria-sunset/35 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)]"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={IMAGES.dance}
                    alt="ცეკვა და მოძრაობა"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover/cul:scale-105 group-hover/cul:brightness-105"
                    loading="lazy"
                  />
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="rounded-2xl border border-white/10 bg-black/30 p-4 transition-[border-color] duration-300 hover:border-guria-mist/30"
              >
                <p className="mb-3 text-sm text-guria-cream/75">
                  ფონური აუდიო (არასავალდებულო): ტრადიციული ჩანაწერი „ჩაკრულო“
                  (საჯარო დომენი, Wikimedia Commons).
                </p>
                <audio
                  ref={audioRef}
                  src={FOLK_AUDIO_URL}
                  crossOrigin="anonymous"
                  preload="none"
                  className="w-full"
                  controls
                  onPlay={() => {
                    setPlaying(true)
                    setupAnalyser()
                  }}
                  onPause={() => {
                    setPlaying(false)
                    energy.set(0)
                    cancelAnimationFrame(rafRef.current)
                  }}
                />
                <motion.button
                  type="button"
                  onClick={togglePlay}
                  whileHover={{ scale: 1.02, backgroundColor: 'rgba(26, 95, 110, 0.55)' }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-3 w-full rounded-xl border border-guria-mist/40 bg-guria-sea/40 py-2.5 text-sm font-semibold text-guria-cream shadow-inner transition-shadow hover:shadow-[0_0_24px_rgba(148,210,189,0.15)]"
                >
                  {playing ? 'დაპაუზება' : 'ჩართე / გააგრძელე'}
                </motion.button>
              </motion.div>
            </div>
          </div>
        </PresentationCard>
      </div>
    </section>
  )
}
