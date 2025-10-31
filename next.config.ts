import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin()

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
	async redirects() {
		return [
			{
				source: '/guides/:path*',
				destination: '/blogs/:path*',
				statusCode: 301,
			},
			{
				source: '/types/:path*',
				destination: '/blogs/:path*',
				statusCode: 301,
			},
		];
	},
	images: {
		domains: [
			'freecell.game',
			'lh3.googleusercontent.com',
			'172.233.51.172',
			'playfreecell.traders.bz',
			'strapifreecell.traders.bz',
			'127.0.0.1:7373'
		],
	}
}

export default withNextIntl(nextConfig)
