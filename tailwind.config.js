/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fcfaf6',
          100: '#f8f4ee',
          200: '#f4eee5',
          300: '#e8decb',
          400: '#e3d8ca',
          500: '#6e5a4d',
          600: '#4a2c20',
          700: '#3b2a20',
          800: '#2d2018',
          900: '#1f1610',
          accent: '#a45a47',
          terracotta: '#a45a47',
          espresso: '#3b2a20',
          mocha: '#4a2c20',
          sand: '#e8decb',
        },
        dark: {
          bg: '#f8f4ee',
          card: '#ffffff',
          border: '#e3d8ca',
          hover: '#f4eee5',
        },
        beige: {
          50: '#fcfaf6',
          100: '#f8f4ee',
          200: '#f4eee5',
          300: '#e8decb',
          400: '#e3d8ca',
          500: '#c2b3a1',
          600: '#948068',
          700: '#6e5a4d',
          800: '#4a2c20',
          900: '#3b2a20',
          950: '#2d2018',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'typing': 'typing 3.5s steps(40, end), blink-caret .75s step-end infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 15px rgba(59, 42, 32, 0.15)' },
          '100%': { boxShadow: '0 0 30px rgba(164, 90, 71, 0.25)' },
        }
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(59, 42, 32, 0.08)',
        'glass-light': '0 8px 32px 0 rgba(227, 216, 202, 0.3)',
        'neon': '0 0 20px rgba(59, 42, 32, 0.15), 0 0 40px rgba(164, 90, 71, 0.1)',
      }
    },
  },
  plugins: [],
}
