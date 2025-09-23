/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'bounce-subtle': 'bounce 0.5s ease-in-out',
        'pulse-soft': 'pulse 1s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}