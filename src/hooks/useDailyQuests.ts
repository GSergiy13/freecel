'use client'

import { useEffect, useState } from 'react'

import { QuestService } from '@/services/QuestService'
import type { QuestDTO, QuestItem } from '@/types/quest.types'

const mapActive = (q: QuestDTO): QuestItem => ({
	uid: `a-${q.id ?? q.dailyQuestId}`,
	rewardId: q.rewardId ?? 0,
	dailyQuestId: q.dailyQuestId ?? q.id,
	text: q.description,
	coins: q.rewardAmount,
	active: true,
	top: false,
	process: `${q.completedStages}/${q.stageCount}`
})

const mapCompleted = (q: QuestDTO): QuestItem => ({
	uid: `c-${q.rewardId}`,
	rewardId: q.rewardId,
	text: q.description,
	coins: q.rewardAmount,
	active: false,
	top: true,
	completed: true,
	icon: '/store/medal-star.svg'
})

export function useDailyQuests(lang = 'en') {
	const [active, setActive] = useState<QuestItem[]>([])
	const [completed, setCompleted] = useState<QuestItem[]>([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		;(async () => {
			try {
				const data = await QuestService.getDaily(lang)

				if (!data) return

				setActive(data.quests.activeQuests.map(mapActive))
				setCompleted(data.quests.rewardQuests.map(mapCompleted))
			} catch (e) {
				console.error(String(e))
				setActive([])
				setCompleted([])
			} finally {
				setLoading(false)
			}
		})()
	}, [lang])

	return { active, completed, loading }
}
