export interface BlogImageArray {
	url: string;
	alternativeText: string
}

export interface BlogSeoArray {
	keywords: string | null;
	metaDescription: string;
	metaTitle: string;
}

export interface BlogPost {
	id: number,
	documentId: string,
	image: BlogImageArray
	seo: BlogSeoArray[]
	title: string,
	date: string | null,
	slug: string,
	content: string,
	createdAt: string,
	updatedAt: string,
	publishedAt: string,
	introduction: string,
	locale: string,
	excerpt: string
}
