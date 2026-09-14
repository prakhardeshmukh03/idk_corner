import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: '#D4537E',
          violet: '#7F77DD',
          coral: '#D85A30',
          gold: '#F5B942',
          dark: '#0F0E11',
          charcoal: '#1A191E',
          muted: '#2A2830',
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
        accent: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        'twinkle': {
          '0%, 100%': { opacity: '0' },
          '50%': { opacity: '1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'twinkle': 'twinkle 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
      },
      backgroundImage: {
        'glow-pink': 'radial-gradient(circle, rgba(212,83,126,0.3) 0%, transparent 70%)',
        'glow-violet': 'radial-gradient(circle, rgba(127,119,221,0.3) 0%, transparent 70%)',
        'glow-gold': 'radial-gradient(circle, rgba(245,185,66,0.2) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
};
export default config;
