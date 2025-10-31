'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import Ads from '@/components/Home/Hero/Ads'

import { isShowADS } from '@/constants/ads.constan'

// import { SignupBanner } from './SignupBanner'

export default function Game({
	fullScreen,
	handleFullScreenAction
}: {
	handleFullScreenAction: () => void
	fullScreen: boolean | null | undefined
}) {
	const [isPlay, setIsPlay] = useState<boolean>(false)
	const [openGame, setOpenGame] = useState<boolean>(false)
	const [showBanner, setShowBanner] = useState<boolean>(false)

	const t = useTranslations('Hero')
	const tr = useTranslations('')

	const [evaluate, setEvaluate] = useState<string | null>('')

	useEffect(() => {
		const handleMessage = (event: MessageEvent) => {
			if (event.data?.type === 'customEvent') {
				console.log('Message received from iframe:', event.data)
				setShowBanner(true)
			}
		}

		window.addEventListener('message', handleMessage)

		return () => {
			window.removeEventListener('message', handleMessage)
		}
	}, [])

	const handleOpenGame = () => {
		setOpenGame(true)
		setIsPlay(true)

		const iframe = document.getElementById('unityIframe') as HTMLIFrameElement

		if (iframe?.contentWindow) {
			iframe.contentWindow.postMessage({ type: 'startGame', data: 'startGame' }, '*')
		}
	}

	const closeGame = () => {
		setOpenGame(false)
	}

	const closeBanner = () => {
		setShowBanner(false)

		const iframe = document.getElementById('unityIframe') as HTMLIFrameElement

		if (iframe?.contentWindow) {
			iframe.contentWindow.postMessage({ type: 'closeBanner', data: 'closeBanner' }, '*')
		}
	}

	const handleEvaluate = (value: string) => {
		localStorage.setItem('solitare', value)
		setEvaluate(value)
	}

	useEffect(() => {
		const evaluateData: string | null = localStorage.getItem('solitare')
		setEvaluate(evaluateData || '')
	}, [])

	useEffect(() => {
		if (fullScreen) {
			document.body.style.overflow = 'hidden'
		} else {
			document.body.style.overflow = ''
		}
	}, [fullScreen])

	const handleShare = async () => {
		if (navigator.share) {
			try {
				await navigator.share({
					title: 'Awesome Game',
					text: 'Check out this awesome game!',
					url: window.location.href
				})
				console.log('Successfully shared!')
			} catch (error) {
				console.error('Error sharing:', error)
			}
		} else {
			alert('Web Share API is not supported in this browser.')
		}
	}

	return (
		<div className={`overflow-hidden`}>
			{/*<SignupBanner />*/}

			{openGame && (
				<button
					className='lg:hidden bg-orange fixed z-[120] left-2 top-2 py-1 bg-blue flex items-center gap-2 px-2 rounded-md'
					onClick={closeGame}
				>
					<Image
						src='/icons/exit-dor.svg'
						alt='Exit'
						width={18}
						height={18}
					/>
					<span className='font-xs text-white'>{tr('exit')}</span>
				</button>
			)}

			<div
				className={`relative p-[28.01%] min-h-[380px] rounded-xl overflow-hidden
        ${
					!openGame
						? 'before:absolute before:w-full before:h-full before:left-0 before:top-0 max-sm:h-[calc(100dvh-100px)]' +
							'before:bg-[rgba(41, 100, 118, 0.5)]'
						: ''
				}
        ${
					openGame
						? 'max-lg:fixed max-lg:w-full max-lg:h-full max-lg:left-0 max-lg:top-0 max-lg:z-[110] max-lg:rounded-none ' +
						'max-lg:pt-0 max-sm:!mx-0 '
						: ''
				}`}
			>
				{/* Banner */}
				{showBanner && (
					<div className='absolute top-0 left-0 w-full h-full bg-black/80 filter:blur-md flex items-center justify-center z-30 p-5'>
						<div className='bg-white p-4 flex flex-col w-full'>
							<div className='text-center text-lg font-semibold h-52 border'>
								{isShowADS && <Ads />}
							</div>
							<button
								id='close_banner'
								className='bg-[#274374] mx-auto mt-4 text-white px-4 py-2 rounded-md'
								onClick={closeBanner}
							>
								{tr('close')}
							</button>
						</div>
					</div>
				)}

				{/*GAME*/}
				<iframe
					id='unityIframe'
					src={'/game/index.html'}
					frameBorder='0'
					className={`${
						openGame ? 'absolute z-0 w-full h-full left-0 top-0 object-cover' : 'hidden'
					}`}
				/>

				{!openGame && (
					<div className='absolute w-full h-full left-0 top-0 flex justify-center flex-col items-center gap-8'>
						<Image
							src='/logo_mobile.webp'
							alt='Logo'
							width={214}
							height={138}
						/>

						<button
							className='btn h-[46px] flex items-center gap-2.5 !px-10'
							aria-label='play'
							onClick={handleOpenGame}
						>
							{isPlay ? tr('continue') : t('playNow')}
							<Image
								src='/icons/play.svg'
								alt='play'
								width={32}
								height={32}
							/>
						</button>

						<Image
							src='/game-bg.webp'
							alt='Solitare'
							fill
							quality={100}
							sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
							className='absolute w-full h-full left-0 top-0 z-[-1] object-cover'
						/>
					</div>
				)}
			</div>

			<div className='flex items-center justify-between gap-5 mt-6 max-lg:bg-none max-lg:mt-3'>
				<div className='flex items-center gap-5'>
					<Image
						src='/logo.webp'
						alt='Logo'
						width={74}
						height={48}
						className='w-[74px] h-[48px] max-sm:w-[46px] max-sm:h-[35px] object-contain'
					/>

					<div className='max-md:hidden'>
						<div className={`font-bold text-2xl ${fullScreen ? "text-white" : "text-black"}`}>{t('gameTitle')}</div>
						<div className='text-xs font-medium text-[#939393]'>
							{t('gameGenre')}
							<span className='text-orange'> {t('gamePuzzle')}</span>
						</div>
					</div>
				</div>
				<div className='flex items-center gap-[30px] max-sm:gap-3'>
					<button
						className='flex items-center gap-2'
						aria-label='like'
						onClick={() => handleEvaluate('like')}
					>
						<Image
							src={`/icons/${fullScreen ? "like-white" : "like"}${evaluate === 'like' ? '-active' : ''}.svg`}
							alt='Logo'
							width={24}
							height={24}
							className='min-w-[24px] min-h-[24px]'
						/>
						<span className={`${evaluate === 'like' ? 'text-green-600' : ''} ${fullScreen ? "text-white" : "text-black"}`}>20K</span>
					</button>

					<button
						className='flex items-center'
						aria-label='share'
						onClick={handleShare}
					>
						<Image
							src={`/icons/${fullScreen ? "share-t-white" : "share-t"}.svg`}
							alt='share'
							width={24}
							height={24}
							className='min-w-[24px] min-h-[24px]'
						/>
					</button>

					<button
						className='flex items-center max-lg:hidden'
						aria-label='fullscreen'
						onClick={handleFullScreenAction}
					>
						<Image
							src={`/icons/${fullScreen ? 'collapse' : 'fullscreen'}.svg`}
							alt='Logo'
							width={24}
							height={24}
							className='min-w-[24px] min-h-[24px]'
						/>
					</button>
				</div>
			</div>
		</div>
	)
}
