'use client'

import { CurrencyStat } from './CurrencyStat'

type Props = {
	username: string
	earned: string
	internal: string
}

export const UserInfo = ({ username, earned, internal }: Props) => (
	<>
		<h4 className='text-xl font-medium text-center pt-5 pb-3 max-lg:text-sm max-lg:p-0 max-lg:text-left'>
			{username}
		</h4>

		<CurrencyStat
			iconSrc='/icons/coin.webp'
			value={internal}
			big
		/>
		<div className='relative pt-2.5 mt-2.5 max-lg:p-0 max-lg:m-0 max-lg:pl-2.5 max-lg:ml-2.5'>
			<CurrencyStat
				iconSrc='/icons/diamond.svg'
				value={earned}
			/>
			<i
				className='absolute top-0 left-1/2 -translate-x-1/2 h-[2px] bg-white/10 w-full max-w-12 max-lg:left-0
				max-lg:top-1/2 max-lg:translate-x-0 max-lg:-translate-y-1/2 max-lg:h-[12px] max-lg:w-[2px]'
			/>
		</div>
	</>
)
