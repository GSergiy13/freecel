import { NextResponse } from 'next/server';

interface PostsProps {
	id: number
	documentId: string
	title: string
	description: string
	slug: string
	previewImageUrl: string
	content: string
	date: string
	createdAt: string
	updatedAt: string
	publishedAt: string
	locale: string
	category: {
		id: number
		documentId: string
		name: string
		createdAt: string
		updatedAt: string
		publishedAt: string
		locale: string
	}
	sub_category: {
		id: number
		documentId: string
		name: string
		createdAt: string
		updatedAt: string
		publishedAt: string
		locale: string
	}
	image: {
		url: string
	}
}

interface Post {
	id: string
	title: string
	text: string
}

async function fetchData(url: string) {
	try {
		const res = await fetch(url, { next: { revalidate: 60 } });
		if (!res.ok) {
			console.warn(`Failed to fetch: ${url}`);
			return null;
		}
		return await res.json();
	} catch (error) {
		console.error(`Error fetching data from ${url}:`, error);
		return null;
	}
}

function createUrlEntries(
	data: Post[],
	baseUrl: string,
	locales: string[],
	type: string,
	priority: number
) {
	const entries: string[] = [];
	
	for (const locale of locales) {
		for (const item of data) {
			const url = `${baseUrl}${locale === 'en' ? '' : `/${locale}`}/${type}/${item.id}`;
			entries.push(`<url>
  <loc>${url}</loc>
  <changefreq>weekly</changefreq>
  <priority>${priority}</priority>
</url>`);
		}
	}
	
	return entries;
}

function createStaticEntries(baseUrl: string, locales: string[]) {
	const staticPaths = ['', 'cookie-policy', 'privacy-policy', 'terms-and-conditions', 'contact', 'about', 'faq', 'blogs'];
	const entries: string[] = [];
	
	for (const locale of locales) {
		for (const path of staticPaths) {
			const prefix = locale === 'en' ? '' : `/${locale}`;
			const url = `${baseUrl}${prefix}/${path}`.replace(/\/+$/, '');
			entries.push(`<url>
        <loc>${url}</loc>
        <changefreq>monthly</changefreq>
        <priority>0.6</priority>
      </url>`);
		}
	}
	
	const gameUrl = `${baseUrl}/game/index.html`;
	entries.push(`<url>
  <loc>${gameUrl}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`);
	
	return entries;
}

export async function GET() {
	const gameDomain = "https://freecell.game";
	const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
	const locales = ['ar', 'de', 'es', 'en', 'fr', 'it', 'pt', 'ru', 'uk'];
	
	try {
		const resCategories = await fetchData(`${baseUrl}/api/posts/all-sub-categories`);
		
		if (!resCategories || !Array.isArray(resCategories.data)) {
			console.log('Invalid categories response');
		}
		
		const categories = (resCategories.data as { name: string }[])
			.map((category) => category.name)
			.filter((name) => name.trim() !== '');
		
		if (categories.length === 0) {
			console.log('No categories found for sitemap generation');
		}
		
		const staticUrls = createStaticEntries(gameDomain, locales);
		const postsUrls: string[] = [];
		
		for (const locale of locales) {
			const requests = categories.map(category =>
				fetchData(`${baseUrl}/api/posts/get-category?category=${encodeURIComponent(category)}&locale=${locale}`)
			);
			
			const results = await Promise.all(requests);
			
			results.forEach((res, index) => {
				const categoryName = categories[index];
				const categorySlug = categoryName.toLowerCase().replace(/\s+/g, '-');
				
				const posts: Post[] = res?.data?.map((item: PostsProps) => ({
					id: item.slug,
					title: item.title,
					text: item.content,
				})) || [];
				
				const urlsForLocale = createUrlEntries(posts, gameDomain, [locale], categorySlug, 0.8);
				postsUrls.push(...urlsForLocale);
			});
		}
		
		
		const allUrls = [...staticUrls, ...postsUrls].join('\n');
		
		const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls}
</urlset>`;
		
		return new NextResponse(sitemap, {
			headers: {
				'Content-Type': 'application/xml',
			},
		});
	} catch (err) {
		console.error('Error generating sitemap:', err);
		return new NextResponse('Sitemap generation error', { status: 500 });
	}
}