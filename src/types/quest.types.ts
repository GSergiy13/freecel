export interface QuestDTO {
	id?: number
	rewardId: number
	dailyQuestId?: number
	generalQuestId?: number
	description: string
	rewardAmount: number
	completedStages?: number
	stageCount?: number
	isCollected?: boolean
	type?: 'daily' | 'general' | string
}

export interface DailyQuestsResponse {
	nextUpdateAt: string
	quests: {
		activeQuests: QuestDTO[]
		rewardQuests: QuestDTO[]
	}
	success: boolean
}

export interface GeneralQuestsResponse {
	quests: {
		completedQuests: QuestDTO[]
		activeQuests: QuestDTO[]
		rewardQuests: QuestDTO[]
	}
	success: boolean
}

export interface QuestItem {
	uid: string
	rewardId: number
	dailyQuestId?: number
	generalQuestId?: number
	text: string
	coins: number
	active: boolean
	top: boolean
	completed?: boolean
	icon?: string
	process?: string
}
