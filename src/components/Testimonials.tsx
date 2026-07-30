import { Star } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const quotes = [
  {
    quote:
      'I moved a 2.4 metre sofa into a room it never would have fit in, because I knew exactly where the door swing ended.',
    name: 'Mara Ellison',
    role: 'Homeowner · Utrecht',
    initials: 'ME',
    tone: 'bg-clay-100 text-clay-700',
  },
  {
    quote:
      'Clients stopped asking for renders. They just open the link, walk the room, and approve the layout the same afternoon.',
    name: 'Tobias Kern',
    role: 'Interior designer · Vienna',
    initials: 'TK',
    tone: 'bg-sage-100 text-sage-600',
  },
  {
    quote:
      'The clearance warnings caught a 60 cm walkway behind our dining table before the builders poured the floor.',
    name: 'Priya Raman',
    role: 'Architect · Bristol',
    initials: 'PR',
    tone: 'bg-paper-dim text-ink-soft',
  },
]

export default function Testimonials() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="What people say"
          title={
            <>
              Fewer regrets, <span className="serif-accent text-clay-600">fewer returns</span>
            </>
          }
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {quotes.map((item, index) => (
            <Reveal key={item.name} delay={0.08 * index}>
              <figure className="flex h-full flex-col justify-between rounded-4xl border border-line bg-white/75 p-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:bg-white hover:shadow-[0_30px_60px_-40px_rgba(23,19,15,0.3)]">
                <div>
                  <div className="flex gap-1 text-clay-500">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="size-3.5 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-6 text-lg leading-relaxed tracking-[-0.01em]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                  <span
                    className={`grid size-10 place-items-center rounded-full text-sm font-medium ${item.tone}`}
                  >
                    {item.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-medium">{item.name}</span>
                    <span className="block text-sm text-ink-faint">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
