'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'

import BalanceTopUp from '@/ui/BalanceTopUp'

import { setLastTopUp } from '@/store/slices/balanceSlice'
import { updateUserItem } from '@/store/slices/userSlice'

import { QuestService } from '@/services/QuestService'
import type { RootState } from '@/store'
import { QuestItem } from '@/types/quest.types'
import {useTranslations} from "next-intl";

interface QuestsItemProps {
	props: QuestItem
	onCollect?: () => void
}

export default function QuestsItem({ props, onCollect }: QuestsItemProps) {
	const dispatch = useDispatch()

	const [showTopUp, setShowTopUp] = useState(false)
	const [loading, setLoading] = useState(false)
	
	const te = useTranslations("Store.Errors")
	const tg = useTranslations("Store.Quests")

	const currentBalance = useSelector((s: RootState) => {
		const row = s.user.data?.find(i => i.key === 'internalCurrency')
		const numeric = Number(row?.value)
		return isNaN(numeric) ? 0 : numeric
	})

	const collect = async () => {
		if (loading) return
		setLoading(true)

		try {
			const res = await QuestService.collectReward(props.rewardId)
			if (!res) {
				toast.error(te('Failed to collect reward'))
				return
			}

			const newBalanceRow = res.userData.find(u => u.key === 'internalCurrency')
			const newBalance = Number(newBalanceRow?.value)
			const diff = isNaN(newBalance) ? 0 : newBalance - currentBalance

			if (diff > 0) dispatch(setLastTopUp(diff))

			res.userData.forEach(({ key, value }) => dispatch(updateUserItem({ key, value })))

			setShowTopUp(true)

			setTimeout(() => onCollect?.(), 2000)
		} catch (e) {
			console.error('Error collecting reward:', e)
			toast.error(te('Something went wrong while'))
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className='relative flex items-center gap-5 bg-white/60 border-2 border-white p-1 pr-4 rounded-xl max-[575px]:gap-3'>
			<div
				className='min-w-16 h-16 px-2 rounded-xl flex justify-center items-center max-[575px]:min-w-[50px] max-[575px]:h-[50px]'
				style={{background:'radial-gradient(46.79% 84.43% at 50% 100.01%, #273B73 0%, #152248 100%)'}}
			>
				{props.process && <h4 className='font-semibold text-xl text-white'>{props.process}</h4>}
				{props.icon && (
					<Image
						src={props.icon}
						alt='icon'
						width={40}
						height={40}
						className='max-[575px]:min-w-[24px] max-[575px]:h-[24px]'
					/>
				)}
			</div>

			<div className='flex flex-col gap-1'>
				<p className='font-medium text-black max-[575px]:text-sm'>{props.text}</p>
				<div className='flex items-center gap-1.5'>
					<Image
						src='/icons/coin.webp'
						alt='Coins'
						width={24}
						height={24}
						className='max-md:w-[18px] max-md:h-[18px]'
					/>
					<p className='text-sm max-md:text-xs'>{props.coins}</p>
				</div>
			</div>

			{props.top && (
				<div className='ml-auto relative'>
					<button
						onClick={collect}
						disabled={loading}
						className='btn'
					>
						<span className='!text-base'>{loading ? '...' : `${tg('Collect')}`}</span>
					</button>

					{showTopUp && <BalanceTopUp />}
				</div>
			)}
		</div>
	)
}
