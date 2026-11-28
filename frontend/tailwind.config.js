/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070B1A",
        panel: "#0B1030",
        neon: {
          purple: "#7C3AED",
          violet: "#8B5CF6",
          blue: "#3B82F6",
          cyan: "#22D3EE",
          green: "#22C55E",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
