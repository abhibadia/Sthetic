import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Camera, Move3d, Play, Ruler, ScanLine, Sun } from 'lucide-react'
import Button from './ui/Button'
import RoomScene from './ui/RoomScene'

const tools = [
  { icon: Move3d, label: 'Move' },
  { icon: Ruler, label: 'Measure' },
  { icon: Sun, label: 'Lighting' },
  { icon: Camera, label: 'Walkthrough' },
  { icon: ScanLine, label: 'Scan' },
]

const stats = [
  { value: '180k+', label: 'rooms planned' },
  { value: '12k', label: 'furniture models' },
  { value: '±1 cm', label: 'measurement accuracy' },
]

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const sceneY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -140])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-34 pb-16 sm:pt-40 lg:pb-24">
      <div className="grid-paper pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_55%_at_50%_18%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[46rem] -translate-x-1/2 rounded-full bg-clay-100/55 blur-3xl" />

      <div className="shell relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow">
              <span className="size-1.5 rounded-full bg-clay-500" />
              3D room planning, minus the CAD
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 text-5xl leading-[0.96] font-medium tracking-[-0.04em] text-balance-pretty sm:text-6xl lg:text-[4.75rem]"
          >
            Plan the room <span className="serif-accent text-clay-600">before</span> you move
            a single piece of furniture.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl"
          >
            Sthetic turns your measurements into a room you can walk through. Drag real
            furniture into place, check every clearance, and see the light change before you
            spend a thing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button href="#cta" size="lg" className="w-full sm:w-auto">
              Plan your first room
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
            <Button href="#gallery" variant="secondary" size="lg" className="w-full sm:w-auto">
              <Play className="size-4 fill-current" />
              Watch a 90s tour
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.36 }}
            className="mt-5 text-sm text-ink-faint"
          >
            Free for your first room · No credit card · Works in the browser
          </motion.p>
        </div>

        {/* app window */}
        <motion.div
          style={{ y: sceneY, scale: sceneScale }}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="overflow-hidden rounded-4xl border border-line bg-white/80 shadow-[0_50px_90px_-50px_rgba(23,19,15,0.4)] backdrop-blur">
            {/* window chrome */}
            <div className="flex items-center gap-3 border-b border-line/80 bg-paper-dim/60 px-5 py-3.5">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-clay-300" />
                <span className="size-2.5 rounded-full bg-line" />
                <span className="size-2.5 rounded-full bg-line" />
              </div>
              <div className="mx-auto flex items-center gap-2 rounded-full border border-line bg-white/80 px-3.5 py-1 text-xs text-ink-faint">
                <span className="size-1.5 rounded-full bg-sage-400" />
                Studio · Living room v4
              </div>
              <span className="hidden text-xs text-ink-faint sm:block">Autosaved</span>
            </div>

            <div className="flex">
              {/* tool rail */}
              <div className="hidden w-16 shrink-0 flex-col items-center gap-1.5 border-r border-line/80 bg-paper-dim/40 py-5 sm:flex">
                {tools.map(({ icon: Icon, label }, index) => (
                  <div
                    key={label}
                    title={label}
                    className={`grid size-10 place-items-center rounded-xl transition-colors ${
                      index === 0
                        ? 'bg-ink text-paper'
                        : 'text-ink-faint hover:bg-white hover:text-ink'
                    }`}
                  >
                    <Icon className="size-4.5" />
                  </div>
                ))}
              </div>

              {/* viewport */}
              <div className="relative min-w-0 flex-1 bg-gradient-to-b from-paper to-paper-dim/70">
                <RoomScene className="w-full animate-float" />

                <div className="absolute top-5 left-5 flex items-center gap-2 rounded-full border border-line bg-white/85 px-3 py-1.5 text-xs font-medium text-ink-soft backdrop-blur">
                  <Move3d className="size-3.5 text-clay-500" />
                  Perspective
                </div>

                <div className="absolute right-5 bottom-5 rounded-2xl border border-line bg-white/90 px-4 py-3 backdrop-blur">
                  <p className="text-[0.6875rem] tracking-[0.14em] text-ink-faint uppercase">
                    Walkway
                  </p>
                  <p className="mt-1 text-sm font-medium text-sage-600">92 cm · clear</p>
                </div>
              </div>
            </div>
          </div>

          {/* floating parallax badges */}
          <motion.div
            style={{ y: badgeY, opacity: fade }}
            className="absolute -top-7 -left-2 hidden rounded-2xl border border-line bg-white/90 px-4 py-3 shadow-lg shadow-ink/5 backdrop-blur lg:block"
          >
            <p className="text-[0.6875rem] tracking-[0.14em] text-ink-faint uppercase">Room</p>
            <p className="mt-0.5 text-sm font-medium">4.20 × 3.60 m</p>
          </motion.div>

          <motion.div
            style={{ y: badgeY, opacity: fade }}
            className="absolute -right-4 bottom-24 hidden rounded-2xl border border-line bg-white/90 px-4 py-3 shadow-lg shadow-ink/5 backdrop-blur lg:block"
          >
            <p className="text-[0.6875rem] tracking-[0.14em] text-ink-faint uppercase">Daylight</p>
            <p className="mt-0.5 text-sm font-medium">14:30 · south-west</p>
          </motion.div>
        </motion.div>

        {/* stats */}
        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-8 border-t border-line pt-10 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-medium tracking-[-0.03em]">{stat.value}</p>
              <p className="mt-1 text-sm text-ink-faint">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
