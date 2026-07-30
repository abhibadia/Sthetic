import { ArrowUpRight } from 'lucide-react'
import Button from './ui/Button'
import Reveal from './ui/Reveal'

export default function Cta() {
  return (
    <section id="cta" className="relative pb-24 lg:pb-32">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-5xl bg-ink px-8 py-16 text-center text-paper sm:px-16 lg:py-24">
            <div className="grid-paper pointer-events-none absolute inset-0 opacity-[0.07]" />
            <div className="pointer-events-none absolute -bottom-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-clay-600/35 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-3.5 py-1.5 text-[0.6875rem] font-medium tracking-[0.14em] uppercase">
                <span className="size-1.5 rounded-full bg-clay-300" />
                Your first room is free
              </span>

              <h2 className="mt-7 text-4xl leading-[1.02] font-medium tracking-[-0.035em] text-balance-pretty sm:text-5xl lg:text-6xl">
                Stop guessing where the{' '}
                <span className="serif-accent text-clay-300">sofa</span> goes.
              </h2>

              <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-paper/70">
                Measure once, plan in 3D, and know it fits before anything gets carried up the
                stairs.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  href="#top"
                  size="lg"
                  variant="secondary"
                  className="w-full border-transparent bg-paper text-ink hover:bg-clay-100 sm:w-auto"
                >
                  Start planning free
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Button>
                <a
                  href="#pricing"
                  className="rounded-full border border-paper/25 px-7 py-3.5 text-[0.95rem] font-medium text-paper/85 transition-colors duration-300 hover:border-paper/60 hover:text-paper"
                >
                  Compare plans
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
