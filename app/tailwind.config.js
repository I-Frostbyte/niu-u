/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#DAB1DA",
          dark: "#c39cc5",
        },
        secondary: {
          DEFAULT: "#FDFBD4",
          dark: "#ece8a3",
        },
        neutral: {
          DEFAULT: "#ADEBB3",
          dark: "#7fd695",
        },
      },
    },
  },
  plugins: [],
}