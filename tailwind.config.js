/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'teddy-orange': '#FF8C42',
        'streak-gold': '#FFD700',
        'success-green': '#4CAF50',
        'broken-red': '#F44336',
        'frozen-blue': '#64B5F6',
        'caring-pink': '#FFB6C1',
        'deep-navy': '#1A2332',
        'text-gray': '#6C757D',
        'border-gray': '#DEE2E6',
        'bg-light': '#F8F9FA',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
