/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      animation: {
        'liquid-wave': 'liquid-wave 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}