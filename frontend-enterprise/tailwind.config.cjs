module.exports = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0ea5a4',
        accent: '#7c3aed'
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        mono: ['Space Mono', 'monospace']
      }
    }
  },
  plugins: []
}
