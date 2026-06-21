/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0052cc',
          dark: '#003a8f',
          light: '#e8f1ff',
        },
        accent: {
          DEFAULT: '#059669',
          dark: '#047857',
          light: '#ecf5f1',
        },
        purple: {
          DEFAULT: '#7c3aed',
          light: '#f3e8ff',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
