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
        background: 'var(--color-bg-main, #10002B)',
        surface: {
          DEFAULT: 'var(--color-bg-card, #240046)',
          card: 'var(--color-bg-card, #240046)',
          hover: 'var(--color-bg-card-hover, #2F0558)',
          inner: 'var(--color-bg-card-inner, #170030)',
          border: 'var(--color-border-card, #3C096C)',
          subtle: 'var(--color-border-subtle, #5A189A)',
        },
        brand: {
          purple: '#3C096C',
          dark: '#240046',
          violet: '#5A189A',
          amethyst: '#7B2CBF',
          lavender: '#9D4EDD',
          light: '#C77DFF',
          glow: '#E0AAFF'
        },
        fiesta: {
          blue: '#1E6091',
          accent: '#7B2CBF',
          gold: '#E9C46A',
          amber: '#F4A261',
          danger: '#E76F51',
          success: '#10B981',
          dark: '#10002B'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glow-purple': '0 0 25px -5px rgba(123, 44, 191, 0.45)',
        'glow-success': '0 0 20px -5px rgba(16, 185, 129, 0.4)',
        'glow-card': '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
      }
    },
  },
  plugins: [],
}
