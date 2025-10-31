// app/api/update-profile/route.ts

import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

export async function PUT(req: NextRequest) {
	const cookieStore = await cookies()
	const token = cookieStore.get('token')?.value
	const userId = cookieStore.get('userId')?.value
	
	if (!token || !userId) {
		return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
	}
	
	// Теперь вместо formData читаем обычный JSON
	const body = await req.json()
	
	const {
		image = '',
		username = '',
		oldPassword = '',
		newPassword = ''
	} = body
	
	const proxyBody = {
		userId,
		image,
		username,
		oldPassword,
		newPassword,
	}
	
	try {
		const proxyResponse = await fetch(`${process.env.API_BASE_URL}/user/update-profile`, {
			method: 'PUT',
			headers: {
				Authorization: `Bearer ${token}`,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(proxyBody),
		})
		
		const responseData = await proxyResponse.json()
		return NextResponse.json(responseData, { status: proxyResponse.status })
	} catch (error) {
		return NextResponse.json({ message: `Server error: ${error}` }, { status: 500 })
	}
}


// import { cookies } from 'next/headers'
// import { NextRequest, NextResponse } from 'next/server'
//
// export async function PUT(req: NextRequest) {
// 	const cookieStore = await cookies()
// 	const token = cookieStore.get('token')?.value
// 	const userId = cookieStore.get('userId')?.value
//
// 	if (!token || !userId) {
// 		return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
// 	}
//
// 	const incomingFormData = await req.formData()
//
// 	const image = incomingFormData.get('image')
// 	const username = incomingFormData.get('username') ?? ''
// 	const oldPassword = incomingFormData.get('oldPassword') ?? null
// 	const newPassword = incomingFormData.get('newPassword') ?? null
//
// 	const proxyFormData = new FormData()
// 	proxyFormData.append('userId', userId)
// 	proxyFormData.append('image', image ?? '')
// 	proxyFormData.append('username', username as string)
// 	proxyFormData.append('oldPassword', oldPassword ?? '')
// 	proxyFormData.append('newPassword', newPassword ?? '')
//
// 	try {
// 		const proxyResponse = await fetch(`${process.env.API_BASE_URL}/user/update-profile`, {
// 			method: 'PUT',
// 			headers: {
// 				Authorization: `Bearer ${token}`
// 			},
// 			body: proxyFormData
// 		})
//
// 		const responseData = await proxyResponse.json()
// 		return NextResponse.json(responseData, { status: proxyResponse.status })
// 	} catch (error) {
// 		return NextResponse.json({ message: `Server error: ${error}` }, { status: 500 })
// 	}
// }
