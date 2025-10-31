// app/api/shop/referral/route.ts

import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function GET() {
	try {
		const cookieStore = await cookies()
		const token = cookieStore.get('token')?.value
		const userId = cookieStore.get('userId')?.value
		
		if (!token || !userId) {
			return NextResponse.json(
				{ error: 'Missing token or userId in cookies' },
				{ status: 400 }
			)
		}
		
		const response = await fetch(`${process.env.API_BASE_URL}/referral/get-code`, {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${token}`,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ userId }),
		})
		
		if (!response.ok) {
			console.error('Upstream API error:', await response.text())
			return NextResponse.json(
				{ error: 'Failed to fetch referral code from upstream API' },
				{ status: response.status }
			)
		}
		
		const data = await response.json()
		return NextResponse.json(data)
	} catch (error) {
		console.error('Error to fetch referral code', error)
		return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
	}
}
