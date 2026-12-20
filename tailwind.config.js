/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#090C14',
        paper: '#0E1424',
        ink: {
          DEFAULT: '#F1F5FA',
          soft: '#C5D5EA',
          muted: '#8FA5C4',
        },
        burgundy: {
          DEFAULT: '#C51F36',
          deep: '#8B1428',
          wash: 'rgba(197, 31, 54, 0.12)',
        },
        saffron: {
          DEFAULT: '#F2C14E',
          deep: '#D9A32C',
          wash: 'rgba(242, 193, 78, 0.14)',
        },
        terracotta: {
          DEFAULT: '#E53950',
          deep: '#C51F36',
          wash: 'rgba(229, 57, 80, 0.14)',
        },
        violet: {
          DEFAULT: '#A9D5FF',
          deep: '#287BDB',
          wash: 'rgba(169, 213, 255, 0.12)',
        },
        botanical: {
          DEFAULT: '#2E7D4F',
          deep: '#1D5C3A',
          wash: 'rgba(46, 125, 79, 0.14)',
        },
        midnight: {
          DEFAULT: '#07152E',
          deep: '#0B2450',
          blue: '#1455A0',
          electric: '#287BDB',
          ice: '#A9D5FF',
          snow: '#F1F5FA',
          void: '#05070D',
        },
      },
      fontFamily: {
        display: ['Alexandria', 'sans-serif'],
        body: ['"IBM Plex Sans Arabic"', 'sans-serif'],
        letter: ['Amiri', 'serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'sway': {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'sway-wide': {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
        'hair': {
          '0%, 100%': { transform: 'skewX(0deg)' },
          '50%': { transform: 'skewX(-1.2deg)' },
        },
        'petal-drift': {
          '0%': { transform: 'translate3d(0, -10vh, 0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.85' },
          '100%': { transform: 'translate3d(var(--drift, 40px), 110vh, 0) rotate(540deg)', opacity: '0' },
        },
        'bloom': {
          '0%': { transform: 'scale(0.2) rotate(-25deg)', opacity: '0' },
          '60%': { opacity: '1' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        'burst': {
          '0%': { transform: 'translate(0,0) scale(0.4) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translate(var(--tx), var(--ty)) scale(1) rotate(200deg)', opacity: '0' },
        },
        'breathe': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.03)' },
        },
        'bar': {
          '0%, 100%': { transform: 'scaleY(0.3)' },
          '50%': { transform: 'scaleY(1)' },
        },
        'shimmer': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' },
        },
        'caret': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'star-shimmer': {
          '0%, 100%': { opacity: '0.75', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
        'twinkle': {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        'garland-pulse': {
          '0%': { offsetDistance: '0%' },
          '100%': { offsetDistance: '100%' },
        },
        'snow-fall': {
          '0%': { transform: 'translate3d(0, -8vh, 0)', opacity: '0' },
          '10%': { opacity: '0.7' },
          '90%': { opacity: '0.5' },
          '100%': { transform: 'translate3d(var(--drift, 20px), 108vh, 0)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 1.1s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 1.4s ease both',
        'sway': 'sway 7s ease-in-out infinite',
        'sway-wide': 'sway-wide 9s ease-in-out infinite',
        'hair': 'hair 8s ease-in-out infinite',
        'petal-drift': 'petal-drift 18s linear infinite',
        'bloom': 'bloom 1.2s cubic-bezier(0.22, 1, 0.36, 1) both',
        'burst': 'burst 1.4s ease-out forwards',
        'breathe': 'breathe 6s ease-in-out infinite',
        'bar': 'bar 1s ease-in-out infinite',
        'shimmer': 'shimmer 3.2s ease-in-out infinite',
        'caret': 'caret 1s steps(1) infinite',
        'star-shimmer': 'star-shimmer 3s ease-in-out infinite',
        'twinkle': 'twinkle 2.6s ease-in-out infinite',
        'garland-pulse': 'garland-pulse 5s linear infinite',
        'snow-fall': 'snow-fall linear infinite',
      },
    },
  },
  plugins: [],
};
