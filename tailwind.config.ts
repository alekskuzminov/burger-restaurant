/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        fontFamily: {
          sans: ["'Inter'", "sans-serif"],
          display: ["'Playfair Display'", "serif"],
          serif: ["'Cormorant Garamond'", "serif"],
        },
        colors: {
          copper: '#B87333',
          'copper-dark': '#a06828',
          cream: '#FAF8F5',
          dark: '#1A1A1A',
        },
      },
    },
    plugins: [],
  }