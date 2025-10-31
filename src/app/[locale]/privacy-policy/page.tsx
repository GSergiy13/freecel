import type { Metadata } from 'next'
import { getMessages } from 'next-intl/server'
import { headers } from 'next/headers'

import PrivacyPolicyClient from '@/app/[locale]/privacy-policy/client'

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
		const path = lang === 'en' ? `/privacy-policy` : `/${lang}/privacy-policy`
		alternates[lang] = `${baseUrl}${path}`
	}

	return {
		title: messages['metaTitlePrivacy'] as string || "Freecell Solitaire Card Game | 100% Free Online | No Download",
		description: messages['metaDescriptionPrivacy'] as string || "Play the classic Freecell Solitaire card game online for free. Enjoy fun card games with no download needed — start playing instantly in your browser.",
		openGraph: {
			title:
				(messages['metaTitlePrivacy'] as string) || "Freecell Solitaire Card Game | 100% Free Online | No Download",
			description:
				(messages['metaDescriptionPrivacy'] as string) || "Play the classic Freecell Solitaire card game online for free. Enjoy fun card games with no download needed — start playing instantly in your browser.",
			type: 'website',
			url: `${baseUrl}/privacy-policy`,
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
				locale === 'en' ? `${baseUrl}/privacy-policy` : `${baseUrl}/${locale}/privacy-policy`,
			languages: {
				...alternates,
				'x-default': `${baseUrl}/privacy-policy`
			}
		}
	}
}

export default async function PrivacyPolicy() {
	// const headerData = await headers()
	// const host = headerData.get('host')

	return <PrivacyPolicyClient />
}
