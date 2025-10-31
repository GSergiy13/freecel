import FAQ from '@/components/FAQ/FAQ'
import {Metadata} from "next";
import {headers} from "next/headers";
import {getMessages} from "next-intl/server";

export async function generateMetadata({ params }: { params: { locale: string} & Promise<never> }): Promise<Metadata> {
	const { locale } = await params;
	const currentLang = locale || 'en';
	const messages = await getMessages()
	
	const headerData = await headers();
	const host = headerData.get('host') || '';
	const baseUrl = `https://${host}`;
	
	return {
		title: messages['metaTitleFaq'] as string || "Freecell Solitaire Card Game | 100% Free Online | No Download",
		description: messages['metaDescriptionFaq'] as string || "Play the classic Freecell Solitaire card game online for free. Enjoy fun card games with no download needed — start playing instantly in your browser.",
		openGraph: {
			title:
				(messages['metaTitleFaq'] as string) || "Freecell Solitaire Card Game | 100% Free Online | No Download",
			description:
				(messages['metaDescriptionFaq'] as string) || "Play the classic Freecell Solitaire card game online for free. Enjoy fun card games with no download needed — start playing instantly in your browser.",
			type: 'website',
			url: `${baseUrl}/faq`,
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
			canonical: currentLang === 'en' ? `${baseUrl}/faq` : `${baseUrl}/${currentLang}/faq`,
			languages: {
				en: `${baseUrl}/faq`,
				uk: `${baseUrl}/uk/faq`,
				de: `${baseUrl}/de/faq`,
				es: `${baseUrl}/es/faq`,
				fr: `${baseUrl}/fr/faq`,
				it: `${baseUrl}/it/faq`,
				pt: `${baseUrl}/pt/faq`,
				ru: `${baseUrl}/ru/faq`,
				ar: `${baseUrl}/ar/faq`,
				'x-default': `${baseUrl}/faq`,
			},
		},
	}
}

export default function FAQPage() {
	return <FAQ />
}
