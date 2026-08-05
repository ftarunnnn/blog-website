/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          background: "#FAF9F6", // warm off-white
          text: "#1C1917", // near-black (stone-900)
          accent: "#C2410C", // deep orange / terracotta (orange-700)
          accentMuted: "#EA580C", // bright orange
          accentLight: "#FFEDD5", // light orange
          secondary: "#78716C", // stone-500
          border: "#E7E5E4", // stone-200
        }
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      scale: {
        '102': '1.02',
      }
    },
  },
  plugins: [],
}
