'use client'

import Image from 'next/image'
import {useDispatch, useSelector} from 'react-redux'
import { updateUserItem } from '@/store/slices/userSlice'
import { formatNumber } from '@/utils/formatNumberUtils'
import { ShopService } from '@/services/ShopService'
import {useTranslations} from "next-intl";
import {toast} from "react-toastify";
import type {RootState} from "@/store";

interface BuyModalProps {
	handleCloseModal: () => void
	id: number
	name?: string
	coins?: string
	img?: string
}
type UserDataItem = {
	key: string
	value: number
}

export default function BuyModal({
	handleCloseModal,
	id,
  name = 'Product Name',
	coins = '0',
	img = '',
	onBuySuccess
}: BuyModalProps & { onBuySuccess?: () => void }) {
	const dispatch = useDispatch()
	
	const userData = useSelector((state: RootState) => state.user)
	
	const idObject = userData?.data?.find(item => item.key === 'currencyEarned');
	const userCash = idObject?.value;
	
	const t = useTranslations("Store")
	const ts = useTranslations("Store.Shop")
	
	const confirmBuying = async () => {
		try {
			const userCashValue = Number(userCash || 0);
			const coinsValue = Number(coins || 0);
			
			if (userCashValue < coinsValue) {
				toast.info(ts("Insufficient funds"))
				return;
			}
			
			const result = await ShopService.buy(id)
			
			const updatedCurrency = result.userData?.find(
				(item: UserDataItem) => item.key === 'currencyEarned'
			)?.value

			if (updatedCurrency !== undefined) {
				dispatch(updateUserItem({ key: 'currencyEarned', value: updatedCurrency }))
			}
			
			toast('Successful purchase');
			
			onBuySuccess?.()
			handleCloseModal()
		} catch (e) {
			console.error(`Error when purchasing: ${String(e)}`)
		}
	}

	return (
		<div
			className='fixed z-50 inset-0 flex justify-center items-center backdrop-blur-[15px] p-5'
			style={{ background: 'rgba(14, 14, 14, 0.5)' }}
		>
			<div className='bg-white rounded-[30px] p-6 w-[610px]'>
				<div className='relative max-w-[295px] h-[295px] mx-auto'>
					<Image
						src={`${process.env.NEXT_PUBLIC_URL_UPLOAD}${img}`}
						alt='Product image'
						fill
						className='absolute w-full h-full object-cover rounded-xl'
					/>
				</div>

				<div className='pt-5 pb-[50px] flex flex-col gap-2.5 text-center'>
					<p className='text-black text-xl font-medium'>{name}</p>

					<div className='flex justify-center items-center'>
						<span className='opacity-70 pr-2.5'>
							{ts("The price of this item is")}
						</span>
						<Image
							src='/icons/diamond.svg'
							alt='Money'
							width={18}
							height={18}
						/>
						<span className='text-sm pl-1.5'>{formatNumber(coins)}</span>
					</div>
				</div>

				<div className='grid grid-cols-2 gap-5'>
					<button
						onClick={handleCloseModal}
						className='btn-transparent !w-full h-[51px]'
					>
						{t("Cancel")}
					</button>

					<button
						onClick={confirmBuying}
						className='btn w-full h-[51px]'
					>
						{t("Buy")}
					</button>
				</div>
			</div>
		</div>
	)
}
