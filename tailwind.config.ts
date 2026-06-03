import type { Config } from 'tailwindcss';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': {
          'active': '#2563eb',
          'bg': '#eff6ff',
          'text': '#1d4ed8',
        },
      },
    },
  },
} satisfies Config;
