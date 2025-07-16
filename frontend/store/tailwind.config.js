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
        primary: {
          100: '#e6f5eb',
          200: '#1e6844',
          border: '#3E9A6F',
          DEFAULT: '#115C39',
          600: '#115C39',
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
      },
    },
  },
  plugins: [],
}
