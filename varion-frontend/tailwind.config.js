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
          bg: '#030712',
          bgSurface: '#080D1A',
          panel: 'rgba(8, 13, 26, 0.85)',
          panelElevated: 'rgba(15, 23, 42, 0.90)',
          border: '#1E293B',
          borderSubtle: '#0F172A',
          borderActive: '#00F0FF',
          // Core Design Palette
          cyan: '#00F0FF',
          violet: '#8B5CF6',
          amber: '#F59E0B',
          crimson: '#EF4444',
          emerald: '#10B981',
          accent: '#00F0FF',
          accentCyan: '#00F0FF',
          textMuted: '#64748B',
          textSecondary: '#94A3B8',
          textPrimary: '#F1F5F9',
          // Severity
          critical: '#EF4444',
          high: '#F59E0B',
          warning: '#F59E0B',
          nominal: '#10B981',
          info: '#00F0FF',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        'panel': '8px',
        'panel-sm': '6px',
        'panel-lg': '12px'
      },
      boxShadow: {
        'panel': '0 4px 24px -2px rgba(0, 0, 0, 0.75)',
        'accent-focus': '0 0 0 2px #00F0FF',
        'glow-cyan': '0 0 20px rgba(0, 240, 255, 0.35)',
        'glow-violet': '0 0 20px rgba(139, 92, 246, 0.35)',
        'glow-crimson': '0 0 20px rgba(239, 68, 68, 0.35)',
      }
    },
  },
  plugins: [],
}
