import type { Metadata } from 'next'
import { headers } from 'next/headers'

import Post from '@/components/Blog/Post'
import Script from "next/script";

async function fetchPost(id: string, locale: string) {
	const resPost = await fetch(`${process.env.BASE_URL}/api/posts/get-post?id=${id}&locale=${locale}`, {
		next: { revalidate: 360 }
	})
	
	if (!resPost.ok) return null
	
	const dataPost = await resPost.json()
	return dataPost?.data?.[0] || null
}

export async function generateMetadata({params}: { params: { locale: string } & Promise<never> }): Promise<Metadata> {
	const { locale, id } = await params;
	const post = await fetchPost(id, locale);
	
	// PAGE NO INDEX TRANSLATES
	const noIndex = {
		ar: "المحتوى غير متوفر بـ",
		de: "Inhalt ist nicht verfügbar auf",
		en: "Content is not available in",
		es: "El contenido no está disponible en",
		fr: "Le contenu n'est pas disponible en",
		it: "Il contenuto non è disponibile in",
		pt: "O conteúdo não está disponível em",
		ru: "Контент недоступен на",
		uk: "Контент недоступний на",
	}
	
	const metaTitle: string = post?.seo?.[0]?.metaTitle
	const metaDescription: string = post?.seo?.[0]?.metaDescription
	const imgSrc = post?.image?.url || '';
	const imgAlt = post?.image?.alternativeText || '';
	const slug = id

	const headerData = await headers()
	const host = headerData.get('host') || 'localhost:3000'
	const baseUrl = `https://${host}`
	const pathName: string = locale === 'en' ? `/blogs/${slug}` : `/${locale}/blogs/${slug}`

	const title = metaTitle || ''
	const description = metaDescription || ''
	
	const supportedLocales: string[] = ['en', 'uk', 'de', 'fr', 'es', 'it', 'pt', 'ru', 'ar']
	const alternates: Record<string, string> = {}
	
	await Promise.all(
		supportedLocales.map(async (lang) => {
			const postInLang = await fetchPost(id, lang);
			if (postInLang) {
				const path = lang === 'en' ? `/blogs/${slug}` : `/${lang}/blogs/${slug}`;
				alternates[lang] = `${baseUrl}${path}`;
			}
		})
	);
	
	if (!post) {
		return {
			title: `${noIndex[locale]} "${locale}"`,
			description: '',
			other: {
				robots: 'noindex',
			},
			openGraph: {
				title: metaTitle,
				description: description,
				type: 'website',
				url: `${baseUrl}${pathName}`,
				siteName: 'Freecell Solitaire Card Game',
				locale: locale,
				images: [
					{
						url: `${baseUrl}${imgSrc}`,
						width: 1200,
						height: 630,
						alt: imgAlt,
					},
				],
			},
			alternates: {
				canonical: `${baseUrl}${pathName}`,
				languages: {
					...alternates,
					'x-default': `${baseUrl}/blogs/${slug}`
				}
			}
		}
	}

	return {
		title,
		description,
		openGraph: {
			title: metaTitle,
			description: description,
			type: 'website',
			url: `${baseUrl}${pathName}`,
			siteName: 'Play Free Freecell',
			locale: locale,
			images: [
				{
					url: `${baseUrl}${imgSrc}`,
					width: 1200,
					height: 630,
					alt: imgAlt,
				},
			],
		},
		alternates: {
			canonical: `${baseUrl}${pathName}`,
			languages: {
				...alternates,
				'x-default': `${baseUrl}/blogs/${slug}`
			}
		}
	}
}

export default async function PostPage({
	params
}: {
	params: { id: string; locale: string } & Promise<never>
}) {
	const { locale, id } = await params
	
	const post = await fetchPost(id, locale);
	
	if (!post) {
		console.error('Error')
		return <Post post={post} posts={[]} category={"Blogs"}/>
	}
	
	const jsonLd = post?.seo?.[0]?.structuredData || null;
	
	const urlAllPosts = `${process.env.BASE_URL}/api/posts/get-category?category=Blogs&locale=${locale}`
	const resultsAllPosts = await fetch(urlAllPosts, { next: { revalidate: 60 } })
	
	if (!resultsAllPosts.ok) {
		console.error("Error: posts not found")
	}
	
	const dataAllPosts = await resultsAllPosts.json()
	const posts = dataAllPosts?.data;

	return (
		<>
			{jsonLd && (
				<Script
					id="json-ld"
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
					strategy="beforeInteractive"
				/>
			)}
			
			<Post
				post={post}
				posts={posts}
				category={"Blogs"}
			/>
		</>
	)
}
