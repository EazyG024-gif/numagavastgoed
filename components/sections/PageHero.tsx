import { ReactNode } from 'react'

interface PageHeroProps {
  label:    string
  title:    string
  titleAccent?: string
  subtitle: string
  children?: ReactNode
}

export default function PageHero({ label, title, titleAccent, subtitle, children }: PageHeroProps) {
  return (
    <section className="relative bg-navy-gradient pt-40 pb-20 lg:pt-48 lg:pb-28 overflow-hidden">
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />
      {/* Decorative glow */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-gold-500/8 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-navy-500/30 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-gold-400/60" />
            <span className="text-gold-400 text-xs font-sans font-semibold tracking-widest uppercase">
              {label}
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
            {title}
            {titleAccent && (
              <>
                <br />
                <em className="text-gold-400 not-italic">{titleAccent}</em>
              </>
            )}
          </h1>
          <p className="mt-5 text-white/65 text-xl leading-relaxed font-sans max-w-xl">
            {subtitle}
          </p>
          {children && (
            <div className="mt-8">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
