import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm Editorial Design System
        background: '#FAF7F2',
        foreground: '#1C1A17',
        accent: '#C0512F', // terracotta
        forest: '#2F5B4F', // secondary accent
        muted: '#8A817A',
        surface: '#FFFFFF',
      },
      fontFamily: {
        body: ['-apple-system', 'system-ui', 'sans-serif'],
        display: ['Georgia', 'Times New Roman', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        lg: '16px',
        md: '12px',
        sm: '8px',
      },
      spacing: {
        section_desktop: '80px',
        section_tablet: '48px',
        section_phone: '32px',
      },
    },
  },
  plugins: [],
}

export default config
