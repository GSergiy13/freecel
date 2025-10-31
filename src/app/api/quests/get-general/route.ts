import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
	const cookieStore = await cookies()
	const url = new URL(request.url)
	const lang = url.searchParams.get('lang') || 'en'

	const token = cookieStore.get('token')?.value
	const userId = cookieStore.get('userId')?.value

	if (!token || !userId) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
	}

	try {
		const response = await fetch(`${process.env.API_BASE_URL}/quests/get-general`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`
			},
			body: JSON.stringify({
				userId,
        language: lang,
			})
		})

		const data = await response.json()

		if (!response.ok) {
			return NextResponse.json(
				{ error: data.message || 'Failed to join tournament' },
				{ status: response.status }
			)
		}

		return NextResponse.json(data)
	} catch (error) {
		console.error('Join quest error:', error)
		return NextResponse.json({ error: 'Server error' }, { status: 500 })
	}
}
