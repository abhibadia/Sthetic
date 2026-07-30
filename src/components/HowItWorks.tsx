import { ScanLine, MousePointer2, Footprints } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const steps = [
  {
    icon: ScanLine,
    step: '01',
    title: 'Capture the space',
    body: 'Scan with your phone camera or type in the dimensions you already have. Sthetic builds the shell in seconds.',
    detail: 'Scan · LiDAR or manual entry',
  },
  {
    icon: MousePointer2,
    step: '02',
    title: 'Furnish it',
    body: 'Drag pieces from the catalogue or drop in your own. Everything snaps to walls and warns you about tight clearances.',
    detail: 'Collision + clearance checks',
  },
  {
    icon: Footprints,
    step: '03',
    title: 'Walk it, then share it',
    body: 'Drop to eye level and walk through at 1:1 scale. Export a shopping list, a floor plan, or a link for everyone else.',
    detail: 'PDF · GLB · shareable link',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative border-y border-line bg-paper-dim/40 py-24 lg:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Three steps"
          title={
            <>
              From tape measure to{' '}
              <span className="serif-accent text-clay-600">walkthrough</span>
            </>
          }
          description="Most people finish their first room in under twenty minutes."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.step} delay={0.08 * index}>
              <div className="group relative h-full overflow-hidden rounded-4xl border border-line bg-white/80 p-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(23,19,15,0.3)]">
                <span className="font-display text-6xl leading-none text-line transition-colors duration-500 group-hover:text-clay-300">
                  {step.step}
                </span>

                <div className="mt-7 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-ink text-paper">
                    <step.icon className="size-4.5" />
                  </span>
                  <h3 className="text-xl font-medium tracking-[-0.02em]">{step.title}</h3>
                </div>

                <p className="mt-4 leading-relaxed text-ink-soft">{step.body}</p>

                <p className="mt-6 border-t border-line pt-4 text-xs tracking-[0.1em] text-ink-faint uppercase">
                  {step.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
