/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        lato: ['Lato', 'sans-serif'],
      },
      colors: {
        vinho: {
          DEFAULT: '#5c1035',
          dark: '#3a1020',
          light: '#8b2252',
        },
      },
    },
  },
  plugins: [],
}
