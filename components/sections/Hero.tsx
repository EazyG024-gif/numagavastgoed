'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const ctaCards = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
        />
      </svg>
    ),
    title: 'Woning Verhuren',
    desc:  'Maximaal rendement, minimale zorgen',
    href:  '/verhuur',
    color: 'from-gold-500/20 to-gold-600/5',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    ),
    title: 'Woning Huren',
    desc:  'Persoonlijke begeleiding bij uw zoektocht',
    href:  '/aanhuur',
    color: 'from-navy-600/20 to-navy-700/5',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
    ),
    title: 'Vastgoedbeheer',
    desc:  'Volledig ontzorgd, professioneel beheer',
    href:  '/vastgoedbeheer',
    color: 'from-cream-200/20 to-cream-300/5',
  },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-label="Hero sectie"
    >
      {/* Background: deep navy gradient — TODO: Replace overlay with actual hero photo */}
      <div className="absolute inset-0 bg-navy-gradient" />

      {/* Decorative grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Gold accent circle — top right */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl" />
      {/* Navy lighter circle — bottom left */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-navy-500/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 lg:pt-40 lg:pb-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Label */}
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-gold-400" />
            <span className="text-gold-400 text-xs font-sans font-semibold tracking-widest uppercase">
              Nijmegen's vastgoedspecialist
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            variants={fadeUp}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight"
          >
            Uw vastgoed.<br />
            <em className="text-gold-400 not-italic">Onze expertise.</em>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            className="mt-6 text-white/70 text-xl leading-relaxed max-w-xl font-sans"
          >
            Full-service vastgoedpartner in Nijmegen. Van verhuur en aanhuur
            tot professioneel vastgoedbeheer — wij ontzorgen u volledig.
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary text-base px-8 py-4">
              Gratis adviesgesprek
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <a href="tel:0243605505" className="btn-outline text-base px-8 py-4">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              024 – 3605505
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-6">
            {[
              'Jarenlange ervaring',
              'Persoonlijk contact',
              'Transparant & eerlijk',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-white/60 text-sm font-sans">
                <svg className="w-4 h-4 text-gold-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Service cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="mt-16 lg:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {ctaCards.map((card) => (
            <motion.div key={card.title} variants={fadeUp}>
              <Link
                href={card.href}
                className="group block bg-white/8 backdrop-blur-sm border border-white/12 rounded-2xl p-6
                           hover:bg-white/14 hover:border-white/20 transition-all duration-300
                           hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color} text-gold-300`}>
                    {card.icon}
                  </div>
                  <div className="flex-1">
                    <h2 className="font-serif text-lg font-semibold text-white group-hover:text-gold-300 transition-colors">
                      {card.title}
                    </h2>
                    <p className="text-white/55 text-sm mt-1 leading-snug">{card.desc}</p>
                  </div>
                  <svg
                    className="w-4 h-4 text-white/30 group-hover:text-gold-400 group-hover:translate-x-1 transition-all duration-200 mt-1 shrink-0"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-xs font-sans tracking-widest uppercase">Ontdek meer</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 bg-gold-400/70 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
