/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        qbi: {
          bg: '#F4F6F9',
          surface: '#FFFFFF',
          border: '#E5E8EF',
          primary: '#2E74FF',
          primaryHover: '#1E5FE0',
          primaryLight: '#EBF2FF',
          dark: '#1D2129',
          text: '#4E5969',
          muted: '#86909C',
          green: '#00B42A',
          greenBg: '#E8FFEA',
          amber: '#FF7D00',
          amberBg: '#FFF7E8',
          red: '#F53F3F',
          redBg: '#FFECE8',
        }
      },
      boxShadow: {
        'qbi-card': '0 1px 3px 0 rgba(29, 33, 41, 0.04), 0 1px 2px -1px rgba(29, 33, 41, 0.03)',
        'qbi-card-hover': '0 4px 12px 0 rgba(46, 116, 255, 0.08), 0 1px 3px 0 rgba(29, 33, 41, 0.05)',
      }
    },
  },
  plugins: [],
}
