/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        body: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        crush: {
          bg: "#0a0a0f",
          card: "#111118",
          border: "rgba(255,255,255,0.06)",
          gold: "#e8d5c4",
          muted: "#5a4d42",
          danger: "#FF5577",
        },
      },
    },
  },
  plugins: [],
};
