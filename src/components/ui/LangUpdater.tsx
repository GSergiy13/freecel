'use client'

import { useParams } from 'next/navigation'
import { useEffect } from 'react'

export function LangUpdater() {
	const params = useParams()
	const locale: string = params.locale as string || 'en'
	
	useEffect(() => {
		document.documentElement.lang = locale
	}, [locale])
	
	return null
}