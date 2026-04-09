import Link from 'next/link'
import PageHero  from '@/components/sections/PageHero'
import CTABanner from '@/components/sections/CTABanner'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Woning Verhuren Nijmegen',
  description:
    'Wilt u uw woning of appartement verhuren in Nijmegen? Numaga Vastgoed verzorgt het volledige verhuurproces professioneel en zorgeloos — van presentatie tot sleuteloverdracht.',
}

const verhuurSteps = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
    ),
    title: 'Waardebepaling & advies',
    desc:  'We bezoeken uw woning voor een gratis, vrijblijvende waardebepaling en adviesgesprek over de beste verhuurstrategie.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Professionele presentatie',
    desc:  'Wij verzorgen professionele fotografie, een aantrekkelijke woningbeschrijving en adverteren nationaal en internationaal.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    ),
    title: 'Huurderscreening',
    desc:  'Grondige screening van kandidaat-huurders: identiteitscontrole, inkomensverificatie en referentiecheck bij vorige verhuurders.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
    title: 'Contractopmaak',
    desc:  'Opstellen van een juridisch correct huurcontract, inclusief eventuele bijlagen, huisregels en inventarislijst.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
        />
      </svg>
    ),
    title: 'Sleuteloverdracht',
    desc:  'Begeleiding bij de in- en uitcheckinspectie en officiële sleuteloverdracht. Volledig gedocumenteerd.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    ),
    title: 'Doorlopend beheer (optioneel)',
    desc:  'Na verhuur kunt u kiezen voor doorlopend vastgoedbeheer — volledig ontzorgd voor een vast maandbedrag.',
  },
]

const screeningDocs = {
  particulier: [
    'Geldig legitimatiebewijs (kopie)',
    'Werkgeversverklaring of arbeidscontract',
    'Recente salarisstrook',
    'Verklaring bij zelfstandigen: 3 jaar jaaropgaven',
  ],
  zakelijk: [
    'KvK-uittreksel',
    'Geldig legitimatiebewijs tekenbevoegde',
    'Legitimatiebewijs betrokken medewerker',
    'Referentie vorige verhuurder (indien van toepassing)',
  ],
}

export default function VerhuurPage() {
  return (
    <>
      <PageHero
        label="Verhuur"
        title="Uw woning verhuren"
        titleAccent="zonder zorgen"
        subtitle="Numaga Vastgoed begeleidt u van A tot Z. Van waardebepaling en presentatie tot huurderscreening en contractopmaak — wij zorgen voor maximaal rendement met minimale inspanning."
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/contact" className="btn-primary">
            Gratis waardebepaling aanvragen
          </Link>
          <a href="tel:0243605505" className="btn-outline">
            Bel ons direct
          </a>
        </div>
      </PageHero>

      {/* Service steps */}
      <section className="py-24 lg:py-32 bg-cream-100" aria-label="Onze verhuurstappen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-2xl mb-16">
            <span className="section-label">Ons verhuurproces</span>
            <h2 className="heading-xl mb-5">Van aanmelding tot oplevering</h2>
            <div className="divider-gold" />
            <p className="body-lg">
              Wij nemen het gehele verhuurproces over. U wordt op elk moment op de hoogte
              gehouden, zonder dat u zelf hoeft te handelen.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {verhuurSteps.map((step, i) => (
              <StaggerItem key={step.title}>
                <div className="bg-white rounded-2xl p-7 shadow-card hover:shadow-card-lg hover:-translate-y-0.5 transition-all duration-300 group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 rounded-xl bg-gold-500/10 text-gold-600 shrink-0 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
                      {step.icon}
                    </div>
                    <span className="font-serif text-4xl font-bold text-navy-700/6 leading-none select-none pt-1">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-navy-700 mb-2 group-hover:text-gold-600 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-navy-700/65 leading-relaxed">{step.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Screening requirements */}
      <section className="py-20 lg:py-24 bg-white" aria-label="Screeningseisen huurders">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-2xl mb-14">
            <span className="section-label">Huurderscreening</span>
            <h2 className="heading-lg mb-4">Wij selecteren zorgvuldig voor u</h2>
            <p className="body-md">
              Een betrouwbare huurder is het fundament van een succesvolle verhuurrelatie.
              Hieronder vindt u welke documenten wij opvragen bij kandidaat-huurders.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Particulieren */}
            <AnimatedSection variant="fadeLeft">
              <div className="bg-cream-100 rounded-2xl p-8 border border-navy-700/8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-gold-500/15 text-gold-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy-700">Particulieren</h3>
                </div>
                <ul className="flex flex-col gap-3">
                  {screeningDocs.particulier.map((doc) => (
                    <li key={doc} className="flex items-center gap-3 text-sm text-navy-700/70">
                      <svg className="w-4 h-4 text-gold-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            {/* Zakelijk */}
            <AnimatedSection variant="fadeRight">
              <div className="bg-cream-100 rounded-2xl p-8 border border-navy-700/8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-navy-700/10 text-navy-700">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy-700">Zakelijke huurders</h3>
                </div>
                <ul className="flex flex-col gap-3">
                  {screeningDocs.zakelijk.map((doc) => (
                    <li key={doc} className="flex items-center gap-3 text-sm text-navy-700/70">
                      <svg className="w-4 h-4 text-navy-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <CTABanner
        title="Uw woning verhuren?"
        subtitle="Vraag vandaag nog een gratis, vrijblijvende waardebepaling aan. Wij komen bij u langs en geven u direct concreet advies."
        cta="Gratis waardebepaling aanvragen"
      />
    </>
  )
}
