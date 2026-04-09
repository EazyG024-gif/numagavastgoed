import PageHero from '@/components/sections/PageHero'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacybeleid',
  description: 'Lees het privacybeleid van Numaga Vastgoed. Wij gaan zorgvuldig om met uw persoonsgegevens.',
}

export default function PrivacybeleidPage() {
  return (
    <>
      <PageHero
        label="Juridisch"
        title="Privacybeleid"
        subtitle="Numaga Vastgoed hecht grote waarde aan de bescherming van uw persoonsgegevens. In dit beleid leggen wij uit hoe wij daarmee omgaan."
      />

      <section className="py-20 lg:py-28 bg-cream-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-navy max-w-none">
            <div className="bg-white rounded-3xl shadow-card p-8 lg:p-12">
              <div className="flex items-center gap-3 mb-8 pb-8 border-b border-navy-700/10">
                <div className="p-2.5 rounded-xl bg-gold-500/10 text-gold-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <p className="text-xs font-sans text-navy-700/50 uppercase tracking-widest font-semibold">
                  Laatste update: 17 juli 2024
                </p>
              </div>

              <section className="mb-10">
                <h2 className="font-serif text-2xl font-bold text-navy-700 mb-4">Verwerkingsverantwoordelijke</h2>
                <p className="text-navy-700/70 text-sm leading-relaxed">
                  Numaga Vastgoed is de verwerkingsverantwoordelijke voor de persoonsgegevens die worden
                  verzameld via onze diensten, website en sociale mediakanalen.
                </p>
                <div className="mt-4 p-4 bg-cream-100 rounded-xl text-sm text-navy-700/70 space-y-1">
                  <p><strong className="text-navy-700">Numaga Vastgoed</strong></p>
                  <p>Groesbeekseweg 2, 6524 DA Nijmegen</p>
                  <p>KVK: 56565097 · BTW: NLO01876967B17</p>
                  <p>
                    <a href="tel:+31243605505" className="text-gold-600 hover:text-gold-700">+31 24 3605505</a>
                    {' · '}
                    <a href="mailto:info@numagavastgoed.nl" className="text-gold-600 hover:text-gold-700">
                      info@numagavastgoed.nl
                    </a>
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="font-serif text-2xl font-bold text-navy-700 mb-4">Welke gegevens verwerken wij?</h2>
                <p className="text-navy-700/70 text-sm leading-relaxed mb-3">
                  Numaga Vastgoed verwerkt de volgende persoonsgegevens:
                </p>
                <ul className="space-y-2 text-sm text-navy-700/70">
                  {[
                    'Naam (voor- en achternaam)',
                    'Geslacht, geboortedatum en geboorteplaats',
                    'Nationaliteit en adresgegevens',
                    'Telefoonnummer en e-mailadres',
                    'Factuurnummer',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-10">
                <h2 className="font-serif text-2xl font-bold text-navy-700 mb-4">Doel van de verwerking</h2>
                <p className="text-navy-700/70 text-sm leading-relaxed mb-3">
                  Wij verwerken uw gegevens voor de volgende doeleinden:
                </p>
                <ul className="space-y-2 text-sm text-navy-700/70">
                  {[
                    'Het uitvoeren van een overeenkomst of contract',
                    'Facturatie en dienstverlening',
                    'Updates over producten en diensten',
                    'Verzending van onze nieuwsbrief',
                    'Communicatie en klantcontact',
                    'Naleving van wettelijke verplichtingen',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-10">
                <h2 className="font-serif text-2xl font-bold text-navy-700 mb-4">Rechtsgrondslag</h2>
                <p className="text-navy-700/70 text-sm leading-relaxed">
                  Wij verwerken uw gegevens op basis van uw toestemming, de uitvoering van een overeenkomst,
                  een wettelijke verplichting of een gerechtvaardigd belang van Numaga Vastgoed.
                </p>
              </section>

              <section className="mb-10">
                <h2 className="font-serif text-2xl font-bold text-navy-700 mb-4">Delen met derden</h2>
                <p className="text-navy-700/70 text-sm leading-relaxed">
                  Numaga Vastgoed deelt uw gegevens alleen met derden voor zover dit noodzakelijk is voor de
                  dienstverlening. Wij verkopen uw gegevens nooit aan derden. Gegevens worden alleen verstrekt
                  indien wettelijk verplicht of ter voorkoming van fraude.
                </p>
              </section>

              <section className="mb-10">
                <h2 className="font-serif text-2xl font-bold text-navy-700 mb-4">Beveiliging</h2>
                <p className="text-navy-700/70 text-sm leading-relaxed">
                  Wij nemen passende technische en organisatorische maatregelen om uw persoonsgegevens te
                  beschermen tegen ongeautoriseerde toegang, verlies of misbruik.
                </p>
              </section>

              <section className="mb-10">
                <h2 className="font-serif text-2xl font-bold text-navy-700 mb-4">Uw rechten</h2>
                <p className="text-navy-700/70 text-sm leading-relaxed mb-3">
                  U heeft het recht op inzage, correctie, verwijdering en overdraagbaarheid van uw gegevens.
                  U kunt bezwaar maken tegen marketingcommunicatie door een e-mail te sturen naar:
                </p>
                <a
                  href="mailto:info@numagavastgoed.nl"
                  className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-700 font-semibold text-sm transition-colors"
                >
                  info@numagavastgoed.nl
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </a>
              </section>

              <div className="pt-8 border-t border-navy-700/10 text-xs text-navy-700/40 font-sans">
                Numaga Vastgoed · Groesbeekseweg 2, 6524 DA Nijmegen · KVK: 56565097
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
