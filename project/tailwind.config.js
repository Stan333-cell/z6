/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neutral: {
          750: '#323232',
          850: '#1f1f1f',
          950: '#0a0a0a',
        },
        emerald: {
          DEFAULT: '#00A86B',
          dark: '#007F5F',
        },
        charcoal: {
          DEFAULT: '#1A1A1A',
          dark: '#0C0C0C',
          mid: '#2E2E2E',
        },
        silver: {
          DEFAULT: '#B0B0B0',
          light: '#C8C8C8',
          dark: '#808080',
        },
        gold: {
          DEFAULT: '#E4B12F',
          light: '#F9C642',
        },
      },
      backgroundImage: {
        'gradient-flow': 'linear-gradient(180deg, #0C0C0C 0%, #1A1A1A 35%, #2E2E2E 70%, #0C0C0C 100%)',
        'silver-wash': 'linear-gradient(135deg, #2E2E2E 0%, #B0B0B0 50%, #2E2E2E 100%)',
        'emerald-glow': 'linear-gradient(145deg, #00A86B, #007F5F)',
      },
      boxShadow: {
        'emerald-glow': '0 0 15px rgba(0,168,107,0.3)',
        'emerald-glow-lg': '0 0 25px rgba(0,168,107,0.5)',
        'silver-glow': '0 0 20px rgba(176,176,176,0.2)',
      },
    },
  },
  plugins: [],
};
