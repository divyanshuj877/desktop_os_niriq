import type { Config } from "tailwindcss";

// Every color and spacing value below is taken directly from UI_SPEC.md.
// Light mode only — dark mode is intentionally excluded from Version One.
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#FAFAFA",
        surface: {
          DEFAULT: "#FFFFFF",
          secondary: "#F4F4F5",
        },
        text: {
          primary: "#111111",
          secondary: "#666666",
        },
        border: {
          DEFAULT: "#E5E7EB",
        },
        accent: {
          DEFAULT: "#2563EB",
          hover: "#EAF2FF",
        },
        success: "#22C55E",
        warning: "#F59E0B",
        error: "#EF4444",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "8px",
        md: "10px",
        lg: "14px",
        xl: "18px",
      },
      spacing: {
        18: "4.5rem",
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(17, 17, 17, 0.04)",
        panel: "0 1px 3px rgba(17, 17, 17, 0.06)",
        popover: "0 8px 24px rgba(17, 17, 17, 0.10)",
      },
      transitionDuration: {
        DEFAULT: "180ms",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "fade-slide-up": {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 200ms ease-out",
        "fade-slide-up": "fade-slide-up 220ms ease-out",
      },
    },
  },
  plugins: [],
} satisfies Config;
