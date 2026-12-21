/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080808',
        charcoal: '#121212',
        graphite: '#1B1B1B',
        gold: {
          DEFAULT: '#C6A76B',
          light: '#E0C896',
          dark: '#9A7D46',
          muted: 'rgba(198, 167, 107, 0.16)',
        },
        ivory: '#FFFFFF',
        silver: '#A1A1A1',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Manrope', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(120deg, #E0C896 0%, #C6A76B 48%, #9A7D46 100%)',
      },
      transitionTimingFunction: {
        cinema: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
