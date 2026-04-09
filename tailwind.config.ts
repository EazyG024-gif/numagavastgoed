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
        navy: {
          50:  '#eef1f7',
          100: '#dde3ef',
          200: '#b8c3dd',
          300: '#8fa0c8',
          400: '#5f7ab0',
          500: '#3f5d98',
          600: '#2e4680',
          700: '#1B2B4B',  // primary navy
          800: '#162240',
          900: '#0f1830',
          950: '#080e1e',
        },
        gold: {
          50:  '#fdf9ef',
          100: '#faf1d8',
          200: '#f4e0ab',
          300: '#eeca74',
          400: '#e8b540',
          500: '#C9A84C',  // primary gold
          600: '#b8962e',
          700: '#967519',
          800: '#7a5c18',
          900: '#654d19',
          950: '#392809',
        },
        cream: {
          50: '#fdfcf9',
          100: '#F9F8F5',  // primary background
          200: '#f0ede4',
          300: '#e5e0d3',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans:  ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '7xl': ['4.5rem', { lineHeight: '1.1' }],
        '8xl': ['6rem',   { lineHeight: '1.05' }],
      },
      letterSpacing: {
        widest: '0.2em',
      },
      backgroundImage: {
        'gradient-radial':   'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':    'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-overlay':      'linear-gradient(135deg, rgba(27,43,75,0.92) 0%, rgba(27,43,75,0.70) 60%, rgba(201,168,76,0.15) 100%)',
        'navy-gradient':     'linear-gradient(135deg, #1B2B4B 0%, #162240 100%)',
        'gold-gradient':     'linear-gradient(135deg, #C9A84C 0%, #e8c878 100%)',
        'subtle-gradient':   'linear-gradient(180deg, #F9F8F5 0%, #f0ede4 100%)',
      },
      boxShadow: {
        'card':    '0 4px 24px rgba(27,43,75,0.08)',
        'card-lg': '0 12px 48px rgba(27,43,75,0.14)',
        'gold':    '0 4px 20px rgba(201,168,76,0.35)',
        'navy':    '0 8px 32px rgba(27,43,75,0.25)',
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease-out forwards',
        'fade-in':    'fadeIn 0.4s ease-out forwards',
        'slide-left': 'slideLeft 0.5s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideLeft: {
          '0%':   { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}

export default config
