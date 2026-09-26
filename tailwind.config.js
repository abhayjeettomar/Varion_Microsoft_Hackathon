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
        fluent: {
          blue: {
            DEFAULT: '#0F6CBD',
            hover: '#115EA3',
            pressed: '#0C3B5E',
            subtle: '#EFF6FC',
            darksubtle: 'rgba(15, 108, 189, 0.15)'
          },
          severity: {
            high: '#D13438',
            highBg: '#FDF3F4',
            highDarkBg: '#3B1C24',
            med: '#D97706',
            medBg: '#FFFBEB',
            medDarkBg: '#382D18',
            low: '#0F6CBD',
            lowBg: '#EFF6FC',
            lowDarkBg: '#1C2A3D'
          }
        }
      },
      fontFamily: {
        sans: ['Segoe UI', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'sans-serif'],
        mono: ['Cascadia Code', 'Consolas', 'Courier New', 'monospace']
      }
    },
  },
  plugins: [],
}
