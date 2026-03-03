/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class', '[data-mantine-color-scheme="dark"]'],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        flashExchange: {
          '0%': { filter: 'invert(1)' },
          '100%': { filter: 'invert(0)' },
        }
      },
      animation: {
        flashExchange: 'flashExchange 1s ease-out forwards',
      }
    },
  },
  plugins: [],
}
