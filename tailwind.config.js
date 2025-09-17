/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(225 10% 98%)',
        accent: 'hsl(150 70% 45%)',
        border: 'hsl(220 10% 90%)',
        danger: 'hsl(0 80% 50%)',
        primary: 'hsl(220 90% 50%)',
        success: 'hsl(150 80% 40%)',
        surface: 'hsl(225 10% 100%)',
        warning: 'hsl(30 80% 50%)',
        'text-primary': 'hsl(220 10% 15%)',
        'text-secondary': 'hsl(220 10% 40%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '20px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 10%, 15%, 0.05)',
        'modal': '0 16px 32px hsla(220, 10%, 15%, 0.10)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}