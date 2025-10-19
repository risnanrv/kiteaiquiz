/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'kite-beige': '#f4efe7',
        'kite-beige-light': '#e9e1d8',
        'kite-accent': '#8a7469',
        'kite-dark': '#3d2b27',
        'correct': '#22c55e',
        'wrong': '#ef4444',
      },
      fontFamily: {
        'crimson': ['var(--font-crimson-text)', 'serif'],
        'dm-sans': ['var(--font-dm-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
