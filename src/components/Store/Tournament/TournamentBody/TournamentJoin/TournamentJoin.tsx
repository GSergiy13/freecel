import Image from 'next/image'
import {useTranslations} from "next-intl";
import {getRandomSequence} from "@/utils/getRandomSequence";
import {Leaderboard, Winners} from "@/types/tournament.types";
import JoinButton from "@/components/Store/Tournament/TournamentBody/TournamentJoin/JoinButton";
import ComingSoonButton from "@/components/Store/Tournament/TournamentBody/TournamentJoin/ComingSoonButton";

interface TournamentJoinProps {
	entryFee?: number
	joined: boolean
	isFuture: boolean
	onJoinClick: () => void
	leaderboard: Leaderboard[] | Winners[] | null
}

const randomImages: number[] = getRandomSequence(32);

export const TournamentJoin = ({leaderboard, entryFee, isFuture, joined, onJoinClick}: TournamentJoinProps) => {
	const tt = useTranslations("Store.Tournament")
	
	const topThree = leaderboard?.slice(0, 3);
	
	return (
		<div
			className={isFuture
				? "grid grid-cols-[31.5%_1fr_1fr] items-center gap-9 p-3 pb-0 max-[720px]:grid-cols-[1fr_auto] max-[720px]:gap-0 max-[720px]:gap-x-5 max-[720px]:gap-y-3"
				: "flex items-center gap-3 p-3 pb-0 max-sm:flex-col"
			}
		>
			<div className='flex items-center gap-2 max-sm:gap-5'>
				{!isFuture && (
					<ul className='flex items-center'>
						{(!topThree?.length ? [...Array(3)] : topThree).map((p, i) => {
							return (
								<li
									key={i}
									className='
										rounded-full overflow-hidden
										[&:not(:first-child)]:ml-[-24px]
										max-sm:[&:not(:first-child)]:ml-[-14px]
									'
								>
									<Image
										src={p?.image && p?.image !== "emptyImage.png" ? p?.image : `/store/tournaments/persons/${randomImages[i]}.webp`}
										alt='user'
										width={46}
										height={46}
										className='min-w-[46px] h-[46px] object-cover'
									/>
								</li>
							)
						})}
					</ul>
				)}
				
				<div>
					<p className='flex items-center text-sm gap-2 mb-1 text-balance'>
						<span>{tt("Join dozens of")}</span>
					</p>
					
					<div className='flex items-center gap-2.5 pt-1 text-sm max-sm:text-xs'>
						<span className='text-black/80'>{tt("Participation fee")}</span>
						
						<div className="flex items-center gap-1 border border-white/60 bg-[#F3F5FA] px-2 py-1 rounded-2xl">
							<Image
								src='/icons/coin.webp'
								alt='coin'
								width={16}
								height={16}
								className="max-sm:w-[15px] max-sm:h-[15px]"
							/>
							<span className='font-medium text-[#F8BA29] text-sm'>{entryFee}</span>
						</div>
					</div>
				</div>
			</div>
			
			{
				isFuture && (
					<div
						className="grid grid-cols-[auto_1fr_auto] items-center justify-center w-full gap-9
						max-[720px]:gap-5"
					>
						<i className="bg-black/20 w-[1px] max-h-10 h-full"/>
						
						<div className="flex flex-col h-full mx-auto">
							<p className="text-sm flex-1 ">{tt("Max players")}</p>
							<h4 className="text-xl font-bold">500</h4>
						</div>
						
						<i className="bg-black/20 w-[1px] max-h-10 h-full max-[720px]:bg-transparent"/>
					</div>
				)
			}
			
			{(!joined && !isFuture) && <JoinButton onJoinClick={onJoinClick}/>}
			
			{isFuture && (
				<div className="max-[720px]:col-start-1 max-[720px]:col-end-3">
					<ComingSoonButton />
				</div>
			)}
		</div>
	)
}
