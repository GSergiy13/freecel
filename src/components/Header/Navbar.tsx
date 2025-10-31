import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/routing'
import {usePathname} from "next/navigation";
import {isActiveLink} from "@/utils/isActiveLink";

interface Items {
	name: string
	href: string
}

const items: Items[] = [
	{ name: 'Home', href: '/' },
	{ name: "Learn freecell", href: "/blogs" },
	// { name: 'Guides', href: '/guides' },
	// { name: 'Types', href: '/types' },
	// { name: 'About us', href: '/about' },
	{ name: 'faq', href: '/faq' }
]

export default function Navbar() {
	const t = useTranslations('Header')
	const pathname = usePathname();
	
	return (
		<ul className='flex items-center gap-2 max-lg:hidden'>
			{items.map((item, index) =>  {
				return  (
					<li key={index}>
						<Link
							href={item.href}
							className={`px-5 py-3 font-semibold transition duration-300 hover:text-orange
							${isActiveLink(pathname, item.href) ? "text-orange" : "text-[#15224899]"}`}
						>
							{t(item.name)}
						</Link>
					</li>
				)
			})}
		</ul>
	)
}
