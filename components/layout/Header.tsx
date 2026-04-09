'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '/',                label: 'Home' },
  { href: '/verhuur',         label: 'Verhuur' },
  { href: '/aanhuur',         label: 'Aanhuur' },
  { href: '/vastgoedbeheer',  label: 'Vastgoedbeheer' },
  { href: '/contact',         label: 'Contact' },
]

export default function Header() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  // Wit/doorzichtig boven de hero, solide wit bij scrollen
  const headerBg = scrolled || menuOpen
    ? 'bg-white shadow-[0_2px_20px_rgba(44,44,44,0.10)]'
    : 'bg-white/0'

  const linkColor = scrolled || menuOpen ? 'text-dark-700' : 'text-white'
  const linkHover = scrolled || menuOpen ? 'hover:text-crimson-700' : 'hover:text-white/80'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${headerBg}`}
      style={{ transition: 'background-color 0.35s ease, box-shadow 0.35s ease' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">

          {/* Logo */}
          <Link href="/" className="focus-ring rounded-lg" aria-label="Numaga Vastgoed — naar homepage">
            {scrolled || menuOpen ? (
              /* Echt logo als header wit is */
              <Image
                src="/images/logo.jpg"
                alt="Numaga Vastgoed"
                width={160}
                height={48}
                className="h-10 w-auto object-contain"
                priority
              />
            ) : (
              /* Tekst-logo over de hero (transparante achtergrond) */
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-white tracking-tight leading-none drop-shadow-sm">
                  NUMAGA
                </span>
                <span className="font-sans text-[10px] font-semibold text-white/80 tracking-widest uppercase leading-tight mt-0.5 drop-shadow-sm">
                  vastgoed
                </span>
              </div>
            )}
          </Link>

          {/* Desktop navigatie */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Hoofdnavigatie">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  relative px-4 py-2 text-sm font-sans font-medium tracking-wide rounded-lg
                  transition-colors duration-200 focus-ring
                  ${isActive(link.href)
                    ? (scrolled ? 'text-crimson-700' : 'text-white font-semibold')
                    : `${linkColor} ${linkHover}`
                  }
                `}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId="nav-indicator"
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full
                      ${scrolled ? 'bg-crimson-700' : 'bg-white'}`}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:0243605505"
              className={`text-sm font-sans font-medium tracking-wide transition-colors
                ${scrolled ? 'text-dark-500 hover:text-crimson-700' : 'text-white/80 hover:text-white'}`}
            >
              024 – 3605505
            </a>
            <Link href="/contact" className="btn-primary text-sm px-5 py-2.5">
              Gratis advies
            </Link>
          </div>

          {/* Mobiele hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden p-2 focus-ring rounded-lg transition-colors
              ${scrolled || menuOpen ? 'text-dark-700' : 'text-white'}`}
            aria-label={menuOpen ? 'Menu sluiten' : 'Menu openen'}
            aria-expanded={menuOpen}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobiel menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{   opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-white border-t border-dark-700/8"
          >
            <nav className="px-4 py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    href={link.href}
                    className={`
                      flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-sans font-medium
                      transition-colors duration-200
                      ${isActive(link.href)
                        ? 'bg-crimson-700/8 text-crimson-700'
                        : 'text-dark-600 hover:bg-dark-700/5 hover:text-dark-700'
                      }
                    `}
                  >
                    {isActive(link.href) && (
                      <span className="w-1 h-4 bg-crimson-700 rounded-full" />
                    )}
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 pt-4 border-t border-dark-700/10 flex flex-col gap-3">
                <a
                  href="tel:0243605505"
                  className="flex items-center gap-3 text-dark-500 px-4 py-3 text-sm font-medium"
                >
                  <svg className="w-4 h-4 text-crimson-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  024 – 3605505
                </a>
                <Link href="/contact" className="btn-primary w-full text-center">
                  Gratis advies aanvragen
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
