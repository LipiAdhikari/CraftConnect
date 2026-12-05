/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        craft: {
          50: '#faf9f7',
          100: '#f3efe6',
          200: '#e6dfd0',
          300: '#d3c7b0',
          400: '#b3a48a',
          500: '#8f7f66',
          600: '#6f6250',
          700: '#52483b',
          800: '#3e3a35',
          900: '#2c2926',
        },
        accent: {
          50: '#fdf3ed',
          100: '#f9e2d5',
          200: '#f2c4ac',
          300: '#e9a07d',
          400: '#df8a5f',
          500: '#d97745',
          600: '#c26231',
          700: '#a14f26',
          800: '#83411f',
          900: '#6b361b',
          DEFAULT: '#d97745',
          hover: '#c26231',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
