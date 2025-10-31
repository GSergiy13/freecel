import { useSearchParams } from 'next/navigation'

import { Link } from '@/i18n/routing'
import {useTranslations} from "next-intl";

interface ShopTabsButtons {
	name: string
	href: string
}

interface ShopTabsProps {
	tabsButtons: ShopTabsButtons[]
}

export function ShopTabs({ tabsButtons }: ShopTabsProps) {
	const query = useSearchParams()
	const queryTab = query.get('tab')
	
	const tt = useTranslations("Store.Tabs")

	return (
		<div className='flex justify-center mt-2.5 mb-5 bg-white mx-auto rounded-[100px] p-[2px]'>
			{tabsButtons.map((item, i) => (
				<Link
					href={`${item.href}`}
					key={i}
					className={`relative flex items-center justify-center text-lg px-5 rounded-[50px] text-orange transition duration-300 h-10
            ${
							queryTab === item.name.toLowerCase() || (i === 0 && !queryTab)
								? 'bg-orange/10 font-semibold'
								: ''
						}`}
				>
					{tt(item.name)}
				</Link>
			))}
		</div>
	)
}
