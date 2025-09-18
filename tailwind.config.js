/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 10%, 95%)',
        accent: 'hsl(140, 60%, 45%)',
        primary: 'hsl(220, 80%, 50%)',
        surface: 'hsl(220, 10%, 100%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 16px 32px hsla(0, 0%, 0%, 0.16)',
      },
      animation: {
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.2, 0.5, 0.2, 1) infinite',
        'listening': 'listening 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-ring': {
          '0%': {
            transform: 'scale(0.33)',
            opacity: '1',
          },
          '80%, 100%': {
            transform: 'scale(2.33)',
            opacity: '0',
          },
        },
        'listening': {
          '0%, 100%': {
            transform: 'scale(1)',
            opacity: '0.8',
          },
          '50%': {
            transform: 'scale(1.1)',
            opacity: '1',
          },
        },
      },
    },
  },
  plugins: [],
}