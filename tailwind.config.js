/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#121826',
      },
      // Sarv animations ithe define kara
      animation: {
        'splash-reveal': 'brand-reveal 1.5s ease-out forwards',
        'scroll': 'scroll 30s linear infinite',
      },
      // Sarv keyframes ithe define kara
      keyframes: {
        'brand-reveal': {
          '0%': { opacity: '0', transform: 'translateY(15px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}