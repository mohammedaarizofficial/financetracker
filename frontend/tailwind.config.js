/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        side: '#0f0f10',
        page: '#141415',
        card: '#19191b',
        raised: '#232325',
        line: 'rgb(237 237 237 / 0.08)',
        fg: {
          DEFAULT: '#ededed',
          2: '#a1a1a6',
          3: '#8b8b91',
        },
        accent: {
          DEFAULT: '#0f766e',
          hover: '#115e59',
          ink: '#4fb3a9',
        },
        positive: '#4cc38a',
        negative: '#e5484d',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
