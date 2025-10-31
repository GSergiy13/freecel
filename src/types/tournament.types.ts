export interface Leaderboard {
	userId: number
	username: string
	image: string
	score: number
	reward: number
	place: number
	isMe: boolean
}

export interface Winners {
	userId: number
	username: string
	image: string
	score: number
	reward: number
	place: number
	isMe: boolean
}

export interface TournamentData {
	id: number
	title: string
	image: string
	description: string
	playersCount: number
	endTime: string
	startTime: string
	createdAt: string
	status: string
	entryFee?: number
	joined?: boolean
	rewardAmount?: number[]
	winners: Winners[]
	leaderboard: Leaderboard[]
}
