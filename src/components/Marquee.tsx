const names = [
  'Northwood Studio',
  'Casa Lumen',
  'Hutte & Co.',
  'Terra Interiors',
  'Rowe Architects',
  'Studio Månsson',
  'Palma Living',
]

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {names.map((name) => (
        <span
          key={name}
          className="flex shrink-0 items-center gap-8 px-8 text-lg font-medium tracking-[-0.02em] whitespace-nowrap text-ink-faint"
        >
          {name}
          <span className="size-1 rounded-full bg-line" />
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <section className="border-y border-line bg-paper-dim/40 py-8">
      <p className="shell text-center text-[0.6875rem] tracking-[0.18em] text-ink-faint uppercase">
        Trusted by studios and stubborn homeowners
      </p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="animate-marquee flex w-max">
          <Row />
          <Row />
        </div>
      </div>
    </section>
  )
}
