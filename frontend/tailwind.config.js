/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#191919', // Perplexity-like dark background
        card: '#202020',       // Slightly lighter for cards
        muted: '#9ca3af',      // Muted text
        primary: '#0ea5e9',    // Sky blue accent
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-merriweather)', 'serif'],
      },
    },
  },
  plugins: [],
}
