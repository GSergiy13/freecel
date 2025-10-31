import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function POST() {
	const cookieStore = await cookies()

	const token = cookieStore.get('token')?.value
	const userId = cookieStore.get('userId')?.value

	console.log('Token:', token)
	console.log('User ID:', userId)

	if (!token || !userId) {
		return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
	}

	try {
		const response = await fetch(`${process.env.API_BASE_URL}/user/delete-account`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`
			},
			body: JSON.stringify({ userId })
		})

		const data = await response.json()

		if (response.ok) {
			const res = NextResponse.json({ message: 'Account deleted' })

			res.cookies.set('token', '', { expires: new Date(0), path: '/' })
			res.cookies.set('userId', '', { expires: new Date(0), path: '/' })

			return res
		}

		return NextResponse.json(data, { status: response.status })
	} catch (error) {
		return NextResponse.json({ message: `Ошибка при удалении аккаунта ${error}` }, { status: 500 })
	}
}
