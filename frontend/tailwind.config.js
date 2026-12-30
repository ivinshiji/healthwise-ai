/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        wellness: {
          blue: {
            50: "#F0F7FB",
            100: "#DCEDF7",
            200: "#B8D8E8",
            400: "#4A90C4",
            500: "#2E6DA4",
            600: "#1E6091",
            700: "#164A70",
          },
          green: {
            50: "#F1F9F4",
            100: "#DCF0E4",
            300: "#7FC79E",
            400: "#4FAE79",
            500: "#2E8B57",
            600: "#237045",
          },
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 12px rgba(30, 96, 145, 0.08)",
      },
    },
  },
  plugins: [],
}
