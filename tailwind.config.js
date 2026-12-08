/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'reach-dark': '#07131A',
        brand: {
          ink: '#0F172A',
          teal: '#0D9488',
          blue: '#2563EB',
          mint: '#5EEAD4',
          surface: '#F8FAFC',
          tint: '#F0FDFA',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 10px 30px -10px rgba(15, 23, 42, 0.08)',
        'card-hover': '0 20px 40px -15px rgba(13, 148, 136, 0.16)',
      },
    },
  },
  plugins: [],
};