// app/api/shop/get-user-products/route.ts
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
	const cookieStore = await cookies()
	const token = cookieStore.get('token')?.value
	const userID = cookieStore.get('userId')?.value

	if (!userID || !token) {
		return NextResponse.json({ error: 'UserID and token are required' }, { status: 400 })
	}

	const url = new URL(request.url)
	const page = url.searchParams.get('page') || '1'
	const limit = url.searchParams.get('limit') || '10000000'

	try {
		const apiUrl = `${process.env.API_BASE_URL}/products/get-uer-products`
		const apiUrlWithParams = new URL(apiUrl)
		apiUrlWithParams.searchParams.append('userID', userID)
		apiUrlWithParams.searchParams.append('page', page)
		apiUrlWithParams.searchParams.append('limit', limit)

		const response = await fetch(apiUrlWithParams.toString(), {
			method: 'GET',
			headers: {
				Authorization: `Bearer ${token}`
			}
		})

		if (!response.ok) {
			console.error(`Error fetching user products: ${response.statusText}`)
		}

		const data = await response.json()

		return NextResponse.json(data)
	} catch (error) {
		console.error('Error fetching user products:', error)
		return NextResponse.json({ error }, { status: 500 })
	}
}
