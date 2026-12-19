/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        velvet: {
          950: '#0B0D14',
          900: '#111420',
          850: '#171B2B',
          800: '#1E2338',
        },
        mahogany: {
          900: '#241318',
          800: '#2E1A20',
        },
        silver: {
          DEFAULT: '#C8D0DF',
          light: '#E6EBF4',
          dim: '#8A93A8',
        },
        crimson: {
          DEFAULT: '#B81D3A',
          dark: '#8A1129',
          deep: '#5E0A1C',
          bright: '#D93555',
        },
        blush: {
          DEFAULT: '#F2A6B8',
          light: '#FBD5DE',
          deep: '#D97A92',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        lantern: '0 0 40px rgba(184, 29, 58, 0.25), 0 0 80px rgba(200, 208, 223, 0.08)',
        'card-glow': '0 0 0 1px rgba(184, 29, 58, 0.4), 0 8px 32px rgba(184, 29, 58, 0.15)',
      },
    },
  },
  plugins: [],
};
