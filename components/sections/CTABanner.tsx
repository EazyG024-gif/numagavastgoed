import Link from 'next/link'
import AnimatedSection from '@/components/ui/AnimatedSection'

interface CTABannerProps {
  title?:    string
  subtitle?: string
  cta?:      string
  ctaHref?:  string
  phone?:    boolean
}

export default function CTABanner({
  title    = 'Klaar om de volgende stap te zetten?',
  subtitle = 'Neem vandaag nog contact op voor een vrijblijvend adviesgesprek. Wij zijn maandag tot vrijdag bereikbaar van 09:00 tot 17:00 uur.',
  cta      = 'Gratis adviesgesprek aanvragen',
  ctaHref  = '/contact',
  phone    = true,
}: CTABannerProps) {
  return (
    <section className="py-20 lg:py-28 bg-navy-gradient relative overflow-hidden" aria-label="Call to action">
      {/* Decorative elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-navy-500/20 blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-gold-400/60" />
            <span className="text-gold-400 text-xs font-sans font-semibold tracking-widest uppercase">
              Geen verplichtingen
            </span>
            <span className="w-8 h-px bg-gold-400/60" />
          </div>

          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            {title}
          </h2>
          <p className="text-white/65 text-lg font-sans leading-relaxed mb-10 max-w-xl mx-auto">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={ctaHref} className="btn-primary text-base px-9 py-4 w-full sm:w-auto">
              {cta}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            {phone && (
              <a
                href="tel:0243605505"
                className="btn-outline text-base px-9 py-4 w-full sm:w-auto"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                024 – 3605505
              </a>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
