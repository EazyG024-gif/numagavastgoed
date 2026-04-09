import Link from 'next/link'
import PageHero  from '@/components/sections/PageHero'
import CTABanner from '@/components/sections/CTABanner'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Woning Huren Nijmegen',
  description:
    'Op zoek naar een woning huren in Nijmegen? Numaga Vastgoed helpt u persoonlijk bij uw woningzoektocht. Van wenslijst tot sleuteloverdracht en nazorg.',
}

const services = [
  {
    number: '01',
    title:  'Persoonlijk wensenprofiel',
    desc:   'We starten met een uitgebreid gesprek om uw wensen, budget en eisen scherp in kaart te brengen. Zo weten we precies wat wij voor u moeten zoeken.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    ),
  },
  {
    number: '02',
    title:  'Marktkennis & zoeknetwerk',
    desc:   'Dankzij onze jarenlange aanwezigheid in Nijmegen en ons brede netwerk vinden we woningen die niet altijd openbaar worden aangeboden.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
        />
      </svg>
    ),
  },
  {
    number: '03',
    title:  'Begeleiding & onderhandeling',
    desc:   'Wij begeleiden bezichtigingen, voeren onderhandelingen over huurprijs en voorwaarden, en zorgen voor een waterdicht huurcontract.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
        />
      </svg>
    ),
  },
  {
    number: '04',
    title:  'Volledige nazorg',
    desc:   'Ook nadat u bent ingetrokken, staan wij voor u klaar. Bij eventuele vragen of geschillen met de verhuurder zijn wij uw eerste aanspreekpunt.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
  },
]

const usps = [
  'Transparant over beschikbaar aanbod en kosten',
  'Snel en bereikbaar — wij reageren binnen één werkdag',
  'Geen onverwachte kosten of verborgen tarieven',
  'Internationaal huren? Wij spreken ook Engels',
  'Uitgebreid netwerk in Nijmegen en omgeving',
  'Juridische zekerheid bij elk contract',
]

export default function AanhuurPage() {
  return (
    <>
      <PageHero
        label="Aanhuur"
        title="Uw ideale woning vinden"
        titleAccent="in Nijmegen"
        subtitle="De woningmarkt in Nijmegen is krap. Met Numaga als uw persoonlijke huurbegeleider staat u er niet alleen voor — van wenslijst tot de sleutel in uw hand."
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/contact" className="btn-primary">
            Aanmelden als woningzoekende
          </Link>
          <a href="tel:0243605505" className="btn-outline">
            Bel ons direct
          </a>
        </div>
      </PageHero>

      {/* Intro */}
      <section className="py-20 lg:py-28 bg-white" aria-label="Over aanhuur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection variant="fadeLeft">
              <span className="section-label">Huren in Nijmegen</span>
              <h2 className="heading-xl mb-5">
                De markt is krap.<br />
                <span className="text-gold-500">Wij kennen de weg.</span>
              </h2>
              <div className="divider-gold" />
              <p className="body-lg mb-4">
                Een passende huurwoning vinden in Nijmegen is niet eenvoudig. De vraag overtreft
                het aanbod — en dan ook nog eens de juiste woning, op de juiste locatie,
                voor de juiste prijs.
              </p>
              <p className="body-md mb-8">
                Numaga Vastgoed staat aan uw zijde gedurende het gehele proces. We zijn transparant,
                toegankelijk en snel. U weet altijd waar u aan toe bent en welke stappen er volgen.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {usps.map((usp) => (
                  <li key={usp} className="flex items-center gap-3 text-sm text-navy-700/70">
                    <svg className="w-4 h-4 text-gold-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {usp}
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection variant="fadeRight">
              {/*
                TODO: Vervang dit door een afbeelding van een woning of sfeervolle buurtfoto Nijmegen.
                Aanbevolen: /public/images/nijmegen-woning.jpg (800×600px)
              */}
              <div className="relative bg-navy-gradient rounded-3xl aspect-[4/3] overflow-hidden">
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <svg className="w-16 h-16 text-gold-400/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <p className="text-white/40 text-sm">TODO: Sfeervolle afbeelding Nijmegen</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 lg:py-32 bg-cream-100" aria-label="Onze aanhuurstappen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-2xl mb-16">
            <span className="section-label">Werkwijze</span>
            <h2 className="heading-xl mb-5">Zo begeleidt Numaga u</h2>
            <div className="divider-gold" />
            <p className="body-lg">
              Een persoonlijke begeleiding van vier stappen die u zeker stelt van de juiste woning
              en een correct contract.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => (
              <StaggerItem key={service.title}>
                <div className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-lg hover:-translate-y-0.5 transition-all duration-300 group">
                  <div className="flex items-start gap-5 mb-5">
                    <div className="p-3.5 rounded-2xl bg-gold-500/10 text-gold-600 shrink-0 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
                      {service.icon}
                    </div>
                    <span className="font-serif text-4xl font-bold text-navy-700/6 leading-none select-none pt-1.5">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy-700 mb-3 group-hover:text-gold-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-navy-700/65 leading-relaxed">{service.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTABanner
        title="Op zoek naar een woning in Nijmegen?"
        subtitle="Meld u aan als woningzoekende en wij gaan direct voor u aan de slag. Persoonlijk, snel en transparant."
        cta="Aanmelden als woningzoekende"
      />
    </>
  )
}
