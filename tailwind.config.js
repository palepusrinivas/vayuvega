/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      colors: {
        // Vayu Vega Brand Colors - E31E27 (Red) and F89E1D (Orange)
        brand: {
          primary: {
            DEFAULT: '#E31E27',      // Red (Primary)
            50: '#fef2f2',
            100: '#fee2e2',
            200: '#fecaca',
            300: '#fca5a5',
            400: '#f87171',
            500: '#ef4444',
            600: '#E31E27',         // Main brand red
            700: '#b91c1c',
            800: '#991b1b',
            900: '#7f1d1d',
          },
          secondary: {
            DEFAULT: '#F89E1D',     // Orange (Secondary)
            50: '#fff7ed',
            100: '#ffedd5',
            200: '#fed7aa',
            300: '#fdba74',
            400: '#fb923c',
            500: '#f97316',
            600: '#F89E1D',         // Main brand orange
            700: '#c2410c',
            800: '#9a3412',
            900: '#7c2d12',
          },
          accent: {
            DEFAULT: '#F89E1D',     // Orange (Accent)
            50: '#fff7ed',
            100: '#ffedd5',
            200: '#fed7aa',
            300: '#fdba74',
            400: '#fb923c',
            500: '#f97316',
            600: '#F89E1D',
            700: '#c2410c',
            800: '#9a3412',
            900: '#7c2d12',
          },
          neutral: {
            DEFAULT: '#64748b',     // Slate Gray
            50: '#f8fafc',
            100: '#f1f5f9',
            200: '#e2e8f0',
            300: '#cbd5e1',
            400: '#94a3b8',
            500: '#64748b',
            600: '#475569',
            700: '#334155',
            800: '#1e293b',
            900: '#0f172a',
          }
        }
      },
    },
  },
  plugins: [],
}
