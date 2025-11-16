module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"], // ✅ This enables Tailwind in your React files
  theme: {
    extend: {
      colors: {
        orange: {
          500: '#f97316', // optional override
        },
      },
    },
  },
  plugins: [],
};