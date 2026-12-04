/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1B4D3E",
          dark: "#164033",
        },
        secondary: {
          DEFAULT: "#BFE8D4",
          dark: "#a2d9bf",
        },
        accent: {
          DEFAULT: "#F4C430",
          dark: "#d9ad1f",
        },
        surface: {
          DEFAULT: "#FDFCF7",
          dark: "#d8d7d2",
        },
        neutral: {
          DEFAULT: "#7FD9C0",
          dark: "#6cbaa5",
        },
      },
    },
  },
  plugins: [],
}