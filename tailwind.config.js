/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 20px 40px -20px rgba(56, 189, 248, 0.45)',
      },
      backgroundImage: {
        // Dark: subtle tint only — base is solid slate-950 in page wrapper for readability
        'app-dark':
          'radial-gradient(ellipse 120% 80% at 100% 0%, rgb(30 58 138 / 0.35), rgb(15 23 42) 50%, rgb(2 6 23) 100%)',
      },
    },
  },
  plugins: [],
}

