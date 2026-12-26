/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#06070A',
          900: '#0B0D13',
          850: '#10131C',
          800: '#151926',
          700: '#1E2436',
        },
        accent: {
          cyan: '#38BDF8',
          indigo: '#818CF8',
          emerald: '#34D399',
          amber: '#FBBF24',
        },
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), rgba(56, 189, 248, 0.12), transparent 45%)',
      },
    },
  },
  plugins: [],
};
