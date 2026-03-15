/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#800000', // Vignan Maroon
          light: '#a52a2a',
        },
        secondary: {
          DEFAULT: '#ffd700', // Vignan Gold
        }
      }
    },
  },
  plugins: [],
}
