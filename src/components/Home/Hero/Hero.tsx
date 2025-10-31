'use client'

import { useTranslations } from 'next-intl'
// import dynamic from 'next/dynamic'
import { useCallback, useState } from 'react'

import Ads from '@/components/Home/Hero/Ads'
import Game from '@/components/Home/Hero/Game'

import { isShowADS } from '@/constants/ads.constan'
import { Locale } from '@/app/[locale]/types'
import Image from "next/image";

// const GamesLinks = dynamic(() => import('@/components/Home/Hero/GamesLinks'), {
// 	ssr: false
// })

const labelItems: string[] = ["PUZZLE", "RELAX GAME", "BOARD", "LOGIC", "BRAIN", "meditation", "NUMBERS"]

export default function Hero({ locale }: { locale: Locale }) {
	const [fullScreen, setFullScreen] = useState<boolean>(false)
	const t = useTranslations('Hero')

	const handleFullScreen = useCallback(() => {
		return setFullScreen(!fullScreen)
	}, [fullScreen])

	return (
		<section
			className={`pt-[30px] relative overflow-hidden
			${locale === 'ar' ? '!text-right' : ''}`}
		>
			<div className='container'>
				<div className='relative'>
					<Image
						src={"/hero/cards.webp"} alt="Cards" width={338} height={437}
						className="absolute z-[-1] -left-[280px] top-10 w-[338px] h-[437px] object-contain pointer-events-none"
					/>
					<Image
						src={"/hero/card-1.webp"} alt="Cards" width={232} height={232}
						className="absolute z-[-1] -right-[172px] top-10 w-[232px] h-[232px] object-contain pointer-events-none"
					/>
					<Image
						src={"/hero/card-2.webp"} alt="Cards" width={665} height={734}
						className="absolute z-[-1] -right-[575px] top-[300px] w-[665px] h-[734px] object-contain pointer-events-none"
					/>
					
					<div>
						<div
							className={`grid grid-cols-[1fr_306px] gap-[31px] max-lg:grid-cols-1
              ${
								fullScreen
									? 'scrollbar fixed z-[110] w-full h-full left-0 top-0 !py-3 !px-[8%] bg-black/80 backdrop-blur-xl max-mdb:p-0'
									: ''
							}`}
						>
							<div className={`flex flex-col gap-6`}>
								<Game
									fullScreen={fullScreen}
									handleFullScreenAction={handleFullScreen}
								/>
								{/*{!fullScreen && <GamesLinks locale={locale} />}*/}
							</div>

							<div
								className={`relative h-full rounded-xl overflow-hidden
                ${fullScreen ? 'top-1/2 translate-y-[-50%] max-lg:min-h-[200px]' : ''}`}
							>
								{isShowADS && <Ads />}
							</div>
						</div>
					</div>

					<div
						className='grid grid-cols-[minmax(auto,_676px),_minmax(auto,_604px)] py-[60px] gap-8 justify-between
						max-sm:grid-cols-1 max-sm:py-10'
					>
						<div className='flex flex-col gap-3.5'>
							<h1 className='text-[38px] leading-[105%] text-dark-blue uppercase font-[1000] max-sm:text-2xl'>
								{t('subtitle')}
							</h1>

							<div className='flex flex-col gap-5'>
								<p>{t('text')}</p>
							</div>
							
							<ul className="flex flex-wrap gap-2.5 mt-6">
								{labelItems.map((el, i ) => (
									<li
										key={i}
										className="flex items-center text-sm rounded-[100px] px-5 h-[30px] bg-[#273B731A] uppercase text-[#273B73]"
									>
										{t(el)}
									</li>
								))}
							</ul>
						</div>

						<div className='relative max-sm:h-[200px]'>{isShowADS && <Ads />}</div>
					</div>
				</div>
			</div>
		</section>
	)
}
