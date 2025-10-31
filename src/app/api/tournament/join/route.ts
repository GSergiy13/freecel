// /app/api/tournament/join/route.ts
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
	const cookieStore = await cookies()

	const token = cookieStore.get('token')?.value
	const userId = cookieStore.get('userId')?.value

	if (!token || !userId) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
	}
	const body = await req.json()
	const tournamentId = body.tournamentId

	if (!tournamentId) {
		return NextResponse.json({ error: 'Missing tournament ID' }, { status: 400 })
	}

	try {
		const response = await fetch(`${process.env.API_BASE_URL}/tournaments/join`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}` // из cookie
			},
			body: JSON.stringify({
				userId,
				tournamentId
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
