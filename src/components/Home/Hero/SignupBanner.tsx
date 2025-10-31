'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

import type { RootState } from '@/store'

const BANNER_STORAGE_KEY = 'bannerHiddenUntil'

export const SignupBanner = () => {
	const t = useTranslations('Hero')
	const [isBannerVisible, setIsBannerVisible] = useState<boolean>(false)
	const router = useRouter()

	const userData = useSelector((state: RootState) => state.user.data)
	const isAuthorized = Array.isArray(userData)

	useEffect(() => {
		if (isAuthorized) {
			setIsBannerVisible(false)
			return
		}

		const hiddenUntil = localStorage.getItem(BANNER_STORAGE_KEY)
		const now = new Date().getTime()

		if (!hiddenUntil || now > Number(hiddenUntil)) {
			setIsBannerVisible(true)
		}
	}, [isAuthorized])

	const closeBanner = () => {
		const hideUntil = new Date().getTime() + 3 * 60 * 60 * 1000 // 3 години
		localStorage.setItem(BANNER_STORAGE_KEY, hideUntil.toString())
		setIsBannerVisible(false)
	}

	const handleJoinClick = () => {
		router.push('/signup')
	}

	if (isAuthorized || !isBannerVisible) {
		return null
	}

	return (
		<div
			className='relative flex items-center justify-between  py-1 px-2'
			style={{background: 'linear-gradient(90deg, #24124F 0%, #5229B5 100%)'}}
		>
			<div className='pl-5 flex items-center gap-2 max-md:pl-0'>
				<span className='font-bold text-sm text-white uppercase max-md:text-[10px] max-md:font-extrabold'>
					{t('banner_title')}
				</span>
			</div>

			<div className='flex items-center gap-2'>
				<button
					className='rounded-[50px] bg-white/10 text-sm font-medium border border-white/40 py-1 px-3 text-white max-md:text-[10px]'
					onClick={closeBanner}
				>
					{t('banner_close')}
				</button>

				<button
					className='flex items-center justify-center gap-2.5 rounded-[50px] bg-orange
					py-1 px-2 min-w-[148px] text-white font-medium max-md:min-w-[120px] max-md:text-[10px]'
					style={{boxShadow: "0 10px 20px 0 rgba(54, 154, 17, 0.20), 0 3px 2px 0 #FBA127 inset, 0 -6px 4px 0 #FAB628 inset"}}
					onClick={handleJoinClick}
				>
					<span>{t('banner_join')}</span>
					<Image
						src='/icons/gift.svg'
						alt='Gift'
						width={18}
						height={18}
						className='w-[18px] h-[18px] max-md:w-[16px] max-md:h-[16px]'
					/>
				</button>
			</div>
		</div>
	)
}
