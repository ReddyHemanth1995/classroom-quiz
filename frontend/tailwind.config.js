/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#137fec",
        "background-light": "#ffffff",
        "background-dark": "#101922",
        "surface-light": "#ffffff",
        "surface-dark": "#1b252f",
        apple: {
          blue: '#007AFF',
          'blue-light': '#5AC8FA',
          gray: '#8E8E93',
          'gray-2': '#AEAEB2',
          'gray-5': '#E5E5EA',
          'gray-6': '#F2F2F7',
          black: '#1C1C1E',
          red: '#FF3B30',
          green: '#34C759',
        }
      },
      fontFamily: {
        display: ["Lexend", "sans-serif"],
        sans: ['Noto Sans', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'apple': '0 4px 24px rgba(0, 0, 0, 0.08)',
        'apple-sm': '0 2px 12px rgba(0, 0, 0, 0.06)',
      }
    },
  },
  plugins: [],
}
