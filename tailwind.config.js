/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#f53838',
        heading: '#0b132a',
        body: '#4f5665',
        surface: '#fbfbfb',
      },
      boxShadow: {
        button: '0 20px 40px rgba(245, 56, 56, 0.35)',
        soft: '0 24px 64px rgba(13, 16, 37, 0.06)',
        card: '0 12px 45px rgba(13, 16, 37, 0.06)',
      },
      fontFamily: {
        sans: ['Rubik', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
