/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Syne'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        bg: "#0a0a0a",
        surface: "#141414",
        surface2: "#1e1e1e",
        border: "#2a2a2a",
        accent: "#e8ff47",
        muted: "#666666",
        faint: "#333333",
        danger: "#ff4747",
        success: "#4caf8f",
        warning: "#f5a623",
      },
      animation: {
        "slide-in": "slideIn 0.2s ease",
        "fade-in": "fadeIn 0.3s ease",
      },
      keyframes: {
        slideIn: {
          "0%": { opacity: 0, transform: "translateY(-8px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
