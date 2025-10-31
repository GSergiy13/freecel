'use client'

import {useTranslations} from 'next-intl'
import Image from 'next/image'
import {usePathname} from 'next/navigation'
import { useSelector } from 'react-redux'

import Languages from '@/components/Header/Languages'
import MenuButton from '@/components/Header/MenuButton'
import Navbar from '@/components/Header/Navbar'
import User from '@/components/Header/User'

import { Link } from '@/i18n/routing'
import type { RootState } from '@/store'
import {useEffect, useState} from "react";

export default function Header() {
	const [isReady, setIsReady] = useState(false)
	
	useEffect(() => {
		setIsReady(true)
	}, [])
	
	const t = useTranslations()
	const pathname = usePathname()
	
	const userData = useSelector((state: RootState) => state.user.data);
	
	const showHeader =
		pathname.includes('signin') || pathname.includes('signup') || pathname.includes('recover')

	const isAuthorized = Array.isArray(userData);
	
	return (
		<>
			{!showHeader && (
				<header className='relative z-50 bg-white'>
					<div className='container'>
						<div
							className='px-6 min-h-20 flex items-center justify-between rounded-xl
							max-lg:bg-none'
						>
							<div className='flex items-center gap-10'>
								<Link href='/'>
									<Image
										src='/logo.webp'
										alt='Logo'
										width={69}
										height={45}
										priority
										className='w-[69px] h-[45px] max-lg:w-[56px] max-lg:h-[36px] object-contain'
									/>
								</Link>

								<div className='flex items-center gap-2 max-lg:hidden'>
									<a href='https://play.google.com/store/apps/details?id=com.edev.freecell&pli=1'>
										<Image
											src='/header/google.svg'
											alt='Google play'
											width={84}
											height={28}
											priority
											className='w-[84px] h-[28px]'
										/>
									</a>

									<a href='https://apps.apple.com/us/app/freecell-cards-classic-game/id6746126461'>
										<Image
											src='/header/apple.svg'
											alt='Apple pay'
											width={84}
											height={28}
											priority
											className='w-[84px] h-[28px]'
										/>
									</a>
								</div>
							</div>
							<Navbar />

							<div className='flex items-center gap-6'>
								{pathname !== '/privacy-policy-app' && <Languages />}

								{isAuthorized ? (
									<User userData={userData} />
								) : isReady && (
									<div className='flex items-center gap-3 max-lg:hidden'>
										<Link href='/signin' className='btn-transparent whitespace-nowrap h-10'>
											<span>{t('signIn')}</span>
										</Link>
										<Link href='/signup' className='btn h-10'>
											<span>{t('signUp')}</span>
										</Link>
									</div>
								)}

								<MenuButton isAuthorized={isAuthorized} />
							</div>
						</div>
					</div>
				</header>
			)}
		</>
	)
}
