/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          900: "#0f1117",
          800: "#161b22",
          700: "#1c2333",
          600: "#21262d",
        },
        lime: {
          400: "#a3e635",
          500: "#84cc16",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
