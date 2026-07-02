/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        pine: '#1A3628',
        pine2: '#254D38',
        pine3: '#2F6347',
        pine4: '#1F4533',
        saffron: '#D4711A',
        safel: '#F09340',
        cream: '#F8F4EE',
        gold: '#D4AF37',
        mist: '#EEF3EE',
        ink: '#152118',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Manrope', 'sans-serif'],
      },
      backgroundImage: {
        'mountain': "url('/src/assets/mountain-bg.svg')",
      },
      boxShadow: {
        soft: '0 18px 45px rgba(17, 34, 24, 0.08)',
        float: '0 24px 60px rgba(15, 34, 24, 0.16)',
      },
    },
  },
  plugins: [],
}
