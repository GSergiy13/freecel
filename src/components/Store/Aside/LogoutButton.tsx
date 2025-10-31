'use client'

import Image from 'next/image'
import {useTranslations} from "next-intl";

type Props = { onClickAction: () => void }

export const LogoutButton = ({ onClickAction }: Props) => {
	const t = useTranslations("Store")
	
	return (
		<button
			onClick={onClickAction}
			className='flex items-center gap-x-3 px-6 py-4 text-lg max-lg:mt-5 max-lg:hidden'
		>
			<Image
				src='/icons/logout-black.svg'
				alt='Logout'
				width={24}
				height={24}
			/>
			<span className='max-lg:hidden'>{t("Log out")}</span>
		</button>
	)
}
