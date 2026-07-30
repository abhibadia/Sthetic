import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

type Room = {
  name: string
  meta: string
  area: string
  palette: [string, string]
  accent: string
}

const columnOne: Room[] = [
  {
    name: 'Loft living room',
    meta: 'Copenhagen · 28 m²',
    area: 'Open plan',
    palette: ['#efe7db', '#d9cbb6'],
    accent: '#c4713f',
  },
  {
    name: 'Narrow bedroom',
    meta: 'Lisbon · 11 m²',
    area: 'Small space',
    palette: ['#e6ebe3', '#c8d3c2'],
    accent: '#6a7b60',
  },
]

const columnTwo: Room[] = [
  {
    name: 'Studio kitchen',
    meta: 'Brooklyn · 16 m²',
    area: 'Galley',
    palette: ['#f4e2d6', '#e3c1a6'],
    accent: '#a95c2f',
  },
  {
    name: 'Home office nook',
    meta: 'Berlin · 8 m²',
    area: 'Corner',
    palette: ['#e9e4dc', '#cdc3b4'],
    accent: '#4b433c',
  },
]

function RoomCard({ room }: { room: Room }) {
  return (
    <article className="group overflow-hidden rounded-4xl border border-line bg-white/80 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-[0_40px_70px_-45px_rgba(23,19,15,0.4)]">
      <div
        className="relative aspect-4/3 overflow-hidden"
        style={{
          background: `linear-gradient(150deg, ${room.palette[0]}, ${room.palette[1]})`,
        }}
      >
        {/* stylised interior blocks */}
        <svg viewBox="0 0 400 300" className="absolute inset-0 size-full">
          <g opacity="0.28" stroke="#17130f" strokeWidth="0.8">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1="0" y1={50 * i + 25} x2="400" y2={50 * i + 25} />
            ))}
          </g>
          <rect x="42" y="150" width="150" height="86" rx="10" fill="#17130f" opacity="0.82" />
          <rect x="60" y="132" width="114" height="26" rx="9" fill="#17130f" opacity="0.6" />
          <rect x="218" y="176" width="96" height="58" rx="10" fill={room.accent} opacity="0.9" />
          <circle cx="340" cy="196" r="26" fill="#17130f" opacity="0.35" />
          <rect x="330" y="216" width="20" height="34" rx="4" fill={room.accent} opacity="0.7" />
          <rect
            x="42"
            y="58"
            width="120"
            height="58"
            rx="8"
            fill="none"
            stroke="#17130f"
            strokeOpacity="0.4"
            strokeWidth="2"
          />
          <rect x="232" y="46" width="128" height="72" rx="8" fill="#ffffff" opacity="0.55" />
        </svg>

        <span className="absolute top-4 left-4 rounded-full bg-white/85 px-3 py-1 text-[0.6875rem] font-medium tracking-[0.1em] text-ink-soft uppercase backdrop-blur">
          {room.area}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 px-6 py-5">
        <div>
          <h3 className="font-medium tracking-[-0.02em]">{room.name}</h3>
          <p className="mt-0.5 text-sm text-ink-faint">{room.meta}</p>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-ink-faint transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </article>
  )
}

export default function Showcase() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  const columnOneY = useTransform(scrollYProgress, [0, 1], [60, -60])
  const columnTwoY = useTransform(scrollYProgress, [0, 1], [-40, 80])

  return (
    <section id="gallery" ref={ref} className="relative overflow-hidden py-24 lg:py-32">
      <div className="shell">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Made with Sthetic"
            title={
              <>
                Rooms people planned{' '}
                <span className="serif-accent text-clay-600">this week</span>
              </>
            }
            description="Every layout below started as a phone scan and a rough idea. Open one to see how it was put together."
          />
          <Reveal delay={0.18}>
            <a
              href="#cta"
              className="group inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-sm font-medium transition-colors hover:border-clay-500 hover:text-clay-600"
            >
              Browse the full gallery
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          <motion.div style={{ y: columnOneY }} className="flex flex-col gap-5">
            {columnOne.map((room) => (
              <RoomCard key={room.name} room={room} />
            ))}
          </motion.div>
          <motion.div style={{ y: columnTwoY }} className="flex flex-col gap-5">
            {columnTwo.map((room) => (
              <RoomCard key={room.name} room={room} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
