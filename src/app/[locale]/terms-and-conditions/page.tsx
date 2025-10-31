import type { Metadata } from 'next'
import { getMessages } from 'next-intl/server'
import { headers } from 'next/headers'

import TermsAndConditionsClient from '@/app/[locale]/terms-and-conditions/client'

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
		const path = lang === 'en' ? `/terms-and-conditions` : `/${lang}/terms-and-conditions`
		alternates[lang] = `${baseUrl}${path}`
	}

	return {
		title: messages['metaTitleTerms'] as string || "Freecell Solitaire Card Game | 100% Free Online | No Download",
		description: messages['metaDescriptionTerms'] as string || "Play the classic Freecell Solitaire card game online for free. Enjoy fun card games with no download needed — start playing instantly in your browser.",
		openGraph: {
			title:
				(messages['metaTitleTerms'] as string) || "Freecell Solitaire Card Game | 100% Free Online | No Download",
			description:
				(messages['metaDescriptionTerms'] as string) || "Play the classic Freecell Solitaire card game online for free. Enjoy fun card games with no download needed — start playing instantly in your browser.",
			type: 'website',
			url: `${baseUrl}/terms-and-conditions`,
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
				locale === 'en'
					? `${baseUrl}/terms-and-conditions`
					: `${baseUrl}/${locale}/terms-and-conditions`,
			languages: {
				...alternates,
				'x-default': `${baseUrl}/terms-and-conditions`
			}
		}
	}
}

export default async function TermsAndConditions() {
	// const headerData = await headers()
	// const host = headerData.get('host')

	return <TermsAndConditionsClient />
}
