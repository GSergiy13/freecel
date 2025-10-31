import type { Metadata } from 'next'
import { getMessages } from 'next-intl/server'
import { headers } from 'next/headers'

import CookiePolicyClient from '@/app/[locale]/cookie-policy/client'

export async function generateMetadata({
	params
}: {
	params: { locale: string } & Promise<never>
}): Promise<Metadata> {
	const { locale } = await params

	const headerData = await headers()
	const host = headerData.get('host') || 'localhost:3000'
	const baseUrl = `https://${host}`

	const messages = await getMessages()
	const supportedLocales = ['en', 'uk', 'de', 'fr', 'es', 'it', 'pt', 'ru', 'ar']
	const alternates: Record<string, string> = {}

	for (const lang of supportedLocales) {
		const path = lang === 'en' ? `/cookie-policy` : `/${lang}/cookie-policy`
		alternates[lang] = `${baseUrl}${path}`
	}

	return {
		title: messages['metaTitleCookie'] as string || "Freecell Solitaire Card Game | 100% Free Online | No Download",
		description: messages['metaDescriptionCookie'] as string || "Play the classic Freecell Solitaire card game online for free. Enjoy fun card games with no download needed — start playing instantly in your browser.",
		openGraph: {
			title:
				(messages['metaTitleCookie'] as string) || "Freecell Solitaire Card Game | 100% Free Online | No Download",
			description:
				(messages['metaDescriptionCookie'] as string) || "Play the classic Freecell Solitaire card game online for free. Enjoy fun card games with no download needed — start playing instantly in your browser.",
			type: 'website',
			url: `${baseUrl}/cookie-policy`,
			siteName: 'Freecell Solitaire Card Game',
			locale: locale,
			images: [
				{
					url: `${baseUrl}/logo.png`,
					width: 1200,
					height: 630,
					alt: 'Freecell Logo',
				},
			],
		},
		alternates: {
			canonical:
				locale === 'en' ? `${baseUrl}/cookie-policy` : `${baseUrl}/${locale}/cookie-policy`,
			languages: {
				...alternates,
				'x-default': `${baseUrl}/cookie-policy`
			}
		}
	}
}

export default async function CookiePolicy() {
	// const headerData = await headers()
	// const host = headerData.get('host')

	return <CookiePolicyClient />
}
