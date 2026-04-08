/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#121826', // Add this for future dark screens
      },
      // 1. DEFINE KEYFRAMES: Small lift-up and fade-in
      keyframes: {
        'brand-reveal': {
          '0%': { opacity: 0, transform: 'translateY(15px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      // 2. DEFINE ANIMATION TIMING: 1.5s duration smooth ease
      animation: {
        'splash-reveal': 'brand-reveal 1.5s ease-out forwards',
      },
    },
  },
  plugins: [],
}