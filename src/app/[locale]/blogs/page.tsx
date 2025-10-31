import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Blog from "@/components/Blog/Blog";
import {getMessages} from "next-intl/server";

const BASE_URL: string = process.env.BASE_URL || 'http://localhost:3000'

export async function generateMetadata({
	params
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	const messages = await getMessages()
	
	const headerData = await headers()
	const host: string = headerData.get('host') || 'localhost:3000'
	const baseUrl: string = `https://${host}`
	
	return {
		title: messages['metaTitleBlogs'] as string || "Freecell Solitaire Card Game | 100% Free Online | No Download",
		description: messages['metaDescriptionBlogs'] as string || "Play the classic Freecell Solitaire card game online for free. Enjoy fun card games with no download needed — start playing instantly in your browser.",
		openGraph: {
			title:
				(messages['metaTitleBlogs'] as string) || "Freecell Solitaire Card Game | 100% Free Online | No Download",
			description:
				(messages['metaDescriptionBlogs'] as string) || "Play the classic Freecell Solitaire card game online for free. Enjoy fun card games with no download needed — start playing instantly in your browser.",
			type: 'website',
			url: `${baseUrl}/blogs`,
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
			canonical: locale === 'en' ? `${baseUrl}/blogs` : `${baseUrl}/${locale}/blogs`,
			languages: {
				en: `${baseUrl}/blogs`,
				uk: `${baseUrl}/uk/blogs`,
				de: `${baseUrl}/de/blogs`,
				es: `${baseUrl}/es/blogs`,
				fr: `${baseUrl}/fr/blogs`,
				it: `${baseUrl}/it/blogs`,
				pt: `${baseUrl}/pt/blogs`,
				ru: `${baseUrl}/ru/blogs`,
				ar: `${baseUrl}/ar/blogs`,
				'x-default': `${baseUrl}/blogs`,
			}
		}
	}
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params

	const res = await fetch(`${BASE_URL}/api/posts/get-category?category=Blogs&locale=${locale}`, {
		next: { revalidate: 60 }
	})

	if (!res.ok) {
		const text = await res.text()
		throw new Error(
			`Failed to fetch blogs for locale ${locale}, status: ${res.status}, body: ${text}`
		)
	}

	const json = await res.json()
	const data = json?.data || []

	return <Blog results={data} category={"Blogs"} />
}
