/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        jungle: {
          50: '#f1f8e9',
          100: '#dcedc8',
          200: '#c5e1a5',
          300: '#aed581',
          400: '#9ccc65',
          500: '#7cb342',
          600: '#689f38',
          700: '#558b2f',
          800: '#33691e',
          900: '#1b5e20',
          950: '#0a1f0a'
        },
        lava: {
          400: '#ff6f00',
          500: '#ff8f00',
          600: '#e65100',
          700: '#bf360c'
        },
        amber: {
          glow: '#ffc107'
        }
      },
      fontFamily: {
        display: ['"Cinzel"', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'scan': 'scan 4s ease-in-out infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' }
        },
        scan: {
          '0%, 100%': { transform: 'translateY(-100%)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(100%)' }
        }
      },
      backgroundImage: {
        'jungle-gradient': 'linear-gradient(135deg, #0a1f0a 0%, #1b5e20 50%, #33691e 100%)',
        'volcanic': 'linear-gradient(135deg, #1a0a0a 0%, #bf360c 50%, #ff6f00 100%)',
        'amber-glow': 'radial-gradient(circle at center, #ffc107 0%, transparent 70%)'
      }
    }
  },
  plugins: []
}
