/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#5A1E2E',
          dark: '#441421',
          deep: '#240A12',
          tint: '#F6ECEF',
        },
        canvas: {
          DEFAULT: '#FBF9F5',
          warm: '#F4EFE6',
        },
        ink: '#1B1416',
        muted: '#6B5B5F',
        accent: {
          DEFAULT: '#C89B54',
          light: '#DFBC82',
          dark: '#A67C3A',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 18px 45px -18px rgba(36, 10, 18, 0.16)',
        gold: '0 10px 30px -10px rgba(200, 155, 84, 0.35)',
      },
    },
  },
  plugins: [],
};
