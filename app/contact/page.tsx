import ContactSection from '@/components/sections/ContactSection'
import PageHero from '@/components/sections/PageHero'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Neem contact op met Numaga Vastgoed in Nijmegen. Bereikbaar op werkdagen van 09:00 tot 17:00. Bel 024-3605505 of stuur een e-mail naar info@numagavastgoed.nl.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Neem contact op"
        titleAccent="met Numaga"
        subtitle="Heeft u een vraag, wilt u een afspraak maken of wilt u meer weten over onze diensten? Wij helpen u graag verder — altijd persoonlijk en zonder verplichtingen."
      />
      <ContactSection />

      {/* Map placeholder */}
      <section className="bg-cream-200 h-80 relative overflow-hidden" aria-label="Locatie kaart">
        {/*
          TODO: Voeg hier een Google Maps embed in of gebruik een kaartcomponent.
          Embed code: https://maps.google.com/maps?q=Groesbeekseweg+2+6524DA+Nijmegen&output=embed
          Of gebruik: <iframe src="https://maps.google.com/maps?q=...&output=embed" className="w-full h-full border-0" />
        */}
        <div className="absolute inset-0 flex items-center justify-center bg-navy-700/10">
          <div className="text-center">
            <svg className="w-12 h-12 text-navy-700/30 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="text-navy-700/50 text-sm font-sans">
              Groesbeekseweg 2, 6524 DA Nijmegen
            </p>
            <a
              href="https://maps.google.com/?q=Groesbeekseweg+2+6524DA+Nijmegen"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 text-gold-600 text-sm font-semibold hover:text-gold-700 transition-colors"
            >
              Bekijk op Google Maps
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
