import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './lib/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#102411',
          900: '#1A3614',
          800: '#264B1E',
        },
        cream: '#F7F4EE',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(26, 54, 20, 0.12)',
      },
      backgroundImage: {
        'hero-pattern': 'radial-gradient(circle at top left, rgba(26,54,20,0.14), transparent 32%), radial-gradient(circle at bottom right, rgba(26,54,20,0.08), transparent 24%)',
      },
    },
  },
  plugins: [],
};

export default config;
