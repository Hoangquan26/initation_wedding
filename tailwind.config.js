/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#7d8a68',
          dark: '#4a5d3f',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        pinyon: ['"Pinyon Script"', 'cursive'],
        montserrat: ['"Montserrat"', 'sans-serif'],
        writing: ['"Sacramento"', 'cursive'],
      }
    },
  },
  plugins: [],
}
