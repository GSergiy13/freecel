// /app/api/shop/plans/route.ts
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const lang = url.searchParams.get('lang') || 'en'
  
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/payments/plans?lang=${lang}`
    )

    if (!response.ok) {
      console.log(`Error fetching payments: ${response.statusText}`)
    }

    const data = await response.json()

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching payments:', error)
    return NextResponse.json({ error: 'Error fetching payments' }, { status: 500 })
  }
}
