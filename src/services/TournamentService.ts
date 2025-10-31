import { httpRequest } from '@/services/httpRequest'
import { LeaderboardResponse } from '@/types/leaderboard.types'
import type { TournamentData } from '@/types/tournament.types'

export interface ActiveTournamentResponse {
	tournament: TournamentData | null
}

export interface ClosedTournamentsResponse {
	tournaments: TournamentData[]
}

export interface JoinTournamentResponse {
	message: string
	userData?: { key: string; value: number }[]
}

export class TournamentService {
	private constructor() {}

	static getActive(lang: string) {
		return httpRequest<ActiveTournamentResponse>(`/api/tournament/get-tournaments?lang=${lang}`)
	}

	static getClosed(lang: string) {
		return httpRequest<ClosedTournamentsResponse>(
			`/api/tournament/get-close-tournaments?lang=${lang}`
		)
	}

	static join(tournamentId: number) {
		return httpRequest<JoinTournamentResponse>('/api/tournament/join', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ tournamentId })
		})
	}

	static getLeaderboard(id: number) {
		return httpRequest<LeaderboardResponse>(`/api/tournament/get-leaderboard?id=${id}`, {
			revalidate: 1800
		})
	}
	
	static getList(lang: string) {
		return httpRequest<{ tournaments: TournamentData[] }>(
			`/api/tournament/get-tournaments-list?lang=${lang}`
		)
	}
}
