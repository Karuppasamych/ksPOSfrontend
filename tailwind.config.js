/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f7f0ff',
          100: '#f1e0ff',
          200: '#e3c7ff',
          300: '#cf9cf7',
          400: '#b76ef2',
          500: '#8b3bbb',
          600: '#6f2d97',
          700: '#4d1f66',
          800: '#3b184c',
          900: '#2a0f34',
        },
        berry: '#7b1e5b',
        warm: '#f9c9ae',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(88, 38, 111, 0.18)',
      },
    },
  },
  plugins: [],
};
