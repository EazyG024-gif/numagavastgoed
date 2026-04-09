import Hero         from '@/components/sections/Hero'
import Services     from '@/components/sections/Services'
import Stats        from '@/components/sections/Stats'
import About        from '@/components/sections/About'
import Process      from '@/components/sections/Process'
import Testimonials from '@/components/sections/Testimonials'
import CTABanner    from '@/components/sections/CTABanner'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Numaga Vastgoed | Full-Service Vastgoedpartner Nijmegen',
  description:
    'Numaga Vastgoed — uw full-service vastgoedpartner in Nijmegen. Specialisten in verhuur, aanhuur en vastgoedbeheer. Jarenlange ervaring, persoonlijk contact en transparante aanpak.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Stats />
      <About />
      <Process />
      <Testimonials />
      <CTABanner />
    </>
  )
}
