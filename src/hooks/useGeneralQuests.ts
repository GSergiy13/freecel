'use client'

import { useEffect, useState } from 'react'

import { QuestService } from '@/services/QuestService'
import { QuestDTO, QuestItem } from '@/types/quest.types'

const toActive = (q: QuestDTO): QuestItem => ({
	uid: `ga-${q.id ?? q.generalQuestId}`,
	rewardId: q.rewardId ?? 0,
	text: q.description,
	coins: q.rewardAmount,
	active: true,
	top: false,
	process: `${q.completedStages}/${q.stageCount}`
})

const toCompleted = (q: QuestDTO): QuestItem => ({
	uid: `gc-${q.id ?? q.generalQuestId}`,
	rewardId: q.rewardId ?? 0,
	text: q.description,
	coins: q.rewardAmount,
	active: false,
	top: false,
	completed: true,
	icon: '/store/check.svg'
})

const toReward = (q: QuestDTO): QuestItem => ({
	uid: `gr-${q.rewardId}`,
	rewardId: q.rewardId,
	text: q.description,
	coins: q.rewardAmount,
	active: false,
	top: true,
	completed: true,
	icon: '/store/medal-star.svg'
})

export function useGeneralQuests(lang = 'en') {
	const [reward, setReward] = useState<QuestItem[]>([])
	const [active, setActive] = useState<QuestItem[]>([])
	const [completed, setCompleted] = useState<QuestItem[]>([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		;(async () => {
			try {
				const data = await QuestService.getGeneral(lang)
				if (!data) return
				setReward(data.quests.rewardQuests.map(toReward))
				setActive(data.quests.activeQuests.map(toActive))
				setCompleted(data.quests.completedQuests.map(toCompleted))
			} catch (e) {
				console.error(String(e))
				setReward([])
				setActive([])
				setCompleted([])
			} finally {
				setLoading(false)
			}
		})()
	}, [lang])

	return { reward, active, completed, loading }
}
