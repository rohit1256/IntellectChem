/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 6s ease-in-out infinite',
        'float-fast': 'float 5s ease-in-out infinite',
        'scale-float': 'scaleFloat 7s ease-in-out infinite',
        'scale-float-slow': 'scaleFloat 9s ease-in-out infinite',
        'fade-float': 'fadeFloat 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-25px)' },
        },
        scaleFloat: {
          '0%, 100%': {
            transform: 'scale(1) translateY(0)',
            opacity: '0.4'
          },
          '50%': {
            transform: 'scale(1.15) translateY(-20px)',
            opacity: '0.7'
          },
        },
        fadeFloat: {
          '0%, 100%': {
            transform: 'translateY(0) scale(1)',
            opacity: '0.3'
          },
          '50%': {
            transform: 'translateY(-15px) scale(1.1)',
            opacity: '0.6'
          },
        },
      },
      fontFamily: {
        serif: ['"Times New Roman"', 'Times', 'serif'],
      },
    },
  },
  plugins: [],
}
