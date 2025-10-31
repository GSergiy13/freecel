// app/api/login/route.ts
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

function detectDeviceType(userAgent: string): "webDesktop" | "webMobile" {
	return /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(userAgent)
		? "webMobile"
		: "webDesktop"
}

export async function POST(req: NextRequest) {
	const body = await req.json()
	
	const ua: string = req.headers.get("user-agent") || ""
	const deviceType: "webDesktop" | "webMobile" = detectDeviceType(ua);
	
	const payload = {
		...body,
		deviceType,
	}

	const res = await fetch(`${process.env.API_BASE_URL}/auth/google-login`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload)
	})

	const data = await res.json()

	if (!res.ok) {
		return NextResponse.json({ error: 'Login failed' }, { status: 401 })
	}

	const { token, id } = data.user

	;(await cookies()).set('token', token, {
		httpOnly: true,
		secure: true,
		sameSite: 'lax',
		path: '/',
		maxAge: 60 * 60 * 24 * 7
	})
	;(await cookies()).set('userId', id, {
		httpOnly: true,
		secure: true,
		sameSite: 'lax',
		path: '/',
		maxAge: 60 * 60 * 24 * 7
	})

	return NextResponse.json({ success: true })
}
