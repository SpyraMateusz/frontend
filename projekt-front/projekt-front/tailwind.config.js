/** @type {import('tailwindcss').Config} */
export default {
	content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
	theme: {
		extend: {
			fontFamily: {
				display: ['"Montserrat"', '"Inter"', 'ui-sans-serif', 'system-ui'],
				sans: ['"Inter"', '"Roboto"', 'ui-sans-serif', 'system-ui', 'sans-serif']
			},
			colors: {
				dark: '#0a0e27',
				deep: '#151935',
				primary: '#667eea',
				accent: '#764ba2',
				soft: '#f0f4ff',
				info: '#4fd1c5'
			},
			boxShadow: {
				glass: '0 4px 24px rgba(102,126,234,0.15)',
				glow: '0 0 30px rgba(102,126,234,0.4)',
				card: '0 10px 40px rgba(0,0,0,0.3)'
			},
			borderRadius: {
				'2xl': '1.25rem',
				'3xl': '2rem'
			}
		}
	},
	plugins: []
}
