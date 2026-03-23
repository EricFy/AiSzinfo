/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#4F46E5',
        'primary-purple': '#7C3AED',
        'secondary-blue': '#6366F1',
        'secondary-purple': '#8B5CF6',
        'light-blue': '#EEF2FF',
        'light-purple': '#F5F3FF',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #4F46E5, #7C3AED)',
        'gradient-light': 'linear-gradient(135deg, #EEF2FF, #F5F3FF)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
