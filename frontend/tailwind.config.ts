import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: '#0b1220',
        neon: '#32e3ff',
        accent: '#8c3fff',
      },
      boxShadow: {
        glass: '0 10px 40px rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        gradientNeon: 'radial-gradient(circle at top left, rgba(50, 227, 255, 0.2), transparent 30%), radial-gradient(circle at bottom right, rgba(140, 63, 255, 0.18), transparent 40%)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
