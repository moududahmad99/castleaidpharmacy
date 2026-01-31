/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#0C2389', // Logo Color
          600: '#0a1d74',
          700: '#08175e',
          800: '#061149',
          900: '#040b34',
        },
        brand: {
          deep: '#213C51',
          midnight: '#30364F',
          steel: '#547792',
          cloud: '#BFC9D1',
          charcoal: '#25343F',
          logo: '#0C2389',
        },
        dark: {
          bg: '#30364F',
          card: '#25343F',
          text: '#BFC9D1'
        }
      }
    },
  },
  plugins: [],
}
