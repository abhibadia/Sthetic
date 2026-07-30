import { motion } from 'framer-motion'
import { Boxes, Layers, Ruler, Share2, Sun, Wand2 } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const cardBase =
  'group relative overflow-hidden rounded-4xl border border-line bg-white/70 p-7 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-ink/15 hover:bg-white hover:shadow-[0_30px_60px_-40px_rgba(23,19,15,0.35)]'

function CardIcon({ icon: Icon }: { icon: typeof Ruler }) {
  return (
    <span className="grid size-11 place-items-center rounded-2xl border border-line bg-paper-dim/70 text-ink transition-colors duration-500 group-hover:border-clay-300 group-hover:bg-clay-50 group-hover:text-clay-600">
      <Icon className="size-5" />
    </span>
  )
}

/** Miniature floor plan that draws itself when the card scrolls into view. */
function PlanPreview() {
  return (
    <svg viewBox="0 0 320 180" className="mt-7 w-full">
      <rect x="1" y="1" width="318" height="178" rx="14" fill="#f7f4ef" stroke="#e2dbd1" />
      <g stroke="#e2dbd1" strokeWidth="1">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line key={`v${i}`} x1={20 + i * 40} y1="14" x2={20 + i * 40} y2="166" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <line key={`h${i}`} x1="14" y1={26 + i * 40} x2="306" y2={26 + i * 40} />
        ))}
      </g>
      <motion.path
        d="M28 148 L28 32 L164 32 L164 84 L292 84 L292 148 Z"
        fill="rgba(196,113,63,0.07)"
        stroke="#c4713f"
        strokeWidth="2.5"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
      />
      <g fill="#17130f" opacity="0.75">
        <circle cx="28" cy="32" r="4" />
        <circle cx="164" cy="32" r="4" />
        <circle cx="164" cy="84" r="4" />
        <circle cx="292" cy="84" r="4" />
        <circle cx="292" cy="148" r="4" />
        <circle cx="28" cy="148" r="4" />
      </g>
      <text x="96" y="24" fontSize="11" fill="#8b8178" letterSpacing="0.08em">
        3.40 m
      </text>
    </svg>
  )
}

const smallFeatures = [
  {
    icon: Boxes,
    title: 'Real catalogue, real sizes',
    body: 'Twelve thousand models from brands you can actually buy, dimensioned to the millimetre.',
  },
  {
    icon: Sun,
    title: 'Daylight simulation',
    body: 'Set your address and orientation, then scrub through the day to see where the light lands.',
  },
  {
    icon: Layers,
    title: 'Versions, not guesses',
    body: 'Branch a layout, compare two options side by side, and keep the one that wins.',
  },
  {
    icon: Share2,
    title: 'Share a walkthrough',
    body: 'Send one link. Anyone can step inside the room from a browser — no app, no account.',
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Everything in one canvas"
          title={
            <>
              A room planner that thinks in{' '}
              <span className="serif-accent text-clay-600">centimetres</span>
            </>
          }
          description="Start from a rough sketch and end with a plan precise enough to order from. No CAD licence, no learning curve."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {/* wide feature */}
          <Reveal className="lg:col-span-2" delay={0.05}>
            <div className={`${cardBase} h-full`}>
              <div className="flex items-start justify-between gap-6">
                <div className="max-w-sm">
                  <CardIcon icon={Ruler} />
                  <h3 className="mt-5 text-2xl font-medium tracking-[-0.025em]">
                    Draw walls the way you measure them
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">
                    Type a dimension and the wall snaps to it. Alcoves, bay windows and awkward
                    radiators included — the plan extrudes into 3D as you go.
                  </p>
                </div>
                <span className="hidden rounded-full border border-line bg-paper-dim/60 px-3 py-1 text-xs text-ink-faint sm:block">
                  Snap · 5 cm
                </span>
              </div>
              <PlanPreview />
            </div>
          </Reveal>

          {/* tall feature */}
          <Reveal delay={0.12}>
            <div className={`${cardBase} flex h-full flex-col justify-between`}>
              <div>
                <CardIcon icon={Wand2} />
                <h3 className="mt-5 text-2xl font-medium tracking-[-0.025em]">
                  Auto-layout suggestions
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  Tell Sthetic how you use the room. It proposes arrangements that respect
                  walkways, sightlines and sockets.
                </p>
              </div>

              <div className="mt-8 space-y-2.5">
                {[
                  { label: 'Conversation-first', score: 'Best fit' },
                  { label: 'Movie night', score: 'Good' },
                  { label: 'Work from home', score: 'Tight' },
                ].map((option, index) => (
                  <div
                    key={option.label}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition-colors ${
                      index === 0
                        ? 'border-clay-300 bg-clay-50 text-clay-700'
                        : 'border-line bg-paper-dim/40 text-ink-soft'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span className="text-xs tracking-[0.08em] uppercase">{option.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* four small features */}
          {smallFeatures.map((feature, index) => (
            <Reveal key={feature.title} delay={0.06 * index} className="lg:col-span-1">
              <div className={`${cardBase} h-full`}>
                <CardIcon icon={feature.icon} />
                <h3 className="mt-5 text-lg font-medium tracking-[-0.02em]">{feature.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
                  {feature.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
