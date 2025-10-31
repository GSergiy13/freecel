// Типы для image.formats
interface ImageFormat {
	ext: string;
	url: string;
	hash: string;
	mime: string;
	name: string;
	path: string | null;
	size: number;
	width: number;
	height: number;
	sizeInBytes: number;
}

interface Image {
	id: number;
	documentId: string;
	name: string;
	alternativeText: string | null;
	caption: string | null;
	width: number;
	height: number;
	formats: {
		small?: ImageFormat;
		medium?: ImageFormat;
		thumbnail?: ImageFormat;
	};
	hash: string;
	ext: string;
	mime: string;
	size: number;
	url: string;
	previewUrl: string | null;
	provider: string;
	provider_metadata: unknown | null;
	createdAt: string;
	updatedAt: string;
	publishedAt: string;
}

interface SubCategory {
	id: number;
	documentId: string;
	name: string;
	createdAt: string;
	updatedAt: string;
	publishedAt: string;
}

interface SEO {
	id: number;
	metaTitle: string;
	metaDescription: string;
	keywords: string | null;
	metaRobots: string | null;
	metaViewport: string | null;
	canonicalURL: string | null;
	structuredData: string | null;
}

export interface Post {
	id: number;
	documentId: string;
	title: string;
	date: string | null;
	slug: string;
	content: string;
	createdAt: string;
	updatedAt: string;
	publishedAt: string;
	locale: string;
	excerpt: string;
	sub_category: SubCategory;
	seo: SEO[];
	image: Image;
}
