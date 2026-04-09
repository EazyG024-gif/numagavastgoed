import Link from 'next/link'
import PageHero  from '@/components/sections/PageHero'
import CTABanner from '@/components/sections/CTABanner'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Vastgoedbeheer Nijmegen',
  description:
    'Professioneel vastgoedbeheer in Nijmegen door Numaga Vastgoed. Volledig administratief en technisch beheer op maat — voor woningen, appartementen en commercieel vastgoed.',
}

const adminServices = [
  'Huurincasso en huuradministratie',
  'Huurindexering en -aanpassing',
  'Huurderscorrespondentie',
  'Opstellen en verlengen van huurcontracten',
  'Regeling makelaarsprovisies',
  'Vaststellen huurprijzen',
  'Werving nieuwe huurders bij leegstand',
  'Inspecties bij huurderswisselingen',
]

const techServices = [
  'Coördinatie dagelijks onderhoud',
  '24-uurs storings- en spoedservice',
  'Begeleiding aannemers en leveranciers',
  'Afhandeling schadeclaims en verzekeringen',
  'Beoordeling offertes en kwaliteitscontrole',
  'Begeleiding renovaties en verbouwingen',
]

const packages = [
  {
    name:  'Administratief',
    price: 'Op aanvraag',
    desc:  'Volledig administratief beheer van uw vastgoed. Ideaal als u zelf de technische zaken beheert.',
    features: [
      'Huurincasso & administratie',
      'Huurcontracten & indexering',
      'Huurderscorrespondentie',
      'Rapportage & overzichten',
    ],
    highlight: false,
  },
  {
    name:  'Volledig beheer',
    price: 'Op aanvraag',
    desc:  'Totale ontzorging — zowel administratief als technisch. U hoeft niets zelf te regelen.',
    features: [
      'Alles van het administratief pakket',
      '24/7 storingsservice',
      'Technisch onderhoud & planning',
      'Renovatiebegeleiding',
      'Verzekeringsclaims',
      'Periodieke inspectierapporten',
    ],
    highlight: true,
  },
  {
    name:  'Maatwerk',
    price: 'Op aanvraag',
    desc:  'Samenstelling op maat voor portefeuilles of specifieke wensen. We bespreken precies wat u nodig heeft.',
    features: [
      'Volledig op uw situatie afgestemd',
      'Geschikt voor meerdere objecten',
      'Vaste contactpersoon',
      'Periodiek strategisch overleg',
    ],
    highlight: false,
  },
]

export default function VastgoedbeheerPage() {
  return (
    <>
      <PageHero
        label="Vastgoedbeheer"
        title="Uw vastgoed, professioneel"
        titleAccent="beheerd"
        subtitle="Volledig ontzorgd vastgoedbeheer in Nijmegen en omgeving. Van huurincasso en dagelijks onderhoud tot 24/7 storingsdienst — op maat samengesteld voor uw portfolio."
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/contact" className="btn-primary">
            Vrijblijvend kennismakingsgesprek
          </Link>
          <a href="tel:0243605505" className="btn-outline">
            Bel ons direct
          </a>
        </div>
      </PageHero>

      {/* Services overview */}
      <section className="py-24 lg:py-32 bg-cream-100" aria-label="Beheersdiensten">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-2xl mb-16">
            <span className="section-label">Wat wij doen</span>
            <h2 className="heading-xl mb-5">Administratief & technisch beheer</h2>
            <div className="divider-gold" />
            <p className="body-lg">
              Numaga biedt een breed pakket aan beheerdiensten — zowel administratief als technisch.
              U bepaalt de scope, wij zorgen voor de uitvoering.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Admin */}
            <AnimatedSection variant="fadeLeft">
              <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-card h-full">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3.5 rounded-2xl bg-gold-500 text-white shadow-gold">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-navy-700">Administratief beheer</h3>
                    <p className="text-sm text-navy-700/55 mt-0.5">Financieel & juridisch</p>
                  </div>
                </div>
                <ul className="flex flex-col gap-3">
                  {adminServices.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-navy-700/70">
                      <svg className="w-4 h-4 text-gold-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            {/* Technical */}
            <AnimatedSection variant="fadeRight">
              <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-card h-full">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3.5 rounded-2xl bg-navy-700 text-white shadow-navy">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                      />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-navy-700">Technisch beheer</h3>
                    <p className="text-sm text-navy-700/55 mt-0.5">Onderhoud & storingen</p>
                  </div>
                </div>
                <ul className="flex flex-col gap-3">
                  {techServices.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-navy-700/70">
                      <svg className="w-4 h-4 text-navy-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24 lg:py-32 bg-white" aria-label="Beheerpackages">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-label">Onze pakketten</span>
            <h2 className="heading-xl mb-5">Beheer op maat</h2>
            <div className="divider-gold mx-auto" />
            <p className="body-lg">
              Of u nu één woning heeft of een complete portefeuille — wij bieden een passend
              pakket voor elke situatie. Tarieven op aanvraag.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <StaggerItem key={pkg.name}>
                <div
                  className={`
                    relative rounded-3xl p-8 flex flex-col h-full border transition-all duration-300
                    ${pkg.highlight
                      ? 'bg-navy-700 text-white border-navy-700 shadow-navy hover:shadow-[0_20px_60px_rgba(27,43,75,0.35)]'
                      : 'bg-cream-100 border-navy-700/10 shadow-card hover:shadow-card-lg'
                    }
                    hover:-translate-y-1
                  `}
                >
                  {pkg.highlight && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="bg-gold-500 text-navy-900 text-xs font-semibold px-4 py-1.5 rounded-full shadow-gold">
                        Meest gekozen
                      </span>
                    </div>
                  )}

                  <h3 className={`font-serif text-2xl font-bold mb-2 ${pkg.highlight ? 'text-white' : 'text-navy-700'}`}>
                    {pkg.name}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-8 ${pkg.highlight ? 'text-white/65' : 'text-navy-700/60'}`}>
                    {pkg.desc}
                  </p>

                  <ul className="flex flex-col gap-3 flex-1 mb-8">
                    {pkg.features.map((feat) => (
                      <li key={feat} className={`flex items-center gap-3 text-sm ${pkg.highlight ? 'text-white/80' : 'text-navy-700/70'}`}>
                        <svg
                          className={`w-4 h-4 shrink-0 ${pkg.highlight ? 'text-gold-400' : 'text-gold-500'}`}
                          fill="none" stroke="currentColor" viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`
                      btn w-full justify-center
                      ${pkg.highlight ? 'bg-gold-500 text-white hover:bg-gold-400' : 'border-2 border-navy-700 text-navy-700 hover:bg-navy-700 hover:text-white'}
                    `}
                  >
                    Offerte aanvragen
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTABanner
        title="Uw vastgoed professioneel laten beheren?"
        subtitle="Vraag een vrijblijvend kennismakingsgesprek aan. Wij analyseren uw situatie en presenteren een aanpak op maat."
        cta="Kennismakingsgesprek aanvragen"
      />
    </>
  )
}
