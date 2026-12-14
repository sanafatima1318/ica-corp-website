import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FFFFFF',
        alabaster: '#F7F8F8',
        ink: '#171A1C',
        'ink-secondary': '#454C50',
        'slate-muted': '#777E83',
        hairline: '#E6E9E9',
        midnight: '#0D121B',
        elevated: '#141A24',
        'deep-teal': '#123D40',
        'dark-border': '#222B3A',
        'off-white': '#F4F7FA',
        silver: '#B9C3D1',
        'muted-dark': '#929DAB',
        teal: {
          DEFAULT: '#38BFB2',
          deep: '#123D40',
          accent: '#248F84',
          soft: '#EEF8F7',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-manrope)', 'var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-instrument-serif)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
