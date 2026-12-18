/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: 'rgb(var(--rgb-primary) / <alpha-value>)',
          'primary-deep':
            'color-mix(in srgb, var(--color-primary-deep) calc(<alpha-value> * 100%), transparent)',
          'primary-soft':
            'color-mix(in srgb, var(--color-primary-soft) calc(<alpha-value> * 100%), transparent)',
          accent: 'rgb(var(--rgb-accent) / <alpha-value>)',
          'accent-warm':
            'color-mix(in srgb, var(--color-accent-warm) calc(<alpha-value> * 100%), transparent)',
          'accent-soft':
            'color-mix(in srgb, var(--color-accent-soft) calc(<alpha-value> * 100%), transparent)',
          bg: 'rgb(var(--rgb-bg) / <alpha-value>)',
          surface:
            'color-mix(in srgb, var(--color-surface) calc(<alpha-value> * 100%), transparent)',
          'surface-alt':
            'color-mix(in srgb, var(--color-surface-alt) calc(<alpha-value> * 100%), transparent)',
          text: 'rgb(var(--rgb-text) / <alpha-value>)',
          muted:
            'color-mix(in srgb, var(--color-text-muted) calc(<alpha-value> * 100%), transparent)',
          border:
            'color-mix(in srgb, var(--color-border) calc(<alpha-value> * 100%), transparent)',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
      borderRadius: {
        card: '20px',
        btn: '16px',
      },
      boxShadow: {
        soft: '0 8px 30px -6px var(--shadow-color), 0 2px 8px -2px var(--shadow-color-sm)',
        elevated:
          '0 20px 50px -12px var(--shadow-color-lg), 0 6px 16px -4px var(--shadow-color)',
        glow: '0 12px 32px -8px var(--shadow-accent)',
      },
    },
  },
  plugins: [],
};
