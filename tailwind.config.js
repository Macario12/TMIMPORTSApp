/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'carbon': '#2D2D2D',
        'burnt-orange': '#FF6B00',
        'smoke-white': '#F5F5F5',
        'traffic-yellow': '#FFD700',
      },
      borderWidth: {
        '6': '6px',
      },
    },
  },
  plugins: [],
}
