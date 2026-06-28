/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        secondary: '#06B6D4',
        accent: '#38BDF8',
        bg: '#020617',
        surface: 'rgba(255,255,255,0.08)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(56,189,248,0.15)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(56,189,248,0.18, 0.5), transparent 35%), linear-gradient(180deg, rgba(2,6,23,0.95), rgba(3,18,45,0.95))',
      },
    },
  },
  plugins: [],
};
