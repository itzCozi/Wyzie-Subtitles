/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1545b9',
        },
        mono: { background: '#0b0b0b', card: '#111', accent: '#181818' },
        type: { emphasized: '#e0e0e0', subheader: '#d0d0d0', dimmed: '#c0c0c0', footer: '#6b7280' },
        border: {
          light: '#dadada',
          dark: '#202020',
        },
      },
    },
  },
  plugins: [],
};
