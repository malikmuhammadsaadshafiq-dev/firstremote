import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#15803D',
        secondary: '#FEF3C7',
      },
      borderRadius: {
        custom: '16px',
      },
    },
  },
  
  plugins: [],
}
export default config
