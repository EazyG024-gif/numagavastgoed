import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primaire merkkleuren — bordeaux rood uit het Numaga logo
        crimson: {
          50:  '#fdf2f2',
          100: '#fce4e4',
          200: '#facece',
          300: '#f5a8a8',
          400: '#ed7070',
          500: '#df4040',
          600: '#c42828',
          700: '#8B1F1F',  // primaire merkkleur — exact uit logo
          800: '#6E1818',
          900: '#4A1010',
          950: '#2D0808',
        },
        // Neutraal donker — voor body tekst en subtiele UI
        dark: {
          50:  '#f5f5f5',
          100: '#ebebeb',
          200: '#d6d6d6',
          300: '#bababa',
          400: '#939393',
          500: '#6b6b6b',
          600: '#4a4a4a',
          700: '#2C2C2C',  // hoofd-tekstkleur
          800: '#1f1f1f',
          900: '#141414',
          950: '#0a0a0a',
        },
        // Goud accent — behoudt premium uitstraling
        gold: {
          50:  '#fdf9ef',
          100: '#faf1d8',
          200: '#f4e0ab',
          300: '#eeca74',
          400: '#e8b540',
          500: '#C9A84C',
          600: '#b8962e',
          700: '#967519',
          800: '#7a5c18',
          900: '#654d19',
        },
        // Achtergrondkleuren
        cream: {
          50:  '#fdfcf9',
          100: '#F9F8F5',
          200: '#f0ede4',
          300: '#e5e0d3',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans:  ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'crimson-gradient':  'linear-gradient(135deg, #8B1F1F 0%, #6E1818 100%)',
        'hero-overlay':      'linear-gradient(to right, rgba(30,10,10,0.88) 0%, rgba(30,10,10,0.70) 55%, rgba(139,31,31,0.30) 100%)',
        'subtle-gradient':   'linear-gradient(180deg, #F9F8F5 0%, #f0ede4 100%)',
        'gradient-radial':   'radial-gradient(var(--tw-gradient-stops))',
      },
      boxShadow: {
        'card':    '0 4px 24px rgba(44,44,44,0.07)',
        'card-lg': '0 12px 48px rgba(44,44,44,0.13)',
        'gold':    '0 4px 20px rgba(201,168,76,0.35)',
        'crimson': '0 8px 32px rgba(139,31,31,0.28)',
      },
      letterSpacing: {
        widest: '0.2em',
      },
    },
  },
  plugins: [],
}

export default config
