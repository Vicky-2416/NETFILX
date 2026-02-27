/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        netflixRed: '#E50914',
        netflixBlack: '#141414',
        netflixGray: '#B3B3B3',
      },
      boxShadow: {
        'hero-glow': '0 40px 120px rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
}

