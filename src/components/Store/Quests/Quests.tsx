import { useSearchParams } from 'next/navigation'

import { ShopTabs } from '../ShopTabs'

import Daily from './Daily/Daily'
import General from './General/General'

interface TabsButtons {
	name: string
	href: string
}

const tabsButtons: TabsButtons[] = [
	{ name: 'Daily', href: '/store?menu=quests&tab=daily' },
	{ name: 'General', href: '/store?menu=quests&tab=general' }
]

export default function Quests() {
	const query = useSearchParams()
	const queryTab = query.get('tab')

	const isDaily = queryTab === 'daily'
	const isGeneral = queryTab === 'general'

	return (
		<div className='w-full'>
			<div className="flex">
				<ShopTabs tabsButtons={tabsButtons} />
			</div>

			{isGeneral ? <General /> : isDaily ? <Daily /> : <Daily />}
		</div>
	)
}
