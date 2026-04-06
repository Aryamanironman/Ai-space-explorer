/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'monospace'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        'neon-blue': '#00d4ff',
        'neon-purple': '#a855f7',
        'neon-pink': '#ec4899',
        'neon-green': '#00ff88',
        'space-dark': '#020010',
        'space-mid': '#0a0025',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'spiral-pulse': 'spiralPulse 3s ease-in-out infinite',
        'neon-pulse': 'neonPulse 2s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
