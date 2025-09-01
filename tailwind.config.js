/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'serif': ['Merriweather', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          'deep-indigo': '#2E1065',
          'royal-plum': '#4C1D95',
        },
        heritage: {
          'gold': '#F5C542',
        },
        warm: {
          'sand': '#FFF8E7',
        },
        raga: {
          'coral': '#FF6F61',
        },
        raag: {
          'mint': '#C7F9E9',
        },
        neutral: {
          'ink': '#0F0F14',
        },
        off: {
          'white': '#FAFAF5',
        }
      },
      backgroundImage: {
        'raga-dawn': 'radial-gradient(circle at 30% 20%, rgba(245, 197, 66, 0.2) 0%, transparent 50%), linear-gradient(135deg, #2E1065 0%, #4C1D95 100%)',
        'mehfil-sunset': 'linear-gradient(135deg, #2E1065 0%, #FF6F61 50%, #F5C542 100%)',
      },
      boxShadow: {
        'indigo': '0 20px 25px -5px rgba(46, 16, 101, 0.1), 0 10px 10px -5px rgba(46, 16, 101, 0.04)',
        'plum': '0 20px 25px -5px rgba(76, 29, 149, 0.1), 0 10px 10px -5px rgba(76, 29, 149, 0.04)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'shimmer': 'shimmer 2s infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'gentle-wave': 'gentle-wave 8s ease-in-out infinite',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      }
    },
  },
  plugins: [],
}