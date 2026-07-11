/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f2efeb',
        surface: '#FFFFFF',
        ink: '#2c2c2a',
        muted: '#8a8580',
        sage: {
          DEFAULT: '#719c70',
          dark: '#5d8a5c',
        },
        amberwarm: '#d4a44a',
      },
      borderColor: {
        subtle: 'rgba(0,0,0,0.06)',
        divider: 'rgba(0,0,0,0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.17em',
      },
      borderRadius: {
        card: '10px',
        btn: '6px',
      },
      maxWidth: {
        site: '76rem',
      },
    },
  },
  plugins: [],
}
