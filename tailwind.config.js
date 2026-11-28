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
        canvas: {
          DEFAULT: 'var(--color-base)',
          surface: 'var(--color-surface)',
          raised: 'var(--color-surface-raised)',
          border: 'var(--color-border)',
        },
        accent: {
          silver: '#E0E7FF',
          blue: '#38BDF8',
          electric: '#60A5FA',
          lime: '#C6FF3D',
          emerald: '#10B981',
          purple: '#A855F7',
          orange: '#F97316',
          red: '#EF4444',
        },
        rank: {
          expert: '#3B82F6', // Codeforces Expert Blue
          knight: '#F59E0B', // LeetCode Knight Orange/Gold
          codechef: '#9333EA', // 4-star Purple
          eolymp: '#10B981', // Expert Green/Teal
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        }
      }
    },
  },
  plugins: [],
}
