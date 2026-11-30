/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        industrial: {
          950: '#070a11',
          900: '#0b0f19',
          850: '#111726',
          800: '#172033',
          700: '#1e293b',
          600: '#334155',
          500: '#475569',
          400: '#64748b',
        },
        amber: {
          accent: '#f59e0b',
          glow: '#fbbf24',
          dark: '#d97706',
        },
        cargo: {
          orange: '#ea580c',
          blue: '#1d4ed8',
        },
        whatsapp: {
          green: '#25d366',
          hover: '#1ebe5d',
          dark: '#128c7e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Montserrat', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
