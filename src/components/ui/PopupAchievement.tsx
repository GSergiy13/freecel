'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useLiveNotifications } from '@/hooks/useLiveNotifications'
import type { LocalizedNotification } from '@/types/notifications'
import {useDispatch} from "react-redux";
import {updateUserMany} from "@/store/slices/userSlice";

export default function PopupAchievement({
	lang = 'uk',
	userId,
	token
}: {
	lang?: string
	token?: string
	userId?: number
}) {
	const [current, setCurrent] = useState<LocalizedNotification | null>(null)
	const [leaving, setLeaving] = useState(false)
	const dismissed = useRef<Set<string>>(new Set())
	const timer = useRef<NodeJS.Timeout | null>(null)
	
	const dispatch = useDispatch()

	const { notifications, status, userDataUpdate } = useLiveNotifications({ language: lang, token, userId })
	
	// console.log("PopupAchievement status", status)
	// console.log("PopupAchievement notifications", notifications)
	// console.log("PopupAchievement userDataUpdate", userDataUpdate)
	// console.log("current", current)
	
	useEffect(() => {
		if (leaving) return
		
		const nextNotification = notifications.find(n => !dismissed.current.has(n.id))
		
		if (nextNotification) {
			setCurrent(nextNotification)
		} else {
			setCurrent(null)
		}
	}, [notifications, userDataUpdate, leaving, lang, dispatch])
	
	useEffect(() => {
		if (!current) return
		
		if (timer.current) clearTimeout(timer.current)
		timer.current = setTimeout(() => setLeaving(true), 10_000)
		
		return () => {
			if (timer.current) clearTimeout(timer.current)
		}
	}, [current])
	
	useEffect(() => {
		if (userDataUpdate && notifications) {
			dispatch(
				updateUserMany([
					{ key: "internalCurrency", value: userDataUpdate.internalCurrency },
					{ key: "currencyEarned", value: userDataUpdate.currencyEarned },
				])
			)
		}
	}, [notifications, dispatch, userDataUpdate])
	
	const handleAnimationEnd = () => {
		if (leaving && current) {
			dismissed.current.add(current.id)
			setCurrent(null)
			setLeaving(false)
		}
	}

	if (status !== 'connected' || !current) return null
	const { translation, type } = current

	return (
		<div
			onAnimationEnd={handleAnimationEnd}
			className={`fixed right-5 bottom-[5%] z-30
                  p-1 bg-white/60 border-2 border-white rounded-[26px] pr-[42px]
                  flex items-center gap-3
                  ${leaving ? 'animate-popup-out' : 'animate-popup-in'}`}
		>
			<div className='min-w-16 h-16 rounded-[18px] bg-orange flex justify-center items-center'>
				<Image
					src={`/icons/notifications/${type}.svg`}
					alt={type}
					width={30}
					height={30}
				/>
			</div>
			
			<p className='font-medium max-w-[300px]'>{translation.content}</p>
			
			<button
				aria-label='Close'
				onClick={() => setLeaving(true)}
				className='absolute right-2 top-1.5'
			>
				<Image
					src='/icons/exit.svg'
					alt='Exit'
					width={20}
					height={20}
				/>
			</button>
		</div>
	)
}