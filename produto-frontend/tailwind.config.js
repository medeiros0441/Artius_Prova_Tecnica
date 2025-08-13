/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        artiusGreen: 'var(--artius-green)',
        artiusRed: 'var(--artius-red)',
        artiusBlue: 'var(--artius-blue)',
      },
    },
  },
  plugins: [],
};
