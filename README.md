# Numaga Vastgoed — Nieuwe Website

Volledig herontworpen website voor Numaga Vastgoed, Nijmegen.  
Gebouwd met Next.js 14, Tailwind CSS en Framer Motion.

---

## Snel starten

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in uw browser.

---

## Projectstructuur

```
numaga-vastgoed/
├── app/
│   ├── layout.tsx              # Root layout (fonts, header, footer)
│   ├── page.tsx                # Homepage
│   ├── verhuur/page.tsx        # Verhuur pagina
│   ├── aanhuur/page.tsx        # Aanhuur pagina
│   ├── vastgoedbeheer/page.tsx # Vastgoedbeheer pagina
│   ├── contact/page.tsx        # Contactpagina
│   ├── privacybeleid/page.tsx  # Privacybeleid
│   └── not-found.tsx           # 404 pagina
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Navigatie (sticky, mobiel + desktop)
│   │   └── Footer.tsx          # Footer met CTA-strip
│   ├── ui/
│   │   ├── AnimatedSection.tsx # Scroll-animatie wrappers
│   │   └── Button.tsx          # Herbruikbare knopcomponent
│   └── sections/
│       ├── Hero.tsx            # Homepage hero
│       ├── Services.tsx        # 3 diensten kaarten
│       ├── Stats.tsx           # Statistieken met counter
│       ├── About.tsx           # Over ons sectie
│       ├── Process.tsx         # 4-stappen werkwijze
│       ├── Testimonials.tsx    # Klantbeoordelingen slider
│       ├── CTABanner.tsx       # Call-to-action banner (herbruikbaar)
│       ├── ContactSection.tsx  # Contactformulier + info
│       └── PageHero.tsx        # Hero voor subpagina's
└── public/
    └── images/                 # Afbeeldingen (zie TODO's hieronder)
```

---

## TODO: Afbeeldingen invullen

| Locatie | Bestand | Omschrijving |
|---------|---------|--------------|
| `public/logo.svg` of `public/logo.png` | Logo | Origineel Numaga logo — vervang de tekst-fallback in `Header.tsx` en `Footer.tsx` |
| `public/images/hero-bg.jpg` | Hero achtergrond | Sfeervolle vastgoedfoto (1920×1080px of groter) |
| `public/images/over-ons.jpg` | Over ons | Teamfoto of kantoor (800×600px) |
| `public/images/nijmegen-woning.jpg` | Aanhuur pagina | Woningfoto Nijmegen (800×600px) |

---

## TODO: Contactformulier koppelen

Het contactformulier in `components/sections/ContactSection.tsx` simuleert momenteel een verzending.
Koppel het aan een echte backend. Aanbevolen opties:

1. **Resend** — moderne e-mailservice, gratis tier beschikbaar  
   Maak `/app/api/contact/route.ts` aan met de Resend SDK.

2. **Formspree** — serverless forms zonder backend, direct inzetbaar.

3. **SendGrid** — enterprise e-mailplatform.

---

## TODO: Testimonials

Vervang de placeholder-testimonials in `components/sections/Testimonials.tsx`  
door echte klantbeoordelingen. Overweeg een koppeling met de Google Reviews API.

---

## TODO: Google Maps

Vervang het kaartplaceholder in `app/contact/page.tsx` door een echte Google Maps embed:

```html
<iframe
  src="https://maps.google.com/maps?q=Groesbeekseweg+2+6524DA+Nijmegen&output=embed"
  className="w-full h-full border-0"
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>
```

---

## Designkleuren

| Token | Hex | Gebruik |
|-------|-----|---------|
| `navy-700` | `#1B2B4B` | Primaire kleur — headers, achtergronden |
| `gold-500` | `#C9A84C` | Accent — CTA's, highlights, iconen |
| `cream-100` | `#F9F8F5` | Pagina-achtergrond |
| `white` | `#FFFFFF` | Kaarten, formulieren |

## Typografie

- **Koppen:** Playfair Display (serif) — elegant, premium
- **Body:** Inter (sans-serif) — leesbaar, modern

---

## Deployment

Aanbevolen: **Vercel** (native Next.js ondersteuning)

```bash
npm run build   # productie build
npm run start   # productie server lokaal
```

Of verbind de GitHub-repository met Vercel voor automatische deploys.
