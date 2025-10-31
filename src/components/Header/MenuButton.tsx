import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

import { Link } from '@/i18n/routing'
import {useDispatch} from "react-redux";
import {clearUserData} from "@/store/slices/userSlice";
import {isActiveLink} from "@/utils/isActiveLink";
import {toggleMenuActive} from "@/store/slices/menuActiveSlice";

interface Items {
	name: string
	href: string
	icon: string
}

const items: Items[] = [
	{ name: 'Home', icon: '/mobile-menu/home.svg', href: '/' },
	{ name: "Learn freecell", icon: '/mobile-menu/game.svg', href: "/blogs" },
	// { name: 'Guides', icon: '/mobile-menu/game.svg', href: '/guides' },
	// { name: 'Types', icon: '/mobile-menu/page.svg', href: '/types' },
	// { name: 'About us', icon: '/mobile-menu/page.svg', href: '/about' },
	{ name: 'faq', icon: '/mobile-menu/chart.svg', href: '/faq' }
]

export default function MenuButton({ isAuthorized }: { isAuthorized: boolean }) {
	const [openMenu, setOpenMenu] = useState<boolean>(false)

	const router = useRouter()
	const pathname = usePathname()
	const th = useTranslations('Header')
	const t = useTranslations()
	const dispatch = useDispatch();
	
	useEffect(() => {
		if (openMenu) {
			document.body.style.overflowY = 'hidden'
		} else {
			document.body.style.overflowY = ''
		}
	}, [openMenu]);
	
	useEffect(() => {
		dispatch(toggleMenuActive(openMenu))
	}, [dispatch, openMenu]);

	const logout = async () => {
		try {
			const res = await fetch(`/api/logout`, {
				method: 'POST'
			})

			if (res.ok) {
				dispatch(clearUserData());
				router.refresh()
				setOpenMenu(false)
			} else {
				console.error('Failed to log out')
			}
		} catch (error) {
			console.error('Error while logging out:', error)
		}
	}

	return (
		<div className='hidden max-lg:block'>
			<button
				className='flex items-center min-w-6'
				onClick={() => setOpenMenu(!openMenu)}
			>
				<Image
					src={`/icons/${openMenu ? 'close' : 'menu'}.svg`}
					alt='menu'
					width={24}
					height={24}
				/>
			</button>

			{openMenu && (
				<div
					className={`fixed w-full z-[5] left-0 top-20 bg-bg overflow-hidden px-8 pt-9 pb-[112px]
						flex flex-col items-center justify-center gap-[30px]`}
					style={{height: '100vh'}}
				>
					<ul className='flex-1'>
						{items.map((item, index) => {
							return (
								<li key={index}>
									<Link
										href={item.href}
										onClick={() => setOpenMenu(false)}
										className={`flex items-center gap-3 min-w-[311px] p-3.5 rounded-xl 
                      ${isActiveLink(pathname, item.href) ? 'bg-[#FA902524] backdrop-blur-2xl text-orange' : 'text-[#15224899]'}`}
									>
										<Image
											src={item.icon}
											alt={item.name}
											width={30}
											height={30}
											priority
											className='min-w-[30px] h-[30px]'
										/>
										<span>{th(item.name)}</span>
									</Link>
								</li>
							)
						})}
					</ul>

					{isAuthorized ? (
						<div style={isAuthorized ? { paddingBottom: '70px' } : undefined}>
							<button
								className='btn-transparent h-11 min-w-[311px]'
								onClick={logout}
							>
								<span>Logout</span>
							</button>
						</div>
					) : (
						<div className='flex items-center gap-4'>
							<Link
								href='/signin'
								className='btn-transparent whitespace-nowrap min-w-[144px] h-11'
							>
								<span>{t('signIn')}</span>
							</Link>
							<Link
								href='/signup'
								className='btn min-w-[144px] h-11'
							>
								<span>{t('signUp')}</span>
							</Link>
						</div>
					)}

					{!isAuthorized && (
						<div className='flex items-center gap-6'>
							<a href='https://play.google.com/store/apps/details?id=com.edev.freecell&pli=1'>
								<Image
									src='/header/google-mobile.svg'
									alt='Google play'
									width={40}
									height={40}
									priority
									className='w-[40px] h-[40px]'
								/>
							</a>
							<a href='https://apps.apple.com/us/app/freecell-cards-classic-game/id6746126461'>
								<Image
									src='/header/apple-mobile.svg'
									alt='Apple pay'
									width={40}
									height={40}
									priority
									className='w-[40px] h-[40px]'
								/>
							</a>
						</div>
					)}
				</div>
			)}
		</div>
	)
}
