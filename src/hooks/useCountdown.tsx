import { useEffect, useState } from 'react'

interface TimeLeft {
	days: number
	hours: number
	minutes: number
	seconds: number
}

export default function useCountdown(
	endTime: string | number | Date | null,
	startTime: string | number | Date | null = null,
	isFuture: boolean = false
): TimeLeft {
	const [timeLeft, setTimeLeft] = useState<TimeLeft>({
		days: 0,
		hours: 0,
		minutes: 0,
		seconds: 0
	})
	
	useEffect(() => {
		const targetTime = isFuture ? new Date(startTime!).getTime() : new Date(endTime!).getTime()
		if (!targetTime) return
		
		const interval = setInterval(() => {
			const total = targetTime - new Date().getTime()
			
			if (total <= 0) {
				clearInterval(interval)
				setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
				return
			}
			
			const seconds = Math.floor((total / 1000) % 60)
			const minutes = Math.floor((total / 1000 / 60) % 60)
			const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
			const days = Math.floor(total / (1000 * 60 * 60 * 24))
			
			setTimeLeft({ days, hours, minutes, seconds })
		}, 1000)
		
		return () => clearInterval(interval)
	}, [endTime, startTime, isFuture])
	
	return timeLeft
}