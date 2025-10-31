'use client'

import { useAside } from '@/hooks/useAside'

import { AvatarDesktop, AvatarMobile } from './Avatar'
import { LogoutButton } from './LogoutButton'
import Navbar from './Navbar'
import { UserInfo } from './UserInfo'

type AsideProps = {
	photo: string | null
	setPhotoAction: (photo: string | null) => void
	setImageFileAction: (imageFile: File | null) => void
	user: Record<string, string | number>
}

export default function Aside(props: AsideProps) {
	const { isSettings, imageSrc, currencyEarned, internalCurrency, logout } = useAside(props)

	return (
		<aside
			className={`sticky top-[10%] z-10 min-w-[295px] h-full min-h-[872px] rounded-[30px] flex flex-col pb-[14px] mt-[60px]
				bg-white
        max-lg:mt-0 max-lg:min-h-12 max-lg:py-0 max-lg:px-3 max-lg:min-w-0 max-lg:justify-center max-lg:relative
        ${isSettings ? 'max-lg:mb-[152px]' : ''}`}
		>
			<div>
				<div className='translate-y-[-60px] max-lg:translate-y-0 max-lg:grid max-lg:grid-cols-[1fr_auto_auto] max-lg:items-center'>
					<AvatarDesktop imageSrc={imageSrc} />
					<UserInfo
						username={props.user?.username ? String(props.user?.username) : 'User name'}
						earned={currencyEarned}
						internal={internalCurrency}
					/>

					{/* {<BalanceTopUp />} */}
				</div>
			</div>

			<div className='flex-1 max-lg:hidden'>
				<Navbar />
			</div>

			<LogoutButton onClickAction={logout} />

			{isSettings && <AvatarMobile imageSrc={imageSrc || '/store/user.webp'} />}
		</aside>
	)
}
