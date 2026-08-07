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
          50: '#faf6f0',
          100: '#f4ede2',
          200: '#e8dbca',
          300: '#d9c2a7',
          400: '#c5a37f',
          500: '#b48559',
          600: '#9a6a42',
          700: '#7f5233',
          800: '#68422b',
          900: '#553724',
          accent: '#d97706',
          gold: '#f59e0b',
          amber: '#b45309',
          copper: '#c2410c',
        },
        dark: {
          bg: '#181412',
          card: '#221c18',
          border: '#3d3129',
          hover: '#2a221d',
        },
        beige: {
          50: '#faf6f0',
          100: '#f5efe6',
          200: '#e8dfd1',
          300: '#dfd3c3',
          400: '#cbbba4',
          500: '#b09d84',
          600: '#948068',
          700: '#756451',
          800: '#594a3b',
          900: '#3d3127',
          950: '#181412',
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
          '0%': { boxShadow: '0 0 15px rgba(217, 119, 6, 0.4)' },
          '100%': { boxShadow: '0 0 30px rgba(245, 158, 11, 0.8)' },
        }
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(24, 20, 18, 0.37)',
        'glass-light': '0 8px 32px 0 rgba(180, 133, 89, 0.1)',
        'neon': '0 0 20px rgba(217, 119, 6, 0.4), 0 0 40px rgba(245, 158, 11, 0.2)',
      }
    },
  },
  plugins: [],
}
