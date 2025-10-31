'use client'

import { useEffect } from 'react'

export function AuthSyncClient({ id, token }: { id: string; token: string }) {
	useEffect(() => {
		const key = 'auth'
		const newValue = JSON.stringify({ id, token })
		const existing = localStorage.getItem(key)

		if (existing !== newValue) {
			localStorage.setItem(key, newValue)
		}
	}, [id, token])

	return null
}
