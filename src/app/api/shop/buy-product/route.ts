import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
	const cookieStore = await cookies()
	const token = cookieStore.get('token')?.value
	const userId = cookieStore.get('userId')?.value

	if (!userId || !token) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
	}

	const body = await request.json()
	const productID = body.productID

	if (!productID) {
		return NextResponse.json({ error: 'Product ID is required' }, { status: 400 })
	}

	try {
		const response = await fetch(`${process.env.API_BASE_URL}/products/buy-product`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`
			},
			body: JSON.stringify({
				userId,
				productID
			})
		})

		if (!response.ok) {
			const errorData = await response.json()
			return NextResponse.json(
				{ error: errorData.message || 'Unknown error' },
				{ status: response.status }
			)
		}

		const result = await response.json()
		return NextResponse.json(result)
	} catch (error) {
		return NextResponse.json({ error: `Server error: ${error}` }, { status: 500 })
	}
}
