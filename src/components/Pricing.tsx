import { ArrowUpRight, Check } from 'lucide-react'
import Button from './ui/Button'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const tiers = [
  {
    name: 'Sketch',
    price: 'Free',
    cadence: 'forever',
    blurb: 'For the one room that is bugging you.',
    features: ['1 saved room', 'Full 3D editor', 'Core furniture catalogue', 'PNG export'],
    featured: false,
    cta: 'Start for free',
  },
  {
    name: 'Studio',
    price: '$14',
    cadence: 'per month',
    blurb: 'For planning a whole home, properly.',
    features: [
      'Unlimited rooms & versions',
      'Daylight simulation',
      '12k brand-accurate models',
      'Walkthrough links & PDF plans',
      'Shopping list with live pricing',
    ],
    featured: true,
    cta: 'Try Studio free for 14 days',
  },
  {
    name: 'Practice',
    price: '$39',
    cadence: 'per seat / month',
    blurb: 'For designers and small firms.',
    features: [
      'Everything in Studio',
      'Client presentation mode',
      'Shared team libraries',
      'White-label exports',
      'Priority support',
    ],
    featured: false,
    cta: 'Talk to us',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative border-t border-line bg-paper-dim/40 py-24 lg:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Cheaper than one <span className="serif-accent text-clay-600">wrong</span> sofa
            </>
          }
          description="Cancel whenever. Your plans stay viewable even if you stop paying."
        />

        <div className="mt-16 grid items-start gap-5 lg:grid-cols-3">
          {tiers.map((tier, index) => (
            <Reveal key={tier.name} delay={0.08 * index}>
              <div
                className={`relative flex h-full flex-col rounded-4xl border p-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  tier.featured
                    ? 'border-ink bg-ink text-paper shadow-[0_40px_80px_-45px_rgba(23,19,15,0.6)] lg:-mt-4 lg:pb-12'
                    : 'border-line bg-white/80 hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(23,19,15,0.3)]'
                }`}
              >
                {tier.featured ? (
                  <span className="absolute -top-3 left-8 rounded-full bg-clay-500 px-3 py-1 text-[0.6875rem] font-medium tracking-[0.12em] text-white uppercase">
                    Most popular
                  </span>
                ) : null}

                <h3 className="text-sm font-medium tracking-[0.12em] uppercase">{tier.name}</h3>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-5xl font-medium tracking-[-0.04em]">{tier.price}</span>
                  <span
                    className={`text-sm ${tier.featured ? 'text-paper/60' : 'text-ink-faint'}`}
                  >
                    {tier.cadence}
                  </span>
                </div>

                <p className={`mt-3 ${tier.featured ? 'text-paper/70' : 'text-ink-soft'}`}>
                  {tier.blurb}
                </p>

                <ul className="mt-8 flex-1 space-y-3.5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[0.95rem]">
                      <Check
                        className={`mt-0.5 size-4 shrink-0 ${
                          tier.featured ? 'text-clay-300' : 'text-clay-500'
                        }`}
                      />
                      <span className={tier.featured ? 'text-paper/85' : 'text-ink-soft'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  href="#cta"
                  size="lg"
                  variant={tier.featured ? 'secondary' : 'primary'}
                  className={`mt-9 w-full ${
                    tier.featured ? 'border-transparent bg-paper text-ink hover:bg-clay-100' : ''
                  }`}
                >
                  {tier.cta}
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
