/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Sampled from the logo: violet to blue on a deep night navy.
        ink: '#0a0a14',
        charcoal: '#11111f',
        graphite: '#1a1a2c',
        paper: '#f4f3fa',
        bone: '#e4e1f1',
        accent: {
          DEFAULT: '#a970ee',
          light: '#cda6ff',
          deep: '#6a2c9c',
        },
        azure: {
          DEFAULT: '#3f97f5',
          light: '#6cc8ff',
          deep: '#1a55b0',
        },
        mute: '#57546a',
        'mute-dark': '#a3a0b8',
      },
      backgroundImage: {
        // White text stays readable along the whole gradient.
        brand: 'linear-gradient(100deg, #8a3bb6 0%, #4d4cc2 52%, #1b66c4 100%)',
        'brand-bright': 'linear-gradient(90deg, #b45fe0 0%, #5b7cf0 55%, #45c4ff 100%)',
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
