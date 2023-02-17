/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./component/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
    fontFamily: {
      'fantasy': ['fantasy'],
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tw-elements/dist/plugin')

  ],
};
