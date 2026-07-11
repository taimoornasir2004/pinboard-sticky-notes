/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        board: {
          DEFAULT: "#241811",
          light: "#33241A",
        },
        ink: "#241811",
        paper: {
          lemon: "#F3D96B",
          blush: "#F1A3B2",
          mint: "#94D6B4",
          sky: "#87C3E4",
          lilac: "#C6A4E0",
        },
      },
      fontFamily: {
        hand: ["'Caveat'", "cursive"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
