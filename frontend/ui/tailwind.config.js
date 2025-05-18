import plugin from 'tailwindcss/plugin'
import animate from 'tailwindcss-animate'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          // DEFAULT: "rgb(93, 57, 192)",
          // hover: "rgba(93, 57, 192, 0.5)",
          button: '#157147',
          DEFAULT: 'var(--primary)',
          foreground: '#fff',
          border: 'var(--primary-border)',
          hover: 'var(--primary-hover)',
          focus: 'var(--primary-focus)',
        },
        secondary: {
          // DEFAULT: "rgb(93, 57, 192)",
          DEFAULT: 'var(--secondary)',
          hover: 'var(--secondary-hover)',
          foreground: 'var(--secondary-foreground)',
          // hover: "rgba(93, 57, 192, 0.8)",
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        foreground: 'var(--foreground)',
        background: 'var(--background)',
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        disabled: 'var(--disabled)',
        ring: {
          DEFAULT: 'var(--ring)',
          focus: 'var(--ring-focus)',
        },
        input: {
          DEFAULT: 'var(--input)',
          foreground: 'var(--input-foreground)',
          border: 'var(--input-border)',
          disabled: 'var(--input-disabled)',
        },
        muted: {
          200: 'var(--muted-200)',
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        popover: {
          DEFAULT: 'var(--popover)',
          foreground: 'var(--popover-foreground)',
        },
      },
      keyframes: {
        // @shadcn/ui
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        'fade-out': {
          '0%': { opacity: 1 },
          '100%': { opacity: 0 },
        },
        'zoom-in': {
          '0%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
        'zoom-out': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(0.95)' },
        },
        'slide-in-from-left': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'slide-out-to-left': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        'slide-in-from-top': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        'slide-out-to-top': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-100%)' },
        },
      },
      animation: {
        // @shadcn/ui
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.3s ease-out forwards',
        'fade-out': 'fade-out 0.3s ease-out forwards',
        'zoom-in': 'zoom-in 0.3s ease-out forwards',
        'zoom-out': 'zoom-out 0.3s ease-out forwards',
        'slide-in-from-left': 'slide-in-from-left 0.3s ease-out forwards',
        'slide-out-to-left': 'slide-out-to-left 0.3s ease-out forwards',
        'slide-in-from-top': 'slide-in-from-top 0.3s ease-out forwards',
        'slide-out-to-top': 'slide-out-to-top 0.3s ease-out forwards',
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      // For data-state
      addVariant('data-state-open', '&[data-state="open"]')
      addVariant('data-state-closed', '&[data-state="closed"]')

      // For data-side
      addVariant('data-side-bottom', '&[data-side="bottom"]')
      addVariant('data-side-left', '&[data-side="left"]')
      addVariant('data-side-right', '&[data-side="right"]')
      addVariant('data-side-top', '&[data-side="top"]')
    }),
    animate,
  ],
  safelist: ['max-w-[95vw]'],
}
