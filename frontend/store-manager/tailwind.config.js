import plugin from 'tailwindcss/plugin'
import animate from 'tailwindcss-animate'

/** @type {import('tailwindcss').Config} */
export default {
  important: true,
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}', '../ui/build/*.js'],
  theme: {
    extend: {
      colors: {
        black: {
          50: '#F9F9F9',
          DEFAULT: '#282828',
        },
        'blue-black': {
          500: '#5F6980',
        },
        primary: {
          100: '#e6f5eb',
          200: '#1e6844',
          300: '#198754',
          border: '#3E9A6F',
          600: '#115C39',
          DEFAULT: '#0D462C',
        },
        green: {
          400: '#3E9A6F',
          500: '#198754',
          700: '#115C39',
          800: '#0D462C',
        },
        gray: {
          200: '#EAECF0',
          300: '#D0D5DD',
          400: '#8D97AC',
          500: '#5F6980',
          600: '#475467',
        },
        foreground: {
          DEFAULT: '#051a51',
        },
        background: {
          DEFAULT: 'var(--background)',
        },
        destructive: {
          DEFAULT: '#EF4444',
        },
      },
      boxShadow: {
        even: '0 2px 12px rgba(0, 0, 0, 0.12)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      // For data-state
      addVariant('data-state-open', '&[data-state="open"]')
      addVariant('data-state-closed', '&[data-state="closed"]')
    }),
    animate,
  ],
}
