// /app/api/shop/get-products/route.ts
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
	const url = new URL(request.url)
	const page = url.searchParams.get('page') || '1'
	const lang = url.searchParams.get('lang') || 'en'
	const limit = url.searchParams.get('limit') || '20'
	const search = url.searchParams.get('search') || ''

	try {
		const response = await fetch(
			`${process.env.API_BASE_URL}/products/get-products?page=${page}&lang=${lang}&limit=${limit}&search=${search}`
		)

		if (!response.ok) {
			console.log(`Error fetching products: ${response.statusText}`)
		}

		const data = await response.json()

		return NextResponse.json(data)
	} catch (error) {
		console.error('Error fetching products:', error)
		return NextResponse.json({ error: 'Error fetching products' }, { status: 500 })
	}
}
