import { Metadata } from 'next'
import { headers } from 'next/headers'

import PrivacyPolicyAppClient from '@/app/[locale]/privacy-policy-app/client'

export async function generateMetadata({
	params
}: {
	params: { locale: string } & Promise<never>
}): Promise<Metadata> {
	const { locale } = await params

	const headerData = await headers()
	const host = headerData.get('host') || 'localhost:3000'
	const baseUrl = `https://${host}`

	const supportedLocales = ['en', 'uk', 'de', 'fr', 'es', 'it', 'pt', 'ru', 'ar']
	const alternates: Record<string, string> = {}

	for (const lang of supportedLocales) {
		const path = lang === 'en' ? `/privacy-policy-app` : `/${lang}/privacy-policy-app`
		alternates[lang] = `${baseUrl}${path}`
	}

	return {
		alternates: {
			canonical:
				locale === 'en'
					? `${baseUrl}/privacy-policy-app`
					: `${baseUrl}/${locale}/privacy-policy-app`,
			languages: alternates
		},
		robots: {
			index: false,
			follow: false
		}
	}
}

export default async function PrivacyPolicy() {
	return <PrivacyPolicyAppClient />
}
