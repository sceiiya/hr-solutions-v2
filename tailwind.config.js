/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
      },
      colors: {
        'hr-primary': '#34D399',
        'hr-secondary': '#10B981',
        'hr-accent': '#059669',
      }
    },
  },
  plugins: [],
}
