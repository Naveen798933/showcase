/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Sora', 'Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#0A0914',
          900: '#110F20',
          850: '#17142B',
          800: '#1F1B3A',
          700: '#2D2850',
        },
        accent: {
          cyan: '#CAFF47', // primary accent (lime)
          indigo: '#8B6CFF',
          coral: '#FF5D3B',
          pink: '#FF62B8',
          violet: '#6246FF',
          emerald: '#34D399',
          amber: '#FBBF24',
        },
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), rgba(202, 255, 71, 0.12), transparent 45%)',
      },
    },
  },
  plugins: [],
};
