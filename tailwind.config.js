/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      xs: '360px',   // small Android phones
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
    extend: {
      fontFamily: {
        gujarati: ['Noto Sans Gujarati', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        // Used for bottom-sheet modal — comes fully from bottom edge
        sheetUp: {
          '0%':   { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        toastIn: {
          '0%':   { opacity: '0', transform: 'translateY(-16px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        fadeIn:          'fadeIn 0.45s ease-out forwards',
        slideUp:         'slideUp 0.5s ease-out forwards',
        'slideUp-delay': 'slideUp 0.5s ease-out 0.15s both',
        'slideUp-delay2':'slideUp 0.5s ease-out 0.3s both',
        sheetUp:         'sheetUp 0.35s cubic-bezier(0.32, 0.72, 0, 1) forwards',
        toastIn:         'toastIn 0.28s ease-out forwards',
      },
    },
  },
  plugins: [],
};
