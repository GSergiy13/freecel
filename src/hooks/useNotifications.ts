import { useEffect, useState } from 'react'

export type NotificationType = 'welcome' | 'rewards' | 'user-update' | 'quest' | 'tournament'

export interface Notification {
	id: number
	type: NotificationType
	isRead: boolean
	createdAt: string
	title: string
	content: string
}

export function useNotifications(lang: string) {
	const [loading, setLoading] = useState(true)
	const [data, setData] = useState<Notification[]>([])

	useEffect(() => {
		const controller = new AbortController()

		;(async () => {
			try {
				const res = await fetch(`/api/notification?lang=${lang}`, {
					signal: controller.signal
				})

				if (!res.ok) throw new Error('FetchError')

				const json: Notification[] = await res.json()
				setData(json ?? [])
			} catch (e) {
				if ((e as Error).name !== 'AbortError') console.error('Не вдалося завантажити сповіщення')
			} finally {
				setLoading(false)
			}
		})()

		return () => controller.abort()
	}, [lang])

	return { notifications: data, loading }
}
