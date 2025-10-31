'use client'

import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

import type { UserItem } from '@/store/slices/userSlice'
import { setUserData } from '@/store/slices/userSlice'

export const UserHydration = ({ userData }: { userData: UserItem[] }) => {
	const dispatch = useDispatch()

	useEffect(() => {
		dispatch(setUserData(userData))
	}, [dispatch, userData])

	return null
}