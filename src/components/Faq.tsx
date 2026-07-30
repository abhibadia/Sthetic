import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const faqs = [
  {
    question: 'Do I need a laser measure or a fancy phone?',
    answer:
      'No. A tape measure and four numbers get you a usable room. If your phone has LiDAR, the scan just saves you ten minutes.',
  },
  {
    question: 'Is the furniture actually the right size?',
    answer:
      'Every catalogue model carries the manufacturer’s published dimensions. When a brand publishes tolerances, we show them, so a 5 mm difference never surprises you on delivery day.',
  },
  {
    question: 'Can I import my own models?',
    answer:
      'Yes — GLB, OBJ and SKP files drop straight onto the canvas and keep their real-world scale. Custom joinery and inherited furniture are the most common uploads.',
  },
  {
    question: 'Does it run on my machine?',
    answer:
      'Sthetic runs in any modern browser using WebGL. Most laptops from the last five years handle a full room at 60fps, and there is a lightweight plan-only mode for anything older.',
  },
  {
    question: 'What happens to my rooms if I cancel?',
    answer:
      'They stay yours. Plans become read-only and you can still open, walk through, and export them — you just cannot edit until you resubscribe.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="relative py-24 lg:py-32">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading
            align="left"
            eyebrow="Questions"
            title={
              <>
                Before you <span className="serif-accent text-clay-600">start</span>
              </>
            }
            description="Anything else, email hello@sthetic.app — a human replies within a day."
          />

          <div className="divide-y divide-line border-y border-line">
            {faqs.map((faq, index) => {
              const isOpen = open === index

              return (
                <Reveal key={faq.question} delay={0.05 * index}>
                  <div>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="text-lg font-medium tracking-[-0.02em]">
                        {faq.question}
                      </span>
                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen
                            ? 'rotate-45 border-clay-500 bg-clay-500 text-white'
                            : 'border-line text-ink-faint'
                        }`}
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-xl pr-12 pb-6 leading-relaxed text-ink-soft">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
