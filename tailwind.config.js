/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F7B3F',
          50: '#E8F6EE',
          100: '#CDEDDA',
          200: '#9BDBB6',
          300: '#69C991',
          400: '#37B76D',
          500: '#0F7B3F',
          600: '#0C6533',
          700: '#0A4F29',
          800: '#07391E',
          900: '#052312',
        },
        dark: {
          DEFAULT: '#0A4F29',
          50: '#E7EEEA',
          700: '#0A4F29',
          800: '#073A1E',
          900: '#052513',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8CB6D',
          dark: '#A9862A',
        },
        slate: {
          950: '#080C0A',
        },
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #0A4F29 0%, #0F7B3F 55%, #37B76D 100%)',
        'gradient-gold': 'linear-gradient(135deg, #A9862A 0%, #D4AF37 50%, #E8CB6D 100%)',
        'gradient-glass': 'linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 100%)',
        'grid-pattern': "linear-gradient(rgba(15,123,63,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(15,123,63,0.08) 1px, transparent 1px)",
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(10, 79, 41, 0.15)',
        premium: '0 20px 60px -15px rgba(10, 79, 41, 0.35)',
        gold: '0 10px 40px -10px rgba(212, 175, 55, 0.45)',
        'inner-glow': 'inset 0 1px 0 0 rgba(255,255,255,0.2)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
        blob: 'blob 12s infinite ease-in-out',
        marquee: 'marquee 30s linear infinite',
        'fade-up': 'fadeUp 0.8s ease forwards',
        shimmer: 'shimmer 2.5s linear infinite',
        'pulse-ring': 'pulseRing 2.4s cubic-bezier(0.4,0,0.6,1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(3deg)' },
        },
        blob: {
          '0%, 100%': { borderRadius: '42% 58% 65% 35% / 45% 40% 60% 55%', transform: 'scale(1)' },
          '33%': { borderRadius: '65% 35% 40% 60% / 55% 65% 35% 45%', transform: 'scale(1.05)' },
          '66%': { borderRadius: '35% 65% 55% 45% / 40% 55% 45% 60%', transform: 'scale(0.97)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: 0.7 },
          '80%, 100%': { transform: 'scale(1.6)', opacity: 0 },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
