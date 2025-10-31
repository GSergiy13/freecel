'use client'

import Image from 'next/image'

type Props = {
	iconSrc: string
	value: string
	big?: boolean
}

export const CurrencyStat = ({ iconSrc, value, big = false }: Props) => (
	<div className='flex items-center justify-center gap-1.5'>
		<Image
			src={iconSrc}
			alt='Money'
			width={24}
			height={24}
			className='max-lg:w-[18px] max-lg:h-[18px]'
		/>
		<span
			className={
				big
					? 'text-2xl font-semibold max-lg:text-base'
					: 'text-lg font-medium max-lg:font-semibold max-lg:text-base'
			}
		>
			{Number(value.replace(/\s/g, ''))?.toLocaleString('en-US')}
		</span>
	</div>
)
