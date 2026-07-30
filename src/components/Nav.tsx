import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Button from './ui/Button'

const links = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Pricing', href: '#pricing' },
]

function Wordmark() {
  return (
    <a href="#top" className="flex items-center gap-2.5">
      <span className="grid size-8 place-items-center rounded-[0.6rem] bg-ink">
        <svg viewBox="0 0 32 32" className="size-5">
          <path
            d="M16 6.5 26 12v8L16 25.5 6 20v-8L16 6.5Z"
            fill="none"
            stroke="#f7f4ef"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M6 12l10 5.5L26 12M16 17.5v8"
            fill="none"
            stroke="#c4713f"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-[1.05rem] font-semibold tracking-[-0.02em]">sthetic</span>
    </a>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? 'border-b border-line/70 bg-paper/80 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <nav className="shell flex h-18 items-center justify-between">
          <Wordmark />

          <div className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm text-ink-soft transition-colors duration-200 hover:bg-white/70 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <Button href="#" variant="ghost" className="px-3">
              Sign in
            </Button>
            <Button href="#cta">
              Start planning
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
          </div>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-full border border-line bg-white/70 md:hidden"
          >
            {open ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mx-4 mt-2 rounded-3xl border border-line bg-paper/95 p-4 shadow-xl shadow-ink/5 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-[0.95rem] text-ink-soft transition-colors hover:bg-white hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
              <Button href="#cta" className="mt-3 w-full" size="lg" onClick={() => setOpen(false)}>
                Start planning
                <ArrowUpRight className="size-4" />
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
