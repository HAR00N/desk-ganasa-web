/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f7f7f5',
          100: '#ecece7',
          200: '#d6d6cc',
          300: '#b6b6a9',
          400: '#8a8a7a',
          500: '#6a6a5b',
          600: '#4e4e43',
          700: '#3a3a33',
          800: '#262620',
          900: '#151511',
        },
        sun: {
          50: '#fff9ef',
          100: '#fbeed6',
          200: '#f3d9a7',
          300: '#e3bd74',
          400: '#cfa34d',
          500: '#b6862f',
          600: '#8e6a25',
          700: '#6c4f1c',
          800: '#4e3913',
          900: '#33260c',
        },
        leaf: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
      },
      fontFamily: {
        display: ['"Pretendard Variable"', 'sans-serif'],
        body: ['"Pretendard Variable"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 12px 30px rgba(21, 21, 17, 0.12)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        floaty: 'floaty 4s ease-in-out infinite',
        fadeUp: 'fadeUp 0.6s ease-out both',
      },
    },
  },
  plugins: [],
}
