'use client'

import Image from 'next/image'

import type { ILeaderboard } from '@/types/leaderboard.types'
import {getRandomSequence} from "@/utils/getRandomSequence";

interface LeaderboardRowProps extends ILeaderboard {
	refMe: React.RefObject<HTMLDivElement>;
	index: number
}

const randomImages: number[] = getRandomSequence(32);

export const LeaderboardRow = ({ place, username, image, score, isMe, refMe, index }: LeaderboardRowProps) => {
	return (
		<div ref={isMe ? refMe : null}>
			<div
				className={`flex items-center justify-between bg-[#F3F5FA] rounded-xl px-3 py-2
					max-md:h-[50px] max-md:px-2
					${place <= 5 || isMe ? "bg-[#2A538A]" : "bg-[#102F51]"}
				`}
			>
				<div className="flex items-center gap-2">
					<div className='flex items-center gap-2.5'>
						<Image
							src={image && image !== "emptyImage.png" ? image : `/store/tournaments/persons/${randomImages[index]}.webp`}
							alt={username}
							width={24}
							height={24}
							className='rounded-full object-cover'
						/>
	
						<p className='text-base truncate max-md:text-sm'>{username || ""}</p>
					</div>
				</div>

				<span className='text-[#1ACE41] text-lg font-semibold max-md:text-base'>
					{score ? `+${score?.toLocaleString('en-US')}` : "0"}
				</span>
			</div>
		</div>
	)
}
