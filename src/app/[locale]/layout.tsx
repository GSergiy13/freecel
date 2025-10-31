import { ReactNode } from 'react'
import type { Metadata } from 'next'
import { routing } from '@/i18n/routing'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { cookies, headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { ToastContainer } from 'react-toastify'

import { AppProviders } from '@/components/AppProviders'
import { AuthSyncClient } from '@/components/Auth/AuthSyncClient'
import Footer from '@/components/Footer/Footer'
import Header from '@/components/Header/Header'
import { UserHydration } from '@/components/UserHydration'
import PopupAchievement from '@/ui/PopupAchievement'
import Script from "next/script";
import { Locale } from '@/app/[locale]/types'
import {LangUpdater} from "@/ui/LangUpdater";

export async function generateMetadata({
	params
}: {
	params: { locale: string } & Promise<never>
}): Promise<Metadata> {
	const { locale } = await params
	const messages = await getMessages()
	const currentLang = locale || 'en'

	const headerData = await headers()
	const host = headerData.get('host') || ''
	const baseUrl = `https://${host}`

	return {
		title: messages['metaTitle'] as string,
		description: messages['metaDescription'] as string,
		openGraph: {
			title: (messages['meta.ogTitle'] as string) || 'Freecell Solitaire Card Game | 100% Free Online | No Download',
			description:
				(messages['meta.ogDescription'] as string) ||
				'Play the classic Freecell Solitaire card game online for free. Enjoy fun card games with no download needed — start playing instantly in your browser.',
			type: 'website',
			url: baseUrl,
			siteName: 'Freecell Solitaire Card Game',
			locale: currentLang,
			images: [
				{
					url: `${baseUrl}/logo.png`,
					width: 1200,
					height: 630,
					alt: 'Freecell Logo'
				}
			]
		},
		icons: {
			icon: '/logo.svg'
		},
		alternates: {
			canonical: currentLang === 'en' ? `${baseUrl}` : `${baseUrl}/${currentLang}`,
			languages: {
				en: `${baseUrl}`,
				uk: `${baseUrl}/uk`,
				de: `${baseUrl}/de`,
				es: `${baseUrl}/es`,
				fr: `${baseUrl}/fr`,
				it: `${baseUrl}/it`,
				pt: `${baseUrl}/pt`,
				ru: `${baseUrl}/ru`,
				ar: `${baseUrl}/ar`,
				'x-default': baseUrl
			}
		}
	}
}

export default async function LocaleLayout({
	children,
	params
}: {
	children: ReactNode
	params: Promise<{ locale: Locale }>
}) {
	const resolvedParams = await params

	const [{ locale }, messages] = await Promise.all([resolvedParams, getMessages()])

	if (!routing.locales.includes(locale)) {
		notFound()
	}

	// const header = await headers()
	// const ip = (header.get('x-forwarded-for') ?? '127.0.0.1').split(',')[0]
	// const geoResponse = await fetch(`http://ip-api.com/json/${ip}`, {
	// 	next: {
	// 		revalidate: 3600
	// 	}
	// })

	// const geoData = await geoResponse.json()
	// const code = (geoData?.countryCode === 'UA' ? 'uk' : geoData?.countryCode?.toLowerCase()) || 'en'

	const cookieStore = await cookies()
	const token = cookieStore.get('token')?.value
	const userId = cookieStore.get('userId')?.value
	let userData = null

	if (token && userId) {
		const res = await fetch(`${process.env.API_BASE_URL}/user/get-user`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`
			},
			body: JSON.stringify({ userId })
		})

		if (!res.ok) {
			return
		}

		const data = await res.json()
		userData = (await data) ? data : null
	}
	
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "SoftwareApplication",
		"inLanguage": ["uk", "de", "es", "fr", "it", "pt", "ru", "ar"],
		"url": "https://freecell.game",
		"name": messages['metaTitle'] as string,
		"image": "https://freecell.game/logo.webp",
		
		"operatingSystem": "Web",
		"applicationCategory": "Game",
		"description": messages['metaDescription'] as string,
		
		"publisher": {
			"name": messages['metaTitle'] as string,
			"logo": {
				"@type": "ImageObject",
				"url": "https://freecell.game/logo.webp"
			}
		}
	}
	
	return (
		<>
			{jsonLd && (
				<Script
					id="json-ld-root"
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
					strategy="beforeInteractive"
				/>
			)}
			
			<div className='flex flex-col h-full'>
				<LangUpdater />
				<ToastContainer
					position='bottom-right'
					theme='light'
					autoClose={2000}
				/>
				<NextIntlClientProvider
					locale={locale}
					messages={messages}
				>
					<AppProviders>
						{Array.isArray(userData) && <UserHydration userData={userData} />}
						<Header />
						<main className='flex-1'>{children}</main>
						<Footer />
	
						{!!token && !!userId && (
							<>
								<AuthSyncClient
									id={userId}
									token={token}
								/>
								<PopupAchievement
									token={token}
									userId={+userId}
									lang={locale}
								/>
							</>
						)}
					</AppProviders>
				</NextIntlClientProvider>
			</div>
		</>
	)
}
