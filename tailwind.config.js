/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#35151F',
          deep: '#35151F',
          soft: '#642F38',
        },
        gold: '#B69A69',
        ivory: '#F5F0E7',
        champagne: '#E8DDCC',
        olive: '#77765C',
        brown: '#3C3028',
        charcoal: '#292522',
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
