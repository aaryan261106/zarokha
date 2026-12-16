/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#45151F',
          deep: '#321018',
          soft: '#6A3039',
        },
        gold: '#8B6B3F',
        ivory: '#F4EFE5',
        champagne: '#E8DDCC',
        olive: '#77745F',
        brown: '#3C3028',
        charcoal: '#252321',
        muted: '#766F67',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
    },
  },
  plugins: [],
};
