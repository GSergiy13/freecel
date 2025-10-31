'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

interface TournamentInfoProps {
	image?: string
	title?: string
	description?: string
	rewardAmount?: number[]
	isClosed: boolean
}

export const TournamentInfo = ({
	image,
	title,
	description,
	rewardAmount,
	isClosed
}: TournamentInfoProps) => {
	const [hasImage, setHasImage] = useState(false);

	useEffect(() => {
		if (!image || isClosed || image.includes("default.jpg") || image.includes("emptyImage")) return

		fetch(image, { method: 'HEAD' })
			.then(res => {
				if (res.ok) setHasImage(true)
				else setHasImage(false)
			})
			.catch(() => setHasImage(false))
	}, [image, isClosed]);

	const imageSrc =
		hasImage && image && !image.includes("emptyImage") && !image.includes("default.jpg") && !isClosed
			? image
			: '/store/tournaments/cup-bg.webp'

	return (
		<div
			className='bg-white p-5 pr-2 rounded-[14px] grid grid-cols-[1fr_auto] gap-3 justify-between
			max-sm:flex-col max-sm:items-start max-sm:gap-3 max-sm:grid-cols-1 max-sm:px-2 max-sm:py-3'
		>
			<div className='flex flex-col h-full gap-3 max-sm:w-full max-sm:order-2 max-sm:px-3'>
				<h4
					className={`flex items-center gap-3 text-dark-blue font-bold text-xl max-sm:text-base`}
				>
					<Image src="/store/tournaments/trophy.svg" alt="Cup" width={20} height={20} />
					{title ? title : ""}
				</h4>
				
				<p className='text-sm text-black/90 mb-3.5 max-sm:mb-3 max-sm:text-xs flex-1'>
					{description}
				</p>
				
				<div className='flex items-center gap-2 max-sm:justify-between flex-wrap'>
					{rewardAmount?.map((amount, index) => (
						<span
							key={index}
							className='flex items-center gap-1 text-white max-sm:text-sm'
						>
							<span
								className="text-sm text-black/80 max-sm:text-xs">{index + 1}{index === 0 ? "ST" : index === 1 ? "ND" : "RD"}</span>
							<b className='text-black font-bold'>{amount.toLocaleString('en-EN')}</b>
							<Image
								src='/icons/diamond.svg'
								alt='diamond'
								width={16}
								height={16}
							/>
						</span>
					))}
				</div>
			</div>
			
			<div
				className='relative min-w-[288px] h-[162px] bg-[#406ead] rounded-[16px] flex justify-center items-center
				overflow-hidden max-sm:max-w-[343px] max-sm:w-full max-sm:mx-auto max-sm:h-[180px]'
				style={{
					boxShadow: "13px 41px 12px 0 rgba(0, 0, 0, 0.00), 8px 27px 11px 0 rgba(0, 0, 0, 0.02), 5px 15px 9px 0 " +
						"rgba(0, 0, 0, 0.07), 2px 7px 7px 0 rgba(0, 0, 0, 0.12), 1px 2px 4px 0 rgba(0, 0, 0, 0.14)"
				}}
			>
				<Image
					src={imageSrc}
					alt='Cup'
					fill
					className='absolute w-full h-full left-0 top-0 object-cover'
				/>
			</div>
		</div>
	)
}
