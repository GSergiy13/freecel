import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
	const url = new URL(request.url)
	const cookieStore = await cookies()

	const lang = url.searchParams.get('lang') || 'en'

	const token = cookieStore.get('token')?.value
	const userId = cookieStore.get('userId')?.value

	if (!token || !userId) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
	}

	try {
    const params = new URLSearchParams({ language: lang });
		const endpoint = `${process.env.API_BASE_URL}/notifications/user/${userId}?${params.toString()}`;

		const response = await fetch(endpoint, {
			headers: {
				Authorization: `Bearer ${token}`
			},
			cache: 'no-store'
		})

		if (!response.ok) {
			console.error(`Error fetching notifications: ${response.statusText}`)
			return NextResponse.json(
				{ error: 'Error fetching notifications' },
				{ status: response.status }
			)
		}

		const data = await response.json()
		return NextResponse.json(data)
	} catch (error) {
		console.error('Error fetching notifications:', error)
		return NextResponse.json({ error: 'Error fetching notifications' }, { status: 500 })
	}
}
