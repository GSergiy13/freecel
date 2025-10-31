// api/tournament/get-tournaments-list/route.ts

import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
	const url = new URL(request.url)
	const cookieStore = cookies()
	const lang = url.searchParams.get('lang') || 'en'
	const userId = (await cookieStore).get('userId')?.value

	const requestBody = JSON.stringify({ lang, userId })
	
	try {
		const response = await fetch(
			`${process.env.API_BASE_URL}/tournaments/tournaments-list`,
			{
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: requestBody,
				cache: 'no-store'
			}
		)
		
		if (!response.ok) {
			console.error(`Error fetching active tournaments: ${response.statusText}`)
		}
		
		const data = await response.json()
		
		return NextResponse.json(data)
	} catch (error) {
		console.error('Error fetching tournaments:', error)
		return NextResponse.json({ error: 'Error fetching tournaments' }, { status: 500 })
	}
}
