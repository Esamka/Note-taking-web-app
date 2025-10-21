/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        darkMode: "class",
        primary: "#2563eb",
        "primary-foreground": "#ffffff",
      },
    },
  },
  plugins: [],
};
