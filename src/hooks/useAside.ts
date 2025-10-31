'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'
import { useDispatch } from 'react-redux'

import { clearUserData } from '@/store/slices/userSlice'

import { formatNumber } from '@/utils/formatNumberUtils'
import { getImageSrc } from '@/utils/getImageUrlUtils'

type UseAsideParams = {
	user: Record<string, string | number>
}

export const useAside = ({ user }: UseAsideParams) => {
	const router = useRouter()
	const dispatch = useDispatch()
	const query = useSearchParams()
	const isSettings = query.get('menu') === 'settings'

	const imageSrc = getImageSrc(user.image as string | undefined)
	const currencyEarned = formatNumber(user.currencyEarned)
	const internalCurrency = formatNumber(user.internalCurrency)

	const logout = useCallback(async () => {
		try {
			const res = await fetch(`/api/logout`, { method: 'POST' })
			if (res.ok) {
				router.refresh()

				dispatch(clearUserData())
			} else {
				console.error('Failed to log out')
			}
		} catch (e) {
			console.error('Error while logging out:', e)
		}
	}, [router, dispatch])

	return {
		isSettings,
		imageSrc,
		currencyEarned,
		internalCurrency,
		logout,
	}
}
