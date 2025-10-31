'use client'

import ReconnectingWebSocket from 'reconnecting-websocket'
import type { Notification, Status } from '@/types/notifications'

class NotificationsService extends EventTarget {
	private socket: ReconnectingWebSocket | null = null
	private status: Status = 'disconnected'

	getStatus() {
		return this.status
	}

	connect(language = 'en', token?: string, userId?: number) {
		if (this.socket || this.status === 'connecting') return
		if (!token || !userId) return this.updateStatus('error')

		this.updateStatus('connecting')

		try {
			const queryParams = new URLSearchParams({
				token,
				userId: String(userId),
				language,
			})

			const socketUrl = `wss://playfreecell.traders.bz/ws/?${queryParams.toString()}`;

			this.socket = new ReconnectingWebSocket(socketUrl, [], {
				reconnectInterval: 2000,
				maxRetries: 10,

				WebSocket: typeof window !== 'undefined' ? window.WebSocket : undefined,
			} as never)

			this.socket.addEventListener('open', () => {
				this.updateStatus('connected')

				this.socket?.send(JSON.stringify({
					type: 'auth',
					payload: { token, userId, language },
				}))
			})

			this.socket.addEventListener('close', () => this.updateStatus('disconnected'))
			this.socket.addEventListener('error', () => this.updateStatus('error'))

			this.socket.addEventListener('message', (event: MessageEvent) => {
				try {
					const data = JSON.parse(event.data)

					if (data.type === 'notification' || data.event === 'notification') {
						const payload = data.payload ?? data.data

						this.dispatchEvent(new CustomEvent<Notification>('notification', {
							detail: payload
						}))
					}
					
					if (data.type === 'user-data-updated' || data.event === 'user-data-updated') {
						const payload = data.payload ?? data.data
						
						this.dispatchEvent(new CustomEvent<Notification>('user-data-updated', {
							detail: payload
						}))
					}

				} catch (err) {
					console.error(`[WS] Invalid JSON: ${err}`, event.data)
				}
			})
		} catch (err) {
			console.error('[WS] Connection error:', err)
			this.updateStatus('error')
		}
	}

	disconnect() {
		this.socket?.close()
		this.socket = null
		this.updateStatus('disconnected')
	}

	private updateStatus(s: Status) {
		this.status = s
		this.dispatchEvent(new CustomEvent<Status>('status', { detail: s }))
	}
}

export const notificationsService = new NotificationsService()