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
        background: '#090D14',
        surface: {
          DEFAULT: '#111823',
          card: '#141C2B',
          hover: '#1B2538',
          border: '#1F2C42',
        },
        fiesta: {
          blue: '#1E6091',
          accent: '#2A9D8F',
          gold: '#E9C46A',
          amber: '#F4A261',
          danger: '#E76F51',
          success: '#2EC4B6',
          dark: '#0B0F17'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 25px -5px rgba(42, 157, 143, 0.3)',
        'glow-success': '0 0 20px -5px rgba(46, 196, 182, 0.4)',
        'glow-card': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
