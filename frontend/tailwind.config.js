/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': 'var(--bg-dark)',
        'bg-card': 'var(--bg-card)',
        'bg-sidebar': 'var(--bg-sidebar)',
        'primary': 'var(--primary)',
        'primary-glow': 'var(--primary-glow)',
        'accent': 'var(--accent)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'success': 'var(--success)',
        'danger': 'var(--danger)',
        'glass': 'rgba(255, 255, 255, 0.08)',
      }
    },
  },
  plugins: [],
}

