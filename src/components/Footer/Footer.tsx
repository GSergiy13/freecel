'use client'

import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'

import { Link } from '@/i18n/routing'


const links: {name: string; href: string}[] = [
	{
		name: "cookies",
		href: "/cookie-policy"
	},
	{
		name: "privacy",
		href: "/privacy-policy"
	},
	{
		name: "about",
		href: "/about"
	},
	{
		name: "contact",
		href: "/contact"
	},
	{
		name: "terms",
		href: "/terms-and-conditions"
	}
]

// info@edev.app

export default function Footer() {
	const t = useTranslations('Footer')
	const pathname = usePathname() 

	const isShow =
		pathname.includes('signin') ||
		pathname.includes('signup') ||
		pathname.includes('recover') ||
		pathname.includes('store')
	
	return (
		<>
			{!isShow && (
				<footer
					className=''
					style={{background: "radial-gradient(46.79% 84.43% at 50% 100.01%, #273B73 0%, #152248 100%)"}}
				>
					<div className='container'>
						<div className='py-8 text-center flex flex-col gap-4'>
							<ul
								className="flex justify-between flex-wrap gap-4 max-lg:grid max-lg:grid-cols-3 max-sm:grid-cols-2
								max-sm:text-left"
							>
								{links.map((link, index) => (
									<li
										key={link.name}
										className={`
											${
											index === 0 ? "max-sm:order-0"
											:	index === 1 ? "max-sm:order-2"
											:	index === 2 ? "max-sm:order-5"
											:	index === 3 ? "max-sm:order-1"
											:	index === 4 ? "max-sm:order-4"
											: ""
										}`}
									>
										<Link
											href={link.href}
											className="text-white"
										>
											{t(link.name)}
										</Link>
									</li>
								))}
							</ul>
							
							<div className="flex justify-between flex-wrap gap-4 pt-5 mt-5 border-t border-white/10 max-lg:flex-col">
								<p className='text-white/40 text-sm'>
									{t("txt")}
								</p>
								<p className='text-white/40'>
									© {t("copyright")}
								</p>
							</div>
						</div>
					</div>
				</footer>
			)}
		</>
	)
}
