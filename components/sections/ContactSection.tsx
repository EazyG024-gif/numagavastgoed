'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'

const contactInfo = [
  {
    label: 'Telefoon',
    value: '024 – 3605505',
    href:  'tel:0243605505',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
  },
  {
    label: 'E-mail',
    value: 'info@numagavastgoed.nl',
    href:  'mailto:info@numagavastgoed.nl',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    label: 'Adres',
    value: 'Groesbeekseweg 2, 6524 DA Nijmegen',
    href:  'https://maps.google.com/?q=Groesbeekseweg+2+6524DA+Nijmegen',
    external: true,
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
    label: 'Openingstijden',
    value: 'Ma – Vr: 09:00 – 17:00 (op afspraak)',
    href:  null,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
]

type FormState = 'idle' | 'loading' | 'success' | 'error'

export default function ContactSection({ compact = false }: { compact?: boolean }) {
  const [formState, setFormState] = useState<FormState>('idle')
  const [formData, setFormData] = useState({
    name:    '',
    email:   '',
    phone:   '',
    subject: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('loading')

    /*
      TODO: Koppel dit formulier aan een backend / e-mail service.
      Opties:
        - Next.js API Route: /app/api/contact/route.ts met nodemailer
        - Resend (https://resend.com) voor e-mail
        - Formspree (https://formspree.io) voor serverless forms
        - SendGrid

      Tijdelijk: simuleer een succesvolle verzending na 1.5s
    */
    await new Promise(r => setTimeout(r, 1500))
    setFormState('success')
  }

  const inputClass = `
    w-full bg-cream-100 border border-navy-700/15 rounded-xl px-4 py-3.5
    text-navy-700 text-sm font-sans placeholder:text-navy-700/35
    focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30
    transition-all duration-200
  `

  return (
    <section className={`${compact ? 'py-16' : 'py-24 lg:py-32'} bg-cream-100`} id="contact" aria-label="Contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 ${compact ? 'lg:grid-cols-2' : 'lg:grid-cols-5'} gap-12 lg:gap-16`}>

          {/* Contact info */}
          <AnimatedSection variant="fadeLeft" className={compact ? '' : 'lg:col-span-2'}>
            <span className="section-label">Contact</span>
            <h2 className="heading-lg mb-5">
              Neem gerust<br />contact op
            </h2>
            <div className="divider-gold" />
            <p className="body-md mb-10">
              Wij helpen u graag verder. Stuur een bericht, bel ons of kom langs
              op kantoor in Nijmegen — altijd op afspraak.
            </p>

            <div className="flex flex-col gap-5">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-navy-700/8 text-navy-700 shrink-0 mt-0.5">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-xs font-sans font-semibold text-navy-700/50 uppercase tracking-wider mb-0.5">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a
                        href={info.href}
                        {...(info.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="text-sm font-sans text-navy-700 hover:text-gold-600 transition-colors leading-snug"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm font-sans text-navy-700 leading-snug">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Contact form */}
          <AnimatedSection variant="fadeRight" className={compact ? '' : 'lg:col-span-3'}>
            <div className="bg-white rounded-3xl shadow-card p-8 lg:p-10">
              {formState === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-8 gap-4"
                >
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-navy-700">Bericht ontvangen!</h3>
                  <p className="text-navy-700/65 text-sm max-w-sm leading-relaxed">
                    Bedankt voor uw bericht. Wij nemen zo spoedig mogelijk contact met u op,
                    uiterlijk binnen één werkdag.
                  </p>
                  <button
                    onClick={() => { setFormState('idle'); setFormData({ name: '', email: '', phone: '', subject: '', message: '' }) }}
                    className="btn-outline-navy text-sm mt-2"
                  >
                    Nieuw bericht sturen
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3 className="font-serif text-2xl font-bold text-navy-700 mb-2">
                    Stuur een bericht
                  </h3>
                  <p className="text-navy-700/55 text-sm mb-8">
                    Wij reageren binnen één werkdag.
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-xs font-semibold text-navy-700/60 uppercase tracking-wider mb-2">
                          Naam <span className="text-gold-500">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="Uw volledige naam"
                          value={formData.name}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-navy-700/60 uppercase tracking-wider mb-2">
                          E-mail <span className="text-gold-500">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="uw@emailadres.nl"
                          value={formData.email}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="phone" className="block text-xs font-semibold text-navy-700/60 uppercase tracking-wider mb-2">
                          Telefoonnummer
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="06 – 00000000"
                          value={formData.phone}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="subject" className="block text-xs font-semibold text-navy-700/60 uppercase tracking-wider mb-2">
                          Onderwerp <span className="text-gold-500">*</span>
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className={inputClass}
                        >
                          <option value="" disabled>Selecteer een dienst…</option>
                          <option value="verhuur">Woning verhuren</option>
                          <option value="aanhuur">Woning huren</option>
                          <option value="beheer">Vastgoedbeheer</option>
                          <option value="overig">Overig</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold text-navy-700/60 uppercase tracking-wider mb-2">
                        Bericht <span className="text-gold-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Beschrijf uw wensen of vraag…"
                        value={formData.message}
                        onChange={handleChange}
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <p className="text-[11px] text-navy-700/40 leading-relaxed">
                      Door dit formulier te verzenden gaat u akkoord met ons{' '}
                      <a href="/privacybeleid" className="underline hover:text-navy-700/70 transition-colors">
                        privacybeleid
                      </a>.
                    </p>

                    <button
                      type="submit"
                      disabled={formState === 'loading'}
                      className="btn-primary w-full justify-center text-base py-4 mt-2"
                    >
                      {formState === 'loading' ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Bericht wordt verzonden…
                        </>
                      ) : (
                        <>
                          Bericht verzenden
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                          </svg>
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
