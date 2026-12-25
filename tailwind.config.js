/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#061538',
          900: '#081B45',
          800: '#0B2150',
          700: '#123071',
          600: '#1B3F8F',
          100: '#DDE5F5',
        },
        gold: {
          300: '#EBC574',
          400: '#E0B04F',
          500: '#C9993A',
          600: '#A87B24',
        },
        mist: '#F2F5FB',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
