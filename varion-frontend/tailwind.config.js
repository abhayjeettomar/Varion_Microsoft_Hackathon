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
        varion: {
          bg: '#05080D',
          bgSurface: '#0B1524',
          panel: '#12181F',
          panelElevated: '#1A222D',
          border: '#1E293B',
          borderSubtle: '#162232',
          borderActive: '#0EA5E9',
          accent: '#0EA5E9',
          accentCyan: '#06B6D4',
          textMuted: '#64748B',
          textSecondary: '#94A3B8',
          textPrimary: '#F1F5F9',
          // Severity colors
          critical: '#EF4444',
          high: '#F97316',
          warning: '#EAB308',
          nominal: '#10B981',
          info: '#0284C7'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Cascadia Code"', 'monospace'],
      },
      borderRadius: {
        'panel': '8px',
        'panel-sm': '6px',
        'panel-lg': '10px'
      },
      boxShadow: {
        'panel': '0 4px 20px -2px rgba(0, 0, 0, 0.65)',
        'accent-focus': '0 0 0 2px #0EA5E9',
      }
    },
  },
  plugins: [],
}
