'use client'

import { useEffect, useState } from 'react'

import { notificationsService } from '@/services/notificationsService'
import type {
	LocalizedNotification,
	Notification,
	Status,
	Translation
} from '@/types/notifications'

interface Options {
	language?: string
	token?: string
	userId?: number
}

function chooseTranslation(n: Notification, lang: string): Translation {
	return (
		n.translations.find(t => t.language === lang) ??
		n.translations.find(t => t.language === 'en') ??
		n.translations[0]
	)
}

export function useLiveNotifications({ language = 'uk', token, userId }: Options = {}) {
	const [notifications, setNotifications] = useState<LocalizedNotification[]>([])
	const [status, setStatus] = useState<Status>(notificationsService.getStatus())
	const [userDataUpdate, setUserDataUpdate] = useState<{ internalCurrency: string; currencyEarned: string } | null>(null)
	
	useEffect(() => {
		notificationsService.connect(language, token, userId)
		
		const onUserDataUpdate = (e: Event) => {
			const { detail } = e as CustomEvent<{ internalCurrency: string; currencyEarned: string }>
			setUserDataUpdate(detail)
		};
		
		const onNotification = (e: Event) => {
			const { detail } = e as CustomEvent<Notification>
			
			const localized: LocalizedNotification = {
				...detail,
				translation: chooseTranslation(detail, language)
			}
			
			setNotifications(prev => [localized, ...prev])
		}
		
		const onStatus = (e: Event) => setStatus((e as CustomEvent<Status>).detail)
		
		notificationsService.addEventListener('notification', onNotification)
		notificationsService.addEventListener('status', onStatus)
		notificationsService.addEventListener('user-data-updated', onUserDataUpdate);
		
		return () => {
			notificationsService.removeEventListener('notification', onNotification)
			notificationsService.removeEventListener('status', onStatus)
			notificationsService.removeEventListener('user-data-updated', onUserDataUpdate);
			notificationsService.disconnect()
			
		}
	}, [language, token, userId])
	
	return { notifications, status, userDataUpdate }
}




// useEffect(() => {
// 	notificationsService.connect(language, token, userId)
//
// 	const onNotification = (e: Event) => {
// 		const { detail } = e as CustomEvent<Notification>
//
// 		const localized: LocalizedNotification = {
// 			...detail,
// 			translation: chooseTranslation(detail, language)
// 		}
//
// 		setNotifications(prev => [localized, ...prev])
// 	}
//
// 	const onStatus = (e: Event) => setStatus((e as CustomEvent<Status>).detail)
//
// 	notificationsService.addEventListener('notification', onNotification)
// 	notificationsService.addEventListener('status', onStatus)
//
// 	return () => {
// 		notificationsService.removeEventListener('notification', onNotification)
// 		notificationsService.removeEventListener('status', onStatus)
// 		notificationsService.disconnect()
// 	}
// }, [language, token, userId])