/** @type {import('tailwindcss').Config} */
export default {
  // o tema escuro é ligado pela classe "dark" no <html>
  darkMode: 'class',
  // arquivos em que o Tailwind procura classes
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {} },
  plugins: [],
}
