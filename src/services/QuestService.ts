import type { UserDataItem } from './ShopService'
import { httpRequest } from './httpRequest'
import { DailyQuestsResponse, GeneralQuestsResponse } from '@/types/quest.types'

export interface CollectRewardResponse {
	userData: UserDataItem[]
}

export class QuestService {
	private constructor() {}

	static getDaily(lang = 'en') {
		const url = `/api/quests/get-daily?lang=${lang}`
		return httpRequest<DailyQuestsResponse>(url)
	}

	static getGeneral(lang = 'en') {
		const url = `/api/quests/get-general?lang=${lang}`
		return httpRequest<GeneralQuestsResponse>(url)
	}

	static collectReward(questId: number) {
		const url = `/api/quests/collect-reward`

		return httpRequest<CollectRewardResponse>(url, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ questId })
		})
	}
}
