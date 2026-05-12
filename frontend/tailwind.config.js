/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Courier New', 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: '#006d34',
          cta: '#00d26a',
          dim: '#2fe378',
          dark: '#005a2b',
          container: '#e7f1e4',
        },
        surface: {
          DEFAULT: '#f3fcef',
          container: '#e7f1e4',
          high: '#e1ebdf',
          highest: '#dce5d9',
          low: '#edf6ea',
          white: '#ffffff',
        },
        outline: {
          DEFAULT: '#6c7b6c',
          variant: '#bbcbba',
        },
      },
      maxWidth: {
        container: '1280px',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
};