// /app/api/posts/get-category/route.ts
import { NextResponse } from 'next/server'

const GET_CATEGORY: string = 'filters[sub_category][name][$eq]'

export async function GET(request: Request) {
	const url = new URL(request.url)
	const category: string | null = url.searchParams.get('category')
	const locale: string | null = url.searchParams.get('locale')
	const limit: string | null = url.searchParams.get('limit')
	
	const link = `${process.env.BASE_URL_STRAPI}/posts?populate=*&${GET_CATEGORY}=${category}&locale=${locale}&sort=publishedAt:desc${limit ? `&pagination[limit]=${limit}` : ""}`
	
	if (!category || !locale) {
		console.log(`Error fetching link`)
		return
	}

	try {
		const response = await fetch(link, {
			method: 'GET',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
			}
		})

		if (!response.ok) {
			console.log(`Error fetching: ${response.statusText}`)
		}

		const data = await response.json()

		return NextResponse.json(data)
	} catch (error) {
		console.error('Error fetching:', error)
		return NextResponse.json({ error: 'Error fetching' }, { status: 500 })
	}
}
