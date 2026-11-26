import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdf8ef',
          100: '#f9eed5',
          200: '#f2daa8',
          300: '#e9c175',
          400: '#d4af6e',
          500: '#c49a55',
          600: '#a67c3d',
          700: '#8a6232',
          800: '#714f2d',
          900: '#5e4228',
          950: '#352114',
        },
        navy: {
          50: '#eef2f7',
          100: '#d5dde9',
          200: '#afbdd5',
          300: '#8499bb',
          400: '#6179a0',
          500: '#475e84',
          600: '#384b6b',
          700: '#2d3c56',
          800: '#1b263a',
          900: '#111b2e',
          950: '#0a1120',
        },
        cream: {
          50: '#fbfaf7',
          100: '#f5f3ed',
          200: '#ebe7db',
          300: '#ddd6c4',
          400: '#cbc0a7',
          500: '#b9a98e',
        },
        charcoal: {
          800: '#1e2a3f',
          900: '#172033',
          950: '#0f1724',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
