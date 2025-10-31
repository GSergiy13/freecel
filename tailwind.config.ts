import type { Config } from 'tailwindcss'

export default {
	content: [
		'./src/pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/components/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/app/**/*.{js,ts,jsx,tsx,mdx}'
	],
	theme: {
		extend: {
			colors: {
				white: "#fff",
				black: "#000",
				orange: "#FA9025",
				"dark-blue": "#273B73"
			},
			backgroundImage: {
				bg: "linear-gradient(0deg, rgba(0, 0, 0, 0.02) 0%, rgba(0, 0, 0, 0.02) 100%), radial-gradient(50% 50% at 50% 50%, #ECF2FF 0%, #F8FAFF 65.2%)",
				blueGradient: "radial-gradient(46.79% 84.43% at 50% 100.01%, #273B73 0%, #152248 100%)"
			},
			animation: {
				'spin-slow': 'spin 2s linear infinite',
				'popup-in': 'slideIn 0.35s ease-out forwards',
				'popup-out': 'slideOut 0.35s ease-in forwards',
				fadeDown: 'fadeDown 2s ease-out forwards'
			},
			keyframes: {
				spin: {
					'0%': { transform: 'rotate(0deg)' },
					'100%': { transform: 'rotate(360deg)' }
				},
				'to-left': {
					'0%': { transform: 'translateX(-100%)' },
					'100%': { transform: 'translateX(0)' }
				},
				fadeDown: {
					'0%': { opacity: '1', transform: 'translateY(0)' },
					'50%': { opacity: '0.8', transform: 'translateY(20)' },
					'100%': { opacity: '0', transform: 'translateY(40px)' }
				},
				slideIn: {
					'0%': { transform: 'translateX(120%)', opacity: '0' },
					'100%': { transform: 'translateX(0)', opacity: '1' }
				},
				slideOut: {
					'0%': { transform: 'translateX(0)', opacity: '1' },
					'100%': { transform: 'translateX(120%)', opacity: '0' }
				}
			},
			screens: {
			},
			boxShadow: {
				shadowBtn: "0 0 37.6px 0 rgba(21, 34, 72, 0.08)"
			}
		}
	},
	plugins: []
} satisfies Config
