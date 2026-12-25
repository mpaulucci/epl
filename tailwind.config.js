/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        ink: "#0b0d12",
        sand: "#f5f2ed",
        jade: "#0f5b5a",
        copper: "#c98a4a",
        mist: "#dfe7e2",
        night: "#12161d",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Manrope", "sans-serif"],
      },
    },
  },
};
