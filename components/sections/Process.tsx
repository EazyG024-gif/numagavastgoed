import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const steps = [
  {
    step:  '01',
    title: 'Vrijblijvend gesprek',
    desc:  'We starten met een persoonlijk kennismakingsgesprek om uw wensen, situatie en doelstellingen helder in kaart te brengen.',
  },
  {
    step:  '02',
    title: 'Strategie & aanpak',
    desc:  'Op basis van uw wensen stellen we een gerichte aanpak op — inclusief waardering, positionering en aanpak op maat.',
  },
  {
    step:  '03',
    title: 'Uitvoering & begeleiding',
    desc:  'Wij nemen het werk van u over. U wordt op de hoogte gehouden van alle relevante ontwikkelingen zonder dat u zelf hoeft te handelen.',
  },
  {
    step:  '04',
    title: 'Resultaat & nazorg',
    desc:  'Na afronding bent u er zeker van dat alles correct is geregeld. En ook daarna staan we voor u klaar wanneer dat nodig is.',
  },
]

export default function Process() {
  return (
    <section className="py-24 lg:py-32 bg-cream-100" id="werkwijze" aria-label="Onze werkwijze">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <span className="section-label">Onze werkwijze</span>
          <h2 className="heading-xl mb-5">
            Zo werkt Numaga
          </h2>
          <div className="divider-gold mx-auto" />
          <p className="body-lg">
            Een helder en gestructureerd proces — van het eerste contact tot een succesvol resultaat.
            Altijd persoonlijk, altijd transparant.
          </p>
        </AnimatedSection>

        {/* Steps */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, #C9A84C 20%, #C9A84C 80%, transparent)',
              opacity: 0.25,
            }}
          />

          {steps.map((s, i) => (
            <StaggerItem key={s.step}>
              <div className="relative flex flex-col items-center lg:items-start text-center lg:text-left group">
                {/* Step circle */}
                <div
                  className="relative z-10 w-16 h-16 rounded-full bg-white border-2 border-gold-500/30
                               flex items-center justify-center mb-6 shadow-card
                               group-hover:border-gold-500 group-hover:shadow-gold transition-all duration-300"
                >
                  <span className="font-serif text-lg font-bold text-gold-500">{s.step}</span>
                </div>

                <h3 className="font-serif text-xl font-bold text-navy-700 mb-3 group-hover:text-gold-600 transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm text-navy-700/65 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
