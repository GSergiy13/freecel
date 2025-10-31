import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
	try {
		const body = await req.json()
		const token = req.headers.get('authorization')

		if (!token) {
			return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
		}

		const response = await fetch(`${process.env.API_BASE_URL}/user/get-user`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: token
			},
			body: JSON.stringify(body)
		})

		const data = await response.json()
		return NextResponse.json(data, { status: response.status })
	} catch (error) {
		console.error('Error:', error)
		return NextResponse.json({ message: 'Server error' }, { status: 500 })
	}
}
