import type { Config } from "tailwindcss";

/**
 * Design tokens ported verbatim from the Google Stitch export.
 * Editing colors / spacing / fonts here updates the whole site.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "tertiary-fixed-dim": "#c0c1ff",
        "surface-tint": "#4d44e3",
        "inverse-surface": "#213145",
        "surface-dim": "#cbdbf5",
        "on-primary": "#ffffff",
        "primary-fixed-dim": "#c3c0ff",
        "surface-container-lowest": "#ffffff",
        "primary-fixed": "#e2dfff",
        "outline-variant": "#c7c4d8",
        secondary: "#006591",
        "on-tertiary-fixed": "#07006c",
        background: "#f8f9ff",
        "error-container": "#ffdad6",
        "on-tertiary-container": "#d9d8ff",
        "surface-variant": "#d3e4fe",
        "on-primary-fixed-variant": "#3323cc",
        "inverse-on-surface": "#eaf1ff",
        "primary-container": "#4f46e5",
        "surface-container-low": "#eff4ff",
        "secondary-fixed-dim": "#89ceff",
        "on-error-container": "#93000a",
        "on-secondary-fixed": "#001e2f",
        outline: "#777587",
        "inverse-primary": "#c3c0ff",
        "tertiary-container": "#4b4dd8",
        "surface-container-high": "#dce9ff",
        "surface-container-highest": "#d3e4fe",
        tertiary: "#3130c0",
        "tertiary-fixed": "#e1e0ff",
        "on-secondary-container": "#004666",
        "on-secondary-fixed-variant": "#004c6e",
        "on-primary-container": "#dad7ff",
        "on-secondary": "#ffffff",
        "surface-container": "#e5eeff",
        "on-error": "#ffffff",
        "on-background": "#0b1c30",
        "on-tertiary": "#ffffff",
        "on-tertiary-fixed-variant": "#2f2ebe",
        "on-surface": "#0b1c30",
        "secondary-container": "#39b8fd",
        "on-surface-variant": "#464555",
        "secondary-fixed": "#c9e6ff",
        error: "#ba1a1a",
        surface: "#f8f9ff",
        "surface-bright": "#f8f9ff",
        primary: "#3525cd",
        "on-primary-fixed": "#0f0069",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      spacing: {
        "margin-mobile": "16px",
        "stack-sm": "8px",
        "margin-desktop": "32px",
        gutter: "24px",
        "container-max-width": "1440px",
        "stack-md": "16px",
        unit: "4px",
        "stack-lg": "32px",
      },
      // maxWidth does not inherit from `spacing` by default in Tailwind,
      // so the container token is added explicitly here.
      maxWidth: {
        "container-max-width": "1440px",
      },
      fontFamily: {
        "body-md": ["Inter", "sans-serif"],
        "body-sm": ["Inter", "sans-serif"],
        "headline-lg": ["Plus Jakarta Sans", "sans-serif"],
        "headline-lg-mobile": ["Plus Jakarta Sans", "sans-serif"],
        "headline-md": ["Plus Jakarta Sans", "sans-serif"],
        "label-md": ["Inter", "sans-serif"],
        "label-sm": ["Inter", "sans-serif"],
        "body-lg": ["Inter", "sans-serif"],
        "display-lg": ["Plus Jakarta Sans", "sans-serif"],
      },
      fontSize: {
        "body-md": ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "1.5", fontWeight: "400" }],
        "headline-lg": [
          "32px",
          { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "700" },
        ],
        "headline-lg-mobile": ["24px", { lineHeight: "1.2", fontWeight: "700" }],
        "headline-md": ["24px", { lineHeight: "1.3", fontWeight: "600" }],
        "label-md": [
          "14px",
          { lineHeight: "1", letterSpacing: "0.02em", fontWeight: "600" },
        ],
        "label-sm": [
          "12px",
          { lineHeight: "1", letterSpacing: "0.05em", fontWeight: "500" },
        ],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "display-lg": [
          "48px",
          { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries"),
  ],
};

export default config;
