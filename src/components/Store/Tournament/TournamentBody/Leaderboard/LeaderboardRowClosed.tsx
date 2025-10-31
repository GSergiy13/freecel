'use client'

import Image from 'next/image'
import { useMemo } from 'react'

import type { ILeaderboard } from '@/types/leaderboard.types'
import {getRandomSequence} from "@/utils/getRandomSequence";

interface LeaderboardRowProps extends ILeaderboard {
	refMe: React.RefObject<HTMLDivElement>;
	index: number
}

const randomImages: number[] = getRandomSequence(32);

export const LeaderboardRowClosed = ({ username, image, score, reward, isMe, refMe, index }: LeaderboardRowProps) => {
	const isTop3 = useMemo(() => index <= 3, [index]);
	
	return (
		<div ref={isMe ? refMe : null}>
			<div
				className={`grid grid-cols-[40%_auto_1fr_auto_1fr] items-center gap-5 bg-[#F3F5FA] rounded-xl px-3 py-2
				max-ms:px-2
				${index <= 5 || isMe ? "bg-[#F3F5FA]" : "bg-[#F3F5FA]"}`}
			>
				<div className="flex items-center gap-2">
					{isTop3 && score !== 0 ? (
						<Image
							src={`/store/star-${index}.svg`}
							alt='Star'
							width={24}
							height={24}
							className="max-sm:w-4 max-sm:h-4"
						/>
					) : (
						<span className='text-xl font-semibold min-w-6 text-center'>
							{index}
						</span>
					)}
					
					<Image
						src={image && image !== "emptyImage.png" ? image : `/store/tournaments/persons/${randomImages[index]}.webp`}
						alt={username}
						width={24}
						height={24}
						className='rounded-full object-cover max-sm:w-4 max-sm:h-4'
					/>
					
					<p className='text-base truncate max-sm:text-xs'>{username || ""}</p>
				</div>
				
				<i className="bg-black/20 w-[1px] h-full"/>
				
				<span className='text-[#1ACE41] text-center text-lg font-semibold max-sm:text-xs'>
					{score ? `+${score?.toLocaleString('en-US')}` : "0"}
				</span>
				
				<i className="bg-black/20 w-[1px] h-full"/>
				
				<span className='flex items-center justify-end gap-2 text-lg font-semibold max-sm:text-xs'>
					{reward ? `+${reward?.toLocaleString('en-US')}` : "0"}
					<Image src={`/icons/diamond.svg`} alt='diamond' width={24} height={24} className="max-sm:w-4 max-sm:h-4"/>
				</span>
			</div>
		</div>
	)
}
