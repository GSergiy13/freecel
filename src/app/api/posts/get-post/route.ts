// /app/api/posts/get-post/route.ts
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
	const url = new URL(request.url)
	const id: string | null = url.searchParams.get('id')
	const locale: string | null = url.searchParams.get('locale')

	if (!id || !locale) {
		console.log(`Error fetching link`)
		return
	}

	try {
		const response = await fetch(
			`${process.env.BASE_URL_STRAPI}/posts?populate=*&filters[slug][$eq]=${id}&locale=${locale}`,
			{
				method: 'GET',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`
				}
			}
		)

		if (!response.ok) {
			console.log(`Error fetching post: ${response.statusText}`)
		}

		const data = await response.json()

		return NextResponse.json(data)
	} catch (error) {
		console.error('Error fetching post:', error)
		return NextResponse.json({ error: 'Error fetching post' }, { status: 500 })
	}
}
