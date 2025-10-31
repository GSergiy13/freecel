'use client'

import Image from 'next/image'
import { useParams, usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { getImageSrc } from '@/utils/getImageUrlUtils'

import { Link } from '@/i18n/routing'
import {useTranslations} from "next-intl";
import {useDispatch} from "react-redux";
import {clearUserData} from "@/store/slices/userSlice";
import GetBonusModal from "@/ui/GetBonusModal";

interface DailyRewardItem {
	key: string
	value: string | number
}

interface UserItem {
	key: string
	value: string | number | DailyRewardItem[]
}

type UserProps = {
	userData: UserItem[] | { error: string } | null
}

type DailyRewardProps = {
	type: string | number,
	amount: string | number,
	description: string | number
}

type MenuItems = {
	name: string
	icon: string
	href: string
}

const menuItems: MenuItems[] = [
	{
		name: 'Tournament',
		icon: '/icons/medal-menu',
		href: '/store'
	},
	{
		name: 'Add Funds',
		icon: '/icons/hand',
		href: '/store?menu=add-funds'
	},
	{
		name: 'Notifications',
		icon: '/icons/notification',
		href: '/store?menu=notifications'
	},
	{ name: 'Shop', icon: '/icons/bag', href: '/store?menu=shop' },
	{ name: 'Quests', icon: '/icons/task-square', href: '/store?menu=quests' },
	{ name: 'Referral', icon: '/icons/referral', href: '/store?menu=referral' },

	{ name: 'Settings', icon: '/icons/setting', href: '/store?menu=settings' }
]

export default function User({ userData }: UserProps) {
	const [openMenu, setOpenMenu] = useState<boolean>(false)
	const [mqMobile, setMqMobile] = useState<boolean>(false)
	const [getBonus, setGetBonus] = useState<DailyRewardProps | null>(null)
	const BASE_URL: string = process.env.BASE_URL || 'http://localhost:3000'
	
	const t = useTranslations("Store")
	const tm = useTranslations("Store.Menu")
	const te = useTranslations("Store.Errors")

	const query = useSearchParams()
	const pathname = usePathname()
	const { locale } = useParams()
	const menu: string | null = query.get('menu')
	const router = useRouter()

	const menuRef = useRef<HTMLDivElement>(null)
	const dispatch = useDispatch();

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
				setOpenMenu(false)
			}
		}

		if (openMenu) {
			document.addEventListener('mousedown', handleClickOutside)
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [openMenu])

	const getActiveLink = (name: string) => {
		return name.toLowerCase() === menu
	}

	useEffect(() => {
		const handleResize = () => {
			setMqMobile(window.innerWidth <= 1024)
		}

		handleResize()

		window.addEventListener('resize', handleResize)

		return () => {
			window.removeEventListener('resize', handleResize)
		}
	}, [])
	
	const user = Array.isArray(userData)
		? userData.reduce<Record<string, string | number | DailyRewardItem[]>>((acc, item) => {
			acc[item.key] = item.value
			return acc
		}, {})
		: {}

	const logout = async () => {
		try {
			const res = await fetch(`${BASE_URL}/api/logout`, {
				method: 'POST'
			})

			if (res.ok) {
				dispatch(clearUserData());
				router.refresh()
			} else {
				console.error(te("Failed to log out"))
			}
		} catch (error) {
			console.error(te("Error while logging out"), error)
		}
	}

	const openStore = () => {
		if (!pathname.includes('/store')) {
			if (locale === 'en') {
				window.open('/store', '_blank')
				return
			}

			window.open(`/${locale}/store`, '_blank')
		}
	}

	const imageSrc = getImageSrc(user.image as string | undefined)
	
	useEffect(() => {
		if (user.dailyReward) {
			const dailyReward = user.dailyReward as DailyRewardItem[]
			
			const rewardObj = dailyReward.reduce<Record<string, string | number>>((acc, item) => {
				acc[item.key] = item.value
				return acc
			}, {})
			
			if (rewardObj.type && rewardObj.amount && rewardObj.description) {
				setGetBonus({
					type: rewardObj.type,
					amount: rewardObj.amount,
					description: rewardObj.description
				})
			}
		}
	}, [user.dailyReward]);
	
	const closeGetBonus = () => setGetBonus(null)

	return (
		<>
			{getBonus && <GetBonusModal closeGetBonusAction={closeGetBonus} getBonus={getBonus} />}
			
			{user?.image && (
				<div
					ref={menuRef}
					onClick={() => {
						if (mqMobile) {
							setOpenMenu(!openMenu)
						} else {
							openStore()
						}
					}}
					className='relative block cursor-pointer'
				>
					<Image
						src={imageSrc}
						alt='User'
						width={40}
						height={40}
						className={`rounded-full object-cover overflow-hidden h-10 w-10 border-2
						${openMenu ? "border-orange" : "border-transparent"}`}
					/>

					<ul
						className={`absolute z-[100] right-0 top-[50px] bg-blueGradient min-w-[155px] flex flex-col gap-5
              p-[18px] rounded-[20px] transition duration-300
              ${openMenu ? 'opacity-1 pointer-events-all' : 'opacity-0 pointer-events-none'}`}
					>
						{menuItems.map((item, i) => (
							<li
								key={i}
								style={
									getActiveLink(item?.name)
										? { fontWeight: 'bold' }
										: i === 0 && !menu
											? { fontWeight: 'bold' }
											: undefined
								}
							>
								<Link
									href={item.href}
									className={'flex items-center gap-2 text-sm text-white'}
									target={pathname.includes('/store') ? '' : '_blank'}
									style={
										getActiveLink(item?.name)
											? { fontWeight: '500' }
											: i === 0 && !menu
												? { fontWeight: '600' }
												: undefined
									}
								>
									<Image
										src={`${item.icon}${
											getActiveLink(item?.name) || (i === 0 && !menu) ? '-bold' : ''
										}.svg`}
										alt={item.name}
										width={18}
										height={18}
									/>
									<span className="block pr-[18px] whitespace-nowrap">{tm(item.name)}</span>
								</Link>
							</li>
						))}

						<li className='pt-5 border-t border-white/10'>
							<button
								className='flex items-center gap-2'
								onClick={logout}
							>
								<Image
									src={`/icons/logout.svg`}
									alt={'logout'}
									width={18}
									height={18}
								/>
								<span className="text-white text-sm font-semibold">{t("Log out")}</span>
							</button>
						</li>
					</ul>
				</div>
			)}
		</>
	)
}
