import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
<<<<<<< HEAD
        planetarium: {
          green: "#2A6C12",
          "green-light": "#98FF72",
          purple: "#7A5AF8",
          pink: "#FE3278",
          yellow: "#FCD451",
          "gray-25": "#FCFCFC",
          "gray-200": "#E2E1E8",
          "gray-bg": "#E5E5E5",
          "gray-bg-alt": "#F1F2F3",
          "gray-card": "#F5F5F5",
          "text-dark": "#232428",
          "text-muted": "#82858F",
          "text-gray": "#8D8D8D",
          "text-secondary": "#414F58",
          "text-light": "#ABABAB",
          "black-bg": "#19181F",
        },
=======
        'planet-green': {
          DEFAULT: '#2A6C12',
          light: '#98FF72',
        },
        'planet-purple': '#7A5AF8',
        'planet-pink': '#FE3278',
        'planet-yellow': '#FCD451',
        'planet-dark': '#232428',
        'planet-gray': '#82858F',
        'planet-border': '#E2E1E8',
        'planet-bg': '#FCFCFC',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'asap': ['Asap', 'sans-serif'],
>>>>>>> d0b5e8e40a54010bdf1c3705fd2946c3a7a55200
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
<<<<<<< HEAD
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        asap: ["Asap", "sans-serif"],
      },
=======
>>>>>>> d0b5e8e40a54010bdf1c3705fd2946c3a7a55200
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
