import Link from 'next/link'

const serviceLinks = [
  { href: '/verhuur',        label: 'Woning verhuren' },
  { href: '/aanhuur',        label: 'Woning huren' },
  { href: '/vastgoedbeheer', label: 'Vastgoedbeheer' },
  { href: '/contact',        label: 'Gratis adviesgesprek' },
]

const infoLinks = [
  { href: '/',               label: 'Home' },
  { href: '/contact',        label: 'Contact' },
  { href: '/privacybeleid',  label: 'Privacybeleid' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-900 text-white">
      {/* Top CTA strip */}
      <div className="bg-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-serif text-lg font-semibold text-navy-900">
            Klaar om de volgende stap te zetten?
          </p>
          <Link
            href="/contact"
            className="btn bg-navy-900 text-white hover:bg-navy-800 active:scale-[0.98] text-sm shrink-0"
          >
            Neem contact op
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* TODO: Replace with actual logo image */}
            <div className="mb-5">
              <span className="font-serif text-3xl font-bold text-white tracking-tight">NUMAGA</span>
              <div className="text-[10px] font-semibold text-gold-400 tracking-widest uppercase mt-0.5">
                ontwikkeling en beheer
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Numaga Vastgoed is uw vertrouwde vastgoedpartner in Nijmegen. Met jarenlange ervaring
              in verhuur, aanhuur en vastgoedbeheer staan wij garant voor persoonlijk en professioneel advies.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <a
                href="tel:0243605505"
                className="flex items-center gap-3 text-white/70 hover:text-gold-400 transition-colors text-sm group"
              >
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 group-hover:bg-gold-500/15 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </span>
                024 – 3605505
              </a>
              <a
                href="mailto:info@numagavastgoed.nl"
                className="flex items-center gap-3 text-white/70 hover:text-gold-400 transition-colors text-sm group"
              >
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 group-hover:bg-gold-500/15 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </span>
                info@numagavastgoed.nl
              </a>
              <a
                href="https://maps.google.com/?q=Groesbeekseweg+2+6524DA+Nijmegen"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/70 hover:text-gold-400 transition-colors text-sm group"
              >
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 group-hover:bg-gold-500/15 transition-colors shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </span>
                <span>Groesbeekseweg 2<br />6524 DA, Nijmegen</span>
              </a>
            </div>
          </div>

          {/* Services column */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-gold-400 mb-5">
              Diensten
            </h3>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-gold-500/40 group-hover:w-5 group-hover:bg-gold-400 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info column */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-gold-400 mb-5">
              Informatie
            </h3>
            <ul className="flex flex-col gap-3">
              {infoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-gold-500/40 group-hover:w-5 group-hover:bg-gold-400 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-white/50 text-xs font-sans leading-relaxed">
                <strong className="text-white/70">Openingstijden</strong><br />
                Maandag – Vrijdag<br />
                09:00 – 17:00 uur<br />
                <span className="text-gold-400/80">Op afspraak</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs font-sans">
            © 2019 – {year} Numaga Vastgoed · KVK: 56565097 · BTW: NLO01876967B17
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacybeleid" className="text-white/40 hover:text-white/70 text-xs transition-colors">
              Privacybeleid
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
