import Link from 'next/link'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'

const highlights = [
  {
    title: 'Lokale marktkennis',
    desc:  'Diepgaande kennis van Nijmegen en omgeving, opgebouwd door jarenlange actieve aanwezigheid.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Persoonlijk & transparant',
    desc:  'Geen grote anonieme organisatie. U heeft altijd een vaste contactpersoon en weet precies wat u kunt verwachten.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    ),
  },
  {
    title: 'Full-service ontzorging',
    desc:  'Van eerste contact tot langdurig beheer — wij nemen alle zorgen uit handen en zijn bij urgentie snel bereikbaar.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
]

export default function About() {
  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden" id="over-ons" aria-label="Over Numaga Vastgoed">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Afbeelding kolom */}
          <AnimatedSection variant="fadeLeft" className="relative order-last lg:order-first">
            <div className="relative">
              {/* Kantoorpand Numaga */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-card-lg">
                <Image
                  src="/images/over-ons.png"
                  alt="Numaga Vastgoed kantoor, Groesbeekseweg 2 Nijmegen"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Zwevende accent-kaart */}
              <div className="absolute -bottom-6 -right-6 bg-crimson-700 rounded-2xl p-6 shadow-crimson">
                <div className="text-white text-center">
                  <p className="font-serif text-3xl font-bold">15+</p>
                  <p className="font-sans text-xs font-medium tracking-wide uppercase mt-1 text-white/80">
                    Jaar ervaring
                  </p>
                </div>
              </div>

              {/* Decoratief stippelpatroon */}
              <div
                className="absolute -top-6 -left-6 w-24 h-24 opacity-15 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle, #8B1F1F 1.5px, transparent 1.5px)',
                  backgroundSize: '12px 12px',
                }}
              />
            </div>
          </AnimatedSection>

          {/* Tekstkolom */}
          <AnimatedSection variant="fadeRight" className="flex flex-col">
            <span className="section-label">Over ons</span>
            <h2 className="heading-xl mb-6">
              Uw partner in<br />
              <span className="text-crimson-700">Nijmegen</span>
            </h2>
            <div className="divider-gold" />
            <p className="body-lg mb-5">
              Numaga Vastgoed is al meer dan vijftien jaar de vertrouwde vastgoedpartner in Nijmegen
              en omgeving. Wij combineren diepgaande marktkennis met persoonlijk contact — zodat
              elk traject soepel, transparant en succesvol verloopt.
            </p>
            <p className="body-md mb-10">
              Of u nu een woning wilt verhuren, op zoek bent naar een huurwoning, of uw vastgoed­
              portfolio professioneel wilt laten beheren: bij Numaga staat u centraal. We werken
              uitsluitend in het belang van onze klanten en bouwen daarmee langdurige relaties op.
            </p>

            {/* Highlights */}
            <div className="flex flex-col gap-5 mb-10">
              {highlights.map((h) => (
                <div key={h.title} className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-crimson-700/8 text-crimson-700 shrink-0 mt-0.5">
                    {h.icon}
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-dark-700 mb-0.5">{h.title}</h3>
                    <p className="text-sm text-dark-500 leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                Maak kennis
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a href="tel:0243605505" className="btn-outline-crimson">
                Bel direct
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
