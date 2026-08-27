const { theme } = require('app/design/tailwind/theme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx,mdx}',
    '../../packages/**/*.{js,jsx,ts,tsx,mdx}',
  ],
  plugins: [require('nativewind/preset')],
  important: 'html',
  theme: {
    ...theme,
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
}
