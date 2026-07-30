import { Github, Instagram, Linkedin, Youtube } from 'lucide-react'

const columns = [
  {
    title: 'Product',
    links: ['3D editor', 'Furniture catalogue', 'Daylight studio', 'Walkthrough links', 'Changelog'],
  },
  {
    title: 'Use cases',
    links: ['Small apartments', 'New builds', 'Rentals', 'Designers', 'Retail showrooms'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Press kit', 'Contact', 'Status'],
  },
]

const socials = [
  { icon: Instagram, label: 'Instagram' },
  { icon: Youtube, label: 'YouTube' },
  { icon: Github, label: 'GitHub' },
  { icon: Linkedin, label: 'LinkedIn' },
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper-dim/50">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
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
            </div>

            <p className="mt-5 max-w-xs leading-relaxed text-ink-soft">
              A 3D room planner for people who would rather measure twice than move a wardrobe
              twice.
            </p>

            <div className="mt-7 flex gap-2">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-full border border-line text-ink-faint transition-colors duration-300 hover:border-ink hover:text-ink"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[0.6875rem] font-medium tracking-[0.14em] text-ink-faint uppercase">
                {column.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[0.95rem] text-ink-soft transition-colors duration-200 hover:text-ink"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Sthetic. Built for rooms that deserve better.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-ink">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-ink">
              Terms
            </a>
            <a href="#" className="transition-colors hover:text-ink">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
