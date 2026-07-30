import type { ComponentPropsWithoutRef, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

type ButtonProps = ComponentPropsWithoutRef<'a'> & {
  children: ReactNode
  variant?: Variant
  size?: Size
}

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-500'

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-paper hover:bg-clay-600 hover:shadow-[0_14px_34px_-14px_rgba(169,92,47,0.7)]',
  secondary:
    'border border-line bg-white/70 text-ink backdrop-blur hover:border-ink/25 hover:bg-white',
  ghost: 'text-ink-soft hover:text-ink',
}

const sizes: Record<Size, string> = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-[0.95rem]',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href = '#',
  ...rest
}: ButtonProps) {
  return (
    <a href={href} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </a>
  )
}
