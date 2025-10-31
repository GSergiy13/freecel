export interface ILeaderboard {
	userId: number
	username: string
	image: string
	score: number
	place: number
	isMe: boolean
	createdAt?: string
	reward?: number
}

export interface LeaderboardResponse {
	success: boolean
	leaderboard: ILeaderboard[]
}
