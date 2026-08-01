/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0A0B10',
        steel: '#141620',
        panel: '#1A1D29',
        mist: '#E7E6E1',
        wire: '#6E7A8A',
        violet: {
          DEFAULT: '#8B5CF6',
          soft: '#A78BFA',
          dim: '#4C3A8C',
        },
        ember: {
          DEFAULT: '#FF7A45',
          soft: '#FFA477',
          dim: '#8C4A2C',
        },
      },
      fontFamily: {
        display: ['"Vazirmatn"', 'sans-serif'],
        body: ['"Vazirmatn"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
