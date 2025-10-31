'use client'

import { LeaderboardRow } from './LeaderboardRow'
import Image from "next/image";
import {useRef} from "react";
import {Leaderboard, Winners} from "@/types/tournament.types";
import {LeaderboardRowClosed} from "@/components/Store/Tournament/TournamentBody/Leaderboard/LeaderboardRowClosed";
import {useTranslations} from "next-intl";

interface LeaderboardTableProps {
	leaderboard: Leaderboard[] | Winners[] | null
	refMe: React.RefObject<HTMLDivElement>
	toggleLeaderboardAction: () => void;
	showLeaderboard: boolean
	isClosed: boolean
}

export const LeaderboardTable = ({ leaderboard, refMe, showLeaderboard, toggleLeaderboardAction, isClosed }: LeaderboardTableProps) => {
	const tt = useTranslations("Store.Tournament")
	
	const bodyRef = useRef<HTMLDivElement | null>(null)
	
	return (
		<>
			<div
				className={`relative mx-3 before:absolute before:left-0 before:bottom-0 before:w-full before:h-[60px] rounded-xl overflow-hidden
					before:z-[2] before:pointer-events-none before:transition-all before:duration-300
					${isClosed || Number(bodyRef.current?.scrollHeight) < 261 ? "before:bg-transparent" : "before:bg-tournamentListGradient"}
					${showLeaderboard ? "before:opacity-60" : "before:opacity-0"}`}
			>
				<div
					className="relative flex flex-col gap-0.5 mt-[15px] pr-2 transition-all duration-300 overflow-x-hidden scrollbar-h"
					ref={bodyRef}
					style={{height: `${showLeaderboard ? bodyRef.current?.scrollHeight : 0}px`, maxHeight: "262px"}}
				>
					{leaderboard?.map((item, idx) => {
						return (
							isClosed ? (
								<LeaderboardRowClosed
									key={`closed-${item.userId ?? idx}`}
									{...item}
									refMe={refMe}
									index={idx + 1}
								/>
							) : (
								<LeaderboardRow
									key={`leaderboard-${item.userId ?? idx}`}
									{...item}
									refMe={refMe}
									index={idx + 1}
								/>
							)
						)
					})}
				</div>
			</div>
			
			{
				leaderboard && <div className="flex justify-center pt-[15px]">
          <button
            className="flex items-center gap-3 relative bg-orange py-1 px-3"
            onClick={toggleLeaderboardAction}
          >
            <Image
              src="/store/tournaments/left-corner.svg" alt="Bachground" width={21} height={25}
              className="absolute h-full left-[-21px] top-0 bottom-0 object-cover"
            />
            <Image
              src="/store/tournaments/right-corner.svg" alt="Bachground" width={21} height={25}
              className="absolute h-full right-[-21px] top-0 bottom-0 object-cover"
            />

            <span className="text-white text-sm">
							{showLeaderboard
								? `${tt("Hide")} ${isClosed ? tt("Winners") : tt("Leaderboard")}`
								: `${tt("View")} ${isClosed ? tt("Winners") : tt("Leaderboard")}`}
						</span>

            <Image
              src="/icons/chevron-small-down-white.svg" alt="Arrow" width={16} height={16}
              className={`transition duration-300 ${showLeaderboard ? "rotate-180" : "rotate-0"}`}
            />
          </button>
        </div>
			}
		</>
	)
}
