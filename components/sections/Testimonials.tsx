'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'

const testimonials = [
  {
    quote:  `Numaga heeft ons prachtig door het hele verhuurproces begeleid. Van de eerste
             waardebepaling tot aan de sleuteloverdracht — alles vlekkeloos geregeld.
             De huurder was binnen twee weken gevonden.`,
    name:   'Familie Van der Berg',
    role:   'Verhuurder, Nijmegen',
    initials: 'VB',
  },
  {
    quote:  `Als internationale student was de Nederlandse woningmarkt voor mij een raadsel.
             Numaga heeft mij stap voor stap begeleid en binnen een maand had ik een prachtig
             appartement. Echt persoonlijk contact, dat maakte het verschil.`,
    name:   'Thomas Köhler',
    role:   'Huurder, voormalig student Radboud Universiteit',
    initials: 'TK',
  },
  {
    quote:  `Wij hebben meerdere woningen in beheer bij Numaga. Rust en vertrouwen — dat is
             wat ik er in één zin over kan zeggen. Ze denken mee, handelen snel en
             communiceren helder. Precies wat je nodig hebt als vastgoedeigenaar.`,
    name:   'M. Janssen',
    role:   'Vastgoedeigenaar, portefeuille Nijmegen e.o.',
    initials: 'MJ',
  },
]

/*
  TODO: Vervang bovenstaande testimonials door echte klantbeoordelingen van Numaga.
  Eventueel koppelen aan Google Reviews API voor live reviews.
*/

export default function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section className="py-24 lg:py-32 bg-white" id="ervaringen" aria-label="Klantervaringen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: header + nav */}
          <AnimatedSection variant="fadeLeft">
            <span className="section-label">Wat klanten zeggen</span>
            <h2 className="heading-xl mb-5">
              Ervaringen van<br />
              <span className="text-gold-500">onze klanten</span>
            </h2>
            <div className="divider-gold" />
            <p className="body-lg mb-10">
              Wij zijn trots op de relaties die we opbouwen. Lees hier wat verhuurders,
              huurders en vastgoedeigenaren over ons zeggen.
            </p>

            {/* Navigation dots */}
            <div className="flex gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 focus-ring ${
                    active === i ? 'w-8 bg-gold-500' : 'w-1.5 bg-navy-700/20 hover:bg-navy-700/40'
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Navigation arrows */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="w-11 h-11 rounded-full border border-navy-700/20 flex items-center justify-center
                           hover:border-gold-500 hover:bg-gold-500/5 transition-all duration-200 focus-ring"
                aria-label="Vorige testimonial"
              >
                <svg className="w-4 h-4 text-navy-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => setActive((prev) => (prev + 1) % testimonials.length)}
                className="w-11 h-11 rounded-full border border-navy-700/20 flex items-center justify-center
                           hover:border-gold-500 hover:bg-gold-500/5 transition-all duration-200 focus-ring"
                aria-label="Volgende testimonial"
              >
                <svg className="w-4 h-4 text-navy-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </AnimatedSection>

          {/* Right: testimonial card */}
          <AnimatedSection variant="fadeRight">
            <div className="relative">
              {/* Background card */}
              <div className="absolute inset-0 bg-navy-700/5 rounded-3xl translate-x-3 translate-y-3" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{   opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  className="relative bg-navy-700 rounded-3xl p-8 lg:p-10"
                >
                  {/* Quote mark */}
                  <svg
                    className="w-10 h-10 text-gold-500/40 mb-6"
                    fill="currentColor"
                    viewBox="0 0 32 32"
                  >
                    <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                  </svg>

                  <p className="text-white/85 text-lg leading-relaxed font-sans mb-8 italic">
                    "{testimonials[active].quote}"
                  </p>

                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center shrink-0">
                      <span className="font-serif text-sm font-bold text-navy-900">
                        {testimonials[active].initials}
                      </span>
                    </div>
                    <div>
                      <p className="font-sans font-semibold text-white text-sm">
                        {testimonials[active].name}
                      </p>
                      <p className="font-sans text-white/50 text-xs mt-0.5">
                        {testimonials[active].role}
                      </p>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-1 mt-6 pt-6 border-t border-white/10">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="text-white/40 text-xs ml-2 font-sans">5.0 / 5.0</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
