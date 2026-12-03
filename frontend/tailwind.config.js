/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        display: ['"Bitter"', 'Georgia', 'serif'],
      },
      colors: {
        ludika: {
          primary: '#176B55',
          plum: '#17483D',
          night: '#202A24',
          rose: '#F5E9D2',
          mauve: '#C66A45',
          line: '#E7D9BD',
          soft: '#FFFCF5',
        },
        /* Legacy names retained while existing page components are migrated. */
        cobalt: {
          50: '#FFFCF5', 100: '#F5E9D2', 200: '#E7D9BD', 300: '#D7BD91',
          400: '#C66A45', 500: '#A95535', 600: '#176B55', 700: '#176B55',
          800: '#205B49', 900: '#17483D', 950: '#202A24',
        },
        lilac: {
          50: '#FFFCF5', 100: '#F5E9D2', 200: '#E7D9BD', 300: '#D7BD91',
          400: '#C66A45', 500: '#A95535', 600: '#176B55', 700: '#176B55',
          800: '#205B49', 900: '#17483D',
        },
      },
    },
  },
  plugins: [],
}
