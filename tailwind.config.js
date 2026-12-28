/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101827',
          deep: '#0C121E',
          soft: '#141D2E',
          border: '#253147',
        },
        charcoal: {
          DEFAULT: '#171C2B',
          deep: '#111318',
          soft: '#1E2538',
        },
        almostBlack: '#111318',
        slateNavy: {
          DEFAULT: '#1C2436',
          light: '#242F46',
          border: '#2C3852',
        },
        cream: {
          DEFAULT: '#F4EFE8',
          deep: '#EAE2D7',
        },
        softLavender: {
          DEFAULT: '#E9E5F5',
          lilac: '#DCD5F0',
        },
        powderBlue: {
          DEFAULT: '#E5EDF7',
          deep: '#D5E2F2',
        },
        periwinkle: '#A7B5F5',
        electric: {
          DEFAULT: '#668CFF',
          light: '#91AEFF',
          dark: '#3B63D6',
        },
        violetSoft: {
          DEFAULT: '#8B7CFF',
          light: '#AEA2FF',
          dark: '#6353D4',
        },
        softGrey: {
          DEFAULT: '#E9EBEF',
          border: '#D6DAE2',
        },
        steel: {
          DEFAULT: '#8FA7C5',
          light: '#B0C4DC',
          dark: '#526A88',
        },
        lavender: {
          DEFAULT: '#A99CE8',
          light: '#CAC1F5',
          dark: '#6D5FC0',
        },
        silver: {
          DEFAULT: '#E6EAF2',
          muted: '#A6B0C3',
          subtle: '#7B879E',
        },
        offwhite: {
          DEFAULT: '#F4EFE8',
          warm: '#EAE2D7',
          ink: '#101827',
          muted: '#4B5568',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glass: '0 28px 72px -18px rgba(4, 8, 18, 0.65), inset 0 1px 0 rgba(230, 234, 242, 0.14)',
        soft: '0 20px 48px -20px rgba(16, 24, 39, 0.12)',
        glowBlue: '0 0 40px -12px rgba(102, 140, 255, 0.45)',
      },
    },
  },
  plugins: [],
};
