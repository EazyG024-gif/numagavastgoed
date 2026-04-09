import Link from 'next/link'
import { ReactNode } from 'react'
import { clsx } from 'clsx'

type Variant = 'primary' | 'secondary' | 'outline' | 'outline-crimson' | 'ghost'
type Size    = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: ReactNode
  variant?:  Variant
  size?:     Size
  href?:     string
  external?: boolean
  onClick?:  () => void
  className?: string
  type?:     'button' | 'submit' | 'reset'
  disabled?: boolean
  icon?:     ReactNode
  iconPosition?: 'left' | 'right'
}

const variantStyles: Record<Variant, string> = {
  primary:      'bg-gold-500 text-white hover:bg-gold-600 hover:shadow-gold active:scale-[0.98]',
  secondary:    'bg-crimson-700 text-white hover:bg-crimson-800 hover:shadow-crimson active:scale-[0.98]',
  outline:      'border-2 border-white text-white hover:bg-white hover:text-dark-700 active:scale-[0.98]',
  'outline-crimson': 'border-2 border-dark-700 text-dark-700 hover:bg-crimson-700 hover:text-white active:scale-[0.98]',
  ghost:        'text-dark-700 hover:bg-dark-700/5 active:scale-[0.98]',
}

const sizeStyles: Record<Size, string> = {
  sm: 'text-xs px-5 py-2.5',
  md: 'text-sm px-7 py-3.5',
  lg: 'text-base px-9 py-4',
}

const ArrowIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
)

export default function Button({
  children,
  variant = 'primary',
  size    = 'md',
  href,
  external = false,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
  icon,
  iconPosition = 'right',
}: ButtonProps) {
  const baseClass = clsx(
    'inline-flex items-center justify-center gap-2 font-sans font-semibold tracking-wide',
    'rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2',
    'focus-visible:ring-gold-500 focus-visible:ring-offset-2 cursor-pointer',
    variantStyles[variant],
    sizeStyles[size],
    disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
    className
  )

  const content = (
    <>
      {icon && iconPosition === 'left'  && icon}
      {children}
      {icon && iconPosition === 'right' && icon}
    </>
  )

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={baseClass}>
          {content}
        </a>
      )
    }
    return (
      <Link href={href} className={baseClass}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClass}>
      {content}
    </button>
  )
}
