// /app/api/posts/all-posts/route.ts
import { NextResponse } from 'next/server'

const BASE_URL: string = 'https://strapifreecell.traders.bz/api/'
const PAGE_SIZE: string = "pagination[pageSize]"
const PAGE: string = "pagination[page]"

export async function GET(request: Request) {
	const url = new URL(request.url)
	const locale: string | null = url.searchParams.get('locale')
	const page: string = url.searchParams.get('page') || "1"
	const count: string = url.searchParams.get('count') || "9"
	
	const link = `${BASE_URL}posts?populate=*&locale=${locale}&${PAGE_SIZE}=${count}&${PAGE}=${page}&sort=updatedAt:desc` // Chess
	
	if (!locale) {
		console.log(`Error fetching link`)
		return
	}
	
	try {
		const response = await fetch(link, {
			method: 'GET',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
			},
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
