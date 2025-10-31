'use client'

import Image from 'next/image'
import { useSearchParams } from 'next/navigation'

import { Link } from '@/i18n/routing'
import {useTranslations} from "next-intl";

interface Links {
	name: string
	icon: string
	href: string
}

const links: Links[] = [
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
	{ name: 'Shop', icon: '/icons/bag', href: '/store?menu=shop' },
	{ name: 'Quests', icon: '/icons/task-square', href: '/store?menu=quests' },
	{
		name: 'Notifications',
		icon: '/icons/notification',
		href: '/store?menu=notifications'
	},
	{ name: 'Referral', icon: '/icons/referral', href: '/store?menu=referral' },
	{ name: 'Settings', icon: '/icons/setting', href: '/store?menu=settings' }
]

export default function Navbar() {
	const query = useSearchParams()
	const menu: string | null = query.get('menu')
	
	const tm = useTranslations("Store.Menu")

	const getActiveLink = (name: string) => {
		return name.toLowerCase()?.split(" ")?.join("-") === menu
	}

	return (
		<nav>
			<ul className='flex flex-col'>
				{links.map((item, i) => (
					<li key={i}>
						<Link
							href={item.href}
							className='group flex items-center gap-x-3 px-6 py-4 text-lg'
							style={
								getActiveLink(item?.name)
									? { fontWeight: '500', color: "#FA9025" }
									: i === 0 && !menu
										? { fontWeight: '500', color: "#FA9025" }
										: undefined
							}
						>
							<Image
								className='group-hover:rotate-12 transition'
								src={`${item.icon}${
									getActiveLink(item?.name) || (i === 0 && !menu) ? '-orange' : '-black'
								}.svg`}
								alt={item.name}
								width={24}
								height={24}
							/>
							<span className='max-lg:hidden'>{tm(item.name)}</span>
						</Link>
					</li>
				))}
			</ul>
		</nav>
	)
}
