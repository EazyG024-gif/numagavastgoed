import Link from 'next/link'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const services = [
  {
    number: '01',
    title:  'Woning Verhuren',
    slug:   '/verhuur',
    color:  'bg-gold-500',
    textColor: 'text-gold-500',
    borderHover: 'hover:border-gold-400/40',
    desc: `Wilt u uw woning of appartement verhuren? Numaga begeleidt het volledige
           verhuurproces — van professionele presentatie en screening tot contractopmaak
           en oplevering. U ontvangt maximaal rendement zonder de bijbehorende zorgen.`,
    features: [
      'Professionele fotografie & presentatie',
      'Grondige huurderscreening',
      'Nationale én internationale advertentie',
      'Opstellen huurcontract & oplevering',
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
        />
      </svg>
    ),
  },
  {
    number: '02',
    title:  'Woning Huren',
    slug:   '/aanhuur',
    color:  'bg-navy-700',
    textColor: 'text-navy-700',
    borderHover: 'hover:border-navy-300/40',
    desc: `De woningmarkt in Nijmegen is krap. Met Numaga als partner staat u er niet alleen
           voor. Wij kennen de markt door en door, begeleiden u van wenslijst tot sleuteloverdracht
           en staan u ook na intrek volledig bij.`,
    features: [
      'Persoonlijk wensenprofiel opstellen',
      'Actief zoeken in ons netwerk',
      'Onderhandeling & contractbegeleiding',
      'Volledige nazorg na intrek',
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    ),
  },
  {
    number: '03',
    title:  'Vastgoedbeheer',
    slug:   '/vastgoedbeheer',
    color:  'bg-cream-300',
    textColor: 'text-navy-600',
    borderHover: 'hover:border-cream-300/80',
    desc: `Volledig administratief en technisch beheer van uw vastgoed — op maat samengesteld.
           Van huurincasso en jaarlijkse indexering tot 24/7 storingsdienst en renovatie­begeleiding.
           U behoudt het rendement, wij nemen de verantwoordelijkheid.`,
    features: [
      'Administratief beheer & huurincasso',
      'Technisch beheer & onderhoud',
      '24/7 storingsservice',
      'Renovatie- & verkoopbegeleiding',
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
        />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section className="py-24 lg:py-32 bg-cream-100" id="diensten" aria-label="Onze diensten">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <AnimatedSection className="max-w-2xl mb-16 lg:mb-20">
          <span className="section-label">Onze diensten</span>
          <h2 className="heading-xl mb-5">
            Alles onder één dak
          </h2>
          <div className="divider-gold" />
          <p className="body-lg">
            Of u nu verhuurt, huurt of uw vastgoed wil laten beheren — Numaga biedt een
            compleet pakket van diensten, afgestemd op uw specifieke situatie.
          </p>
        </AnimatedSection>

        {/* Service cards */}
        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <article
                className={`
                  group bg-white rounded-3xl p-8 lg:p-10 border border-transparent
                  ${service.borderHover}
                  shadow-card hover:shadow-card-lg transition-all duration-400
                  hover:-translate-y-1 flex flex-col h-full
                `}
              >
                {/* Number + Icon */}
                <div className="flex items-start justify-between mb-8">
                  <span className="font-serif text-5xl font-bold text-navy-700/8 select-none leading-none">
                    {service.number}
                  </span>
                  <div className={`p-3.5 rounded-2xl ${service.color} text-white shadow-md`}>
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className="heading-sm mb-4 group-hover:text-gold-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="body-md flex-1 mb-8">
                  {service.desc}
                </p>

                {/* Feature list */}
                <ul className="flex flex-col gap-2.5 mb-8">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3 text-sm text-navy-700/70">
                      <svg className={`w-4 h-4 shrink-0 ${service.textColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={service.slug}
                  className={`
                    inline-flex items-center gap-2 text-sm font-sans font-semibold
                    ${service.textColor} group-hover:gap-3 transition-all duration-200
                  `}
                >
                  Meer informatie
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
