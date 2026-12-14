/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0b0b',
        charcoal: '#141414',
        graphite: '#1d1d1d',
        paper: '#f4f1ea',
        bone: '#e8e2d6',
        // Bronze-gold accent: the LAAD signature colour on black and white.
        accent: {
          DEFAULT: '#b08d57',
          light: '#cfb07c',
          deep: '#7f6133',
        },
        mute: '#5c5952',
        'mute-dark': '#a29e96',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Times New Roman"', 'serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        lux: 'cubic-bezier(0.23, 1, 0.32, 1)',
        expo: 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      maxWidth: { site: '1440px' },
      keyframes: {
        spin: { to: { transform: 'rotate(360deg)' } },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.7)', opacity: '0' },
        },
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        'pulse-ring': 'pulseRing 2.4s cubic-bezier(0.23,1,0.32,1) infinite',
      },
    },
  },
  plugins: [],
}
