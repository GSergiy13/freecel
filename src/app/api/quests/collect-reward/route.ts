import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
	const cookieStore = await cookies()

	const token = cookieStore.get('token')?.value
	const userId = cookieStore.get('userId')?.value

	const body = await req.json()
	const rewardId = Number(body.questId)

	if (!token || !userId) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
	}

	if (!rewardId) {
		return NextResponse.json({ error: 'Missing tournament ID' }, { status: 400 })
	}

	try {
		const response = await fetch(`${process.env.API_BASE_URL}/quests/collect-reward`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`
			},
			body: JSON.stringify({
				userId,
				rewardId
			})
		})

		const data = await response.json()

		if (!response.ok) {
			return NextResponse.json(
				{ error: data.message || 'Failed to colect quests' },
				{ status: response.status }
			)
		}

		return NextResponse.json(data)
	} catch (error) {
		console.error('Join quest error:', error)
		return NextResponse.json({ error: 'Server error' }, { status: 500 })
	}
}
