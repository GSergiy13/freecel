export type Translation = {
	language: string
	title: string
	content: string
}

export type Notification = {
	id: string
	type: string
	isRead: boolean
	createdAt: string
	translations: Translation[]
}

export interface LocalizedNotification extends Omit<Notification, 'translations'> {
	translation: Translation
}

export type Status = 'connecting' | 'connected' | 'error' | 'disconnected'
