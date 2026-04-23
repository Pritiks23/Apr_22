module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          green: '#00FF41',
          greenLight: '#39FF14',
          greenDark: '#00CC33',
        },
        corp: {
          black: '#000000',
          charcoal: '#0F0F0F',
          darkgray: '#1A1A1A',
          medgray: '#2D2D2D',
          lightgray: '#404040',
          white: '#F5F5F5',
          blue: '#0B5EFF',
          blueDark: '#0A47CC',
          purple: '#6C5CE7',
          cyan: '#00D4FF',
        },
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          900: '#082f49',
        },
      },
      animation: {
        pulse: 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        glow: 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px #00FF41, 0 0 10px #00FF41' },
          '50%': { boxShadow: '0 0 10px #00FF41, 0 0 20px #39FF14' },
        },
      },
    },
  },
  plugins: [],
}
