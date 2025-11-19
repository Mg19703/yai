/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#111318',
        },
        slate: {
          700: '#344054',
        },
        mist: {
          100: '#F3F5F7',
        },
        yblue: {
          500: '#3A7AFE',
        },
        sage: {
          400: '#70BFA1',
        },
        amber: {
          400: '#FBBF24',
        },
        rose: {
          400: '#FB7185',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        'y': '12px',
        'y-lg': '16px',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
      },
      transitionTimingFunction: {
        'smooth': 'ease-in-out',
      },
    },
  },
  plugins: [],
}
