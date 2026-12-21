import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF8F5',
        paper: '#FFFFFF',
        navy: {
          DEFAULT: '#0F172A',
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
          950: '#080D1A',
        },
        cobalt: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
          950: '#082F49',
        },
        silver: {
          100: '#F8FAFC',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'Cambria', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 14px 34px -18px rgba(15, 23, 42, 0.16)',
        lift: '0 28px 70px -28px rgba(15, 23, 42, 0.28)',
        glow: '0 18px 46px -18px rgba(2, 132, 199, 0.42)',
        silver: 'inset 0 1px 0 rgba(255, 255, 255, 0.9)',
        'silver-lg': '0 0 0 1px #CBD5E1, 0 26px 60px -30px rgba(15, 23, 42, 0.30)',
      },
      backgroundImage: {
        'mesh-soft':
          'radial-gradient(52% 48% at 12% 8%, rgba(56, 189, 248, 0.11) 0%, rgba(56, 189, 248, 0) 68%), radial-gradient(42% 44% at 88% 18%, rgba(14, 165, 233, 0.08) 0%, rgba(14, 165, 233, 0) 70%), linear-gradient(180deg, #FFFFFF 0%, #FAF8F5 100%)',
        'mesh-cobalt':
          'radial-gradient(60% 80% at 10% 0%, rgba(56, 189, 248, 0.22) 0%, rgba(56, 189, 248, 0) 60%), radial-gradient(45% 60% at 95% 100%, rgba(3, 105, 161, 0.35) 0%, rgba(3, 105, 161, 0) 70%), linear-gradient(135deg, #0F172A 0%, #0C4A6E 100%)',
        'cobalt-sheen': 'linear-gradient(110deg, #0F172A 0%, #0369A1 58%, #0284C7 100%)',
        'paper-grid':
          'linear-gradient(rgba(15, 23, 42, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 23, 42, 0.045) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-28': '28px 28px',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(0.85)', opacity: '0.7' },
          '70%': { transform: 'scale(2.1)', opacity: '0' },
          '100%': { transform: 'scale(2.1)', opacity: '0' },
        },
        'drift-slow': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(0, -14px, 0) scale(1.03)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        'drift-slow': 'drift-slow 9s ease-in-out infinite',
        shimmer: 'shimmer 2.4s linear infinite',
      },
      letterSpacing: {
        'tightest': '-0.045em',
      },
    },
  },
  plugins: [],
} satisfies Config;
