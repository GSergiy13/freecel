'use client'

import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { useSelector } from 'react-redux'

import Aside from './Aside/Aside'
import Notifications from './Notifications/Notifications'
import Quests from './Quests/Quests'
import SettingsBody from './Settings/SettingsBody'
import ShopBody from './Shop/ShopBody'
import Tournament from './Tournament/Tournament'
import type { RootState } from '@/store'
import AddFunds from "@/components/Store/AddFunds/AddFunds";
import Referral from "@/components/Store/Referral/Referral";

export default function Store() {
	const [photo, setPhoto] = useState<string | null>(null)
	const [imageFile, setImageFile] = useState<File | null>(null)

	const userData = useSelector((state: RootState) => state.user.data)

	const user = Array.isArray(userData)
		? userData.reduce<Record<string, string | number>>((acc, item) => {
				acc[item.key] = item.value
				return acc
			}, {})
		: {}

	const menu = useSearchParams().get('menu') ?? 'tournament'

	const renderMain = () => {
		switch (menu) {
			case 'notifications':
				return <Notifications />
			case 'add-funds':
				return <AddFunds />
			case 'quests':
				return <Quests />
			case 'shop':
				return <ShopBody />
			case 'settings':
				return (
					<SettingsBody
						imageFile={imageFile}
						user={user}
					/>
				)
			case 'referral':
				return <Referral />
			case 'tournament':
			default:
				return <Tournament />
		}
	}

	return (
		<section className='relative h-full'>
			<div className='relative container max-[575px]:px-2'>
				<div className='pt-5 pb-[50px] flex gap-5 max-lg:flex-col max-lg:gap-1'>
					<Aside
						setPhotoAction={setPhoto}
						photo={photo}
						setImageFileAction={setImageFile}
						user={user}
					/>

					{renderMain()}
				</div>
			</div>
		</section>
	)
}
