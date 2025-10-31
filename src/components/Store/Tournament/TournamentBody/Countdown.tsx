'use client'

import moment from 'moment'

import useCountdown from '@/hooks/useCountdown'
import {useTranslations} from "next-intl";

interface CountdownProps {
	endTime: string | number | Date | null
	startTime: string | number | Date | null
	isClosed: boolean
	isFuture: boolean
}

export const Countdown = ({ endTime, startTime, isClosed, isFuture}: CountdownProps) => {
	const countdown = useCountdown(endTime, startTime, isFuture)
	
	const tt = useTranslations("Store.Tournament")

	return (
		<div
			className='flex gap-2 text-center justify-between px-5 py-3 border-b border-white/10'
			style={{background: "linear-gradient(270deg, rgba(250, 144, 37, 0.16) 0%, rgba(255, 255, 255, 0.00) 100%)"}}
		>
			{
				!isClosed ? (
					<>
						<i className="flex items-center gap-1 text-sm leading-[100%] text-black max-sm:text-xs">
							<span className='text-black/60'>{isFuture ? tt("Tournament Start") : tt("End of the tournament")}</span>
							{isFuture ? moment(startTime).format('DD.MM.YYYY') : moment(endTime).format('DD.MM.YYYY')}
						</i>
						
						<div
							className='text-white flex items-center gap-3 leading-[100%]
								max-md:gap-4 max-sm:gap-1'
						>
							<div>
								<span className='text-black text-[24px] max-sm:text-sm'>{countdown?.days}</span>
								<span className="text-black/60 text-sm pl-1 max-sm:text-xs max-sm:pl-0.5">D</span>
							</div>
							<div>
								<span className='text-black text-[24px] max-sm:text-sm'>{countdown?.hours}</span>
								<span className="text-black/60 text-sm pl-1 max-sm:text-xs max-sm:pl-0.5">H</span>
							</div>
							<div>
								<span className='text-black text-[24px] max-sm:text-sm'>{countdown?.minutes}</span>
								<span className="text-black/60 text-sm pl-1 max-sm:text-xs max-sm:pl-0.5">M</span>
							</div>
							<div>
								<span className='text-black text-[24px] max-sm:text-sm'>{countdown?.seconds}</span>
								<span className="text-black/60 text-sm pl-1 max-sm:text-xs max-sm:pl-0.5">S</span>
							</div>
						</div>
					</>
				) : (
					<i className="text-center w-full text-sm max-sm:text-xs">{tt("Tournament close")}</i>
				)
			}
		</div>
	)
}
