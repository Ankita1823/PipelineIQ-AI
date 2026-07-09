import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#5B5FFF",
          50: "#EDEDFF",
          100: "#DCDCFF",
          200: "#B9B9FF",
          300: "#9696FF",
          400: "#7373FF",
          500: "#5B5FFF",
          600: "#2327FF",
          700: "#0005EA",
          800: "#0004B2",
          900: "#00037A",
        },
        secondary: {
          DEFAULT: "#8B5CF6",
          50: "#F5F0FE",
          100: "#EBE0FD",
          200: "#D7C2FB",
          300: "#C3A3F9",
          400: "#AF85F7",
          500: "#8B5CF6",
          600: "#6D28D9",
          700: "#5B21B6",
          800: "#4C1D95",
          900: "#2E1065",
        },
        accent: {
          DEFAULT: "#06B6D4",
          50: "#ECFEFF",
          100: "#CFFAFE",
          200: "#A5F3FC",
          300: "#67E8F9",
          400: "#22D3EE",
          500: "#06B6D4",
          600: "#0891B2",
          700: "#0E7490",
          800: "#155E75",
          900: "#164E63",
        },
        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444",
        background: "#0B1020",
        surface: "#111827",
        card: "#182235",
        border: "#1E2D45",
        muted: "#94A3B8",
        "text-primary": "#F8FAFC",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
        display: ["var(--font-geist)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      animation: {
        aurora: "aurora 15s ease infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.4s ease-out",
        "slide-in-right": "slideInRight 0.3s ease-out",
        "count-up": "countUp 2s ease-out",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "gradient-x": "gradientX 5s ease infinite",
        "spin-slow": "spin 8s linear infinite",
        marquee: "marquee 25s linear infinite",
      },
      keyframes: {
        aurora: {
          "0%, 100%": {
            backgroundPosition: "0% 50%",
            backgroundSize: "400% 400%",
          },
          "50%": {
            backgroundPosition: "100% 50%",
            backgroundSize: "400% 400%",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        countUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(91, 95, 255, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(91, 95, 255, 0.6)" },
        },
        gradientX: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        glow: "0 0 30px rgba(91, 95, 255, 0.4)",
        "glow-sm": "0 0 15px rgba(91, 95, 255, 0.3)",
        "glow-accent": "0 0 30px rgba(6, 182, 212, 0.4)",
        card: "0 4px 24px rgba(0, 0, 0, 0.4)",
        "card-hover": "0 8px 40px rgba(0, 0, 0, 0.6)",
        premium: "0 0 0 1px rgba(91, 95, 255, 0.2), 0 8px 32px rgba(0, 0, 0, 0.4)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "aurora-gradient": "linear-gradient(135deg, #5B5FFF, #8B5CF6, #06B6D4, #5B5FFF)",
        "card-gradient": "linear-gradient(135deg, rgba(24, 34, 53, 0.8), rgba(17, 24, 39, 0.9))",
        "hero-gradient": "radial-gradient(ellipse at 50% 0%, rgba(91, 95, 255, 0.15) 0%, transparent 70%)",
      },
    },
  },
  plugins: [],
};

export default config;
