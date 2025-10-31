// api/daily-reward/route.ts

import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function POST() {
	const cookieStore = cookies()
	const userId = (await cookieStore).get('userId')?.value
	const token = (await cookieStore).get('token')?.value
	
	if (!userId || !token) {
		return NextResponse.json({ error: 'User not authenticated' }, { status: 401 })
	}
	
	const requestBody = JSON.stringify({ userId })
	
	try {
		const response = await fetch(
			`${process.env.API_BASE_URL}/daily-rewards/claim`,
			{
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${token}`,
				},
				body: requestBody,
				cache: 'no-store'
			}
		)
		
		if (!response.ok) {
			console.error(`Error fetching daily rewards: ${response.statusText}`)
		}
		
		const data = await response.json()
		
		return NextResponse.json(data)
	} catch (error) {
		console.error('Error fetching daily rewards:', error)
		return NextResponse.json({ error: 'Error fetching daily rewards' }, { status: 500 })
	}
}
