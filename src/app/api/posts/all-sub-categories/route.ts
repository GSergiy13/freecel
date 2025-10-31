// /app/api/posts/all-sub-categories/route.ts
import { NextResponse } from 'next/server'

export async function GET() {
	try {
		const response = await fetch(`${process.env.BASE_URL_STRAPI}/sub-categories`, {
			method: 'GET',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`
			}
		})

		if (!response.ok) {
			console.log(`Error fetching categories: ${response.statusText}`)
		}

		const data = await response.json()

		return NextResponse.json(data)
	} catch (error) {
		console.error('Error fetching categories:', error)
		return NextResponse.json({ error: 'Error fetching categories' }, { status: 500 })
	}
}
