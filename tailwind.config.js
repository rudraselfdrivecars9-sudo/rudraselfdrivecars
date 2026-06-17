/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Luxury Gold
        gold: {
          DEFAULT: '#D4AF37',
          50: '#fbf6e6',
          100: '#f6e9bf',
          200: '#eed583',
          300: '#e6c14a',
          400: '#dcb02f',
          500: '#D4AF37',
          600: '#b8941f',
          700: '#8c6f17',
          800: '#5f4b0f',
          900: '#3a2d08',
        },
        // Deep Maroon / Dark Burgundy
        maroon: {
          DEFAULT: '#5C0A1E',
          50: '#fbe9ed',
          100: '#f3c2cd',
          200: '#e07f96',
          300: '#c44964',
          400: '#9e2740',
          500: '#7A1428',
          600: '#5C0A1E',
          700: '#470715',
          800: '#33040e',
          900: '#1f0207',
        },
        burgundy: {
          DEFAULT: '#3D0712',
          900: '#2a040c',
        },
        ink: {
          DEFAULT: '#0B0B0D',
          800: '#121215',
          700: '#1a1a1f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Playfair Display"', 'Poppins', 'serif'],
        heading: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 20px 60px -20px rgba(0,0,0,0.6)',
        gold: '0 10px 40px -8px rgba(212,175,55,0.45)',
        'gold-sm': '0 4px 18px -4px rgba(212,175,55,0.35)',
        glass: '0 8px 32px rgba(0,0,0,0.4)',
        'inner-gold': 'inset 0 1px 0 0 rgba(212,175,55,0.25)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #f6e9bf 0%, #D4AF37 45%, #8c6f17 100%)',
        'gold-shine': 'linear-gradient(120deg, #8c6f17 0%, #D4AF37 25%, #f6e9bf 50%, #D4AF37 75%, #8c6f17 100%)',
        'maroon-gradient': 'linear-gradient(135deg, #5C0A1E 0%, #3D0712 60%, #0B0B0D 100%)',
        'hero-overlay':
          'linear-gradient(180deg, rgba(11,11,13,0.72) 0%, rgba(61,7,18,0.72) 55%, rgba(11,11,13,0.92) 100%)',
        'glass-card':
          'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        goldGlow: {
          '0%, 100%': { boxShadow: '0 0 20px -6px rgba(212,175,55,0.4)' },
          '50%': { boxShadow: '0 0 38px 2px rgba(212,175,55,0.7)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.92)', boxShadow: '0 0 0 0 rgba(212,175,55,0.65)' },
          '70%': { transform: 'scale(1)', boxShadow: '0 0 0 16px rgba(212,175,55,0)' },
          '100%': { transform: 'scale(0.92)', boxShadow: '0 0 0 0 rgba(212,175,55,0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 4s linear infinite',
        goldGlow: 'goldGlow 3s ease-in-out infinite',
        pulseRing: 'pulseRing 2.2s infinite',
        marquee: 'marquee 26s linear infinite',
      },
    },
  },
  plugins: [],
}
