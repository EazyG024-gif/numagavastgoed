'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'

interface Stat {
  value:  number
  suffix: string
  label:  string
  desc:   string
}

const stats: Stat[] = [
  {
    value:  15,
    suffix: '+',
    label:  'Jaar ervaring',
    desc:   'Actief in de Nijmeegse vastgoedmarkt',
  },
  {
    value:  500,
    suffix: '+',
    label:  'Tevreden huurders',
    desc:   'Geholpen aan hun ideale woning',
  },
  {
    value:  300,
    suffix: '+',
    label:  'Objecten beheerd',
    desc:   "Woningen, studio\u2019s en appartementen",
  },
  {
    value:  98,
    suffix: '%',
    label:  'Klanttevredenheid',
    desc:   'Terugkerend contact & aanbevelingen',
  },
]

function CounterNumber({ value, suffix, active }: { value: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    let start = 0
    const duration = 1800
    const step = 16
    const increment = value / (duration / step)

    const timer = setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, step)

    return () => clearInterval(timer)
  }, [active, value])

  return (
    <span className="font-serif text-5xl lg:text-6xl font-bold text-white">
      {count}{suffix}
    </span>
  )
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px 0px' })

  return (
    <section className="py-20 lg:py-24 bg-navy-gradient relative overflow-hidden" aria-label="Statistieken">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-0 w-80 h-80 rounded-full bg-navy-500/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <span className="section-label text-gold-400">In cijfers</span>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white">
            Resultaten die voor zich spreken
          </h2>
        </AnimatedSection>

        <div
          ref={ref}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6"
        >
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1} className="text-center">
              <div className="flex flex-col items-center gap-2">
                <CounterNumber value={stat.value} suffix={stat.suffix} active={inView} />
                <div className="w-8 h-0.5 bg-gold-500 rounded-full my-2" />
                <p className="font-sans text-sm font-semibold text-white/90 tracking-wide">
                  {stat.label}
                </p>
                <p className="font-sans text-xs text-white/45 leading-relaxed max-w-[140px]">
                  {stat.desc}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  )
}
