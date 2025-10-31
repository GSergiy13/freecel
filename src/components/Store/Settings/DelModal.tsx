'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import {useTranslations} from "next-intl";
import {clearUserData} from "@/store/slices/userSlice";
import {useDispatch} from "react-redux";

export default function DelModal({ handleHideModalAction }: { handleHideModalAction: () => void }) {
	const [loading, setLoading] = useState<boolean>(false)
	
	const router = useRouter()
	const dispatch = useDispatch();
	
	const ts = useTranslations("Store.Settings")
	const t = useTranslations("Store")

	const deleteAccount = async () => {
		try {
			setLoading(true)

			const response = await fetch(`/api/settings/delete-account`, {
				method: 'POST'
			})

			const result = await response.json()

			if (!response.ok) {
				console.error(result.message || 'Error deleting account')
				return
			}

			console.log('Account successfully deleted')
			dispatch(clearUserData());
			router.push('/')
			router.refresh()
		} catch (error) {
			console.error(error)
			console.error(`Request error: ${error}`)
		} finally {
			setLoading(false)
		}
	}

	return (
		<div
			className='fixed z-[110] w-full h-full left-0 top-0 flex justify-center items-center backdrop-blur-[15px] p-2'
			style={{ background: 'rgba(14, 14, 14, 0.5)' }}
		>
			<div className='bg-white rounded-[40px] px-4 py-5 w-[610px] text-center max-sm:rounded-[30px]'>
				<div className="max-w-[454px] mx-auto">
					<h5 className='text-xl font-medium text-black'>{ts("Confirm deletion")}</h5>
					<p className='pt-3.5 pb-[34px] text-black/70'>
						{ts("Deleting your account")}
					</p>
				</div>

				<div className='flex gap-5'>
					<button
						className='btn-transparent !w-full h-[62px]'
						onClick={handleHideModalAction}
					>
						{t("Cancel")}
					</button>
					<button
						className='btn w-full h-[62px]'
						disabled={loading}
						onClick={deleteAccount}
						style={{
							boxShadow: '0 3px 2px 0 #FB2727 inset, 0 -28px 4px 0 #FA2828 inset',
							background: 'linear-gradient(180deg, #fb5f5f 0%, #fc5a5a 100%)'
					}}
					>
						<span className='text-white font-bold text-sm whitespace-nowrap'>
							{loading ? `${ts("Loading")}` : `${ts("Delete")}`}
						</span>
					</button>
				</div>
			</div>
		</div>
	)
}
