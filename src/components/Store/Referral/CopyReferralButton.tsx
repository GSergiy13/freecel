"use client"

import Image from "next/image";
import {useTranslations} from "next-intl";
import {useState} from "react";
import { toast } from 'react-toastify'

export default function CopyReferralButton() {
	const tr = useTranslations("Store.Referral")
	const te = useTranslations("Store.Errors")
	
	const [loading, setLoading] = useState(false)
	
	async function handleClick() {
		try {
			setLoading(true)
			
			const res = await fetch(`/api/shop/referral`, { method: 'GET' })
			
			if (!res.ok) {
				toast.error(te('Failed to fetch referral code'))
				return
			}
			
			const data = await res.json()
			const origin = window.location.origin
			const code = `${origin}/signup?referral=${data.referralCode}`
			
			if (code) {
				await navigator.clipboard.writeText(code)
				toast(tr('Copied to clipboard'))
			} else {
				toast.error(te('Referral code not found in response'))
			}
		} catch (error) {
			toast.error(`${te("Error while fetching referral code")} ${error}`)
		} finally {
			setLoading(false)
		}
	}
	
	return (
		<button
			className='btn flex items-center gap-1.5 mx-auto w-full max-w-[242px] h-[52px] max-sm:max-w-[319px]'
			disabled={loading}
			onClick={handleClick}
		>
			<span className='font-bold whitespace-nowrap max-sm:text-sm'>
				{loading ? `${tr("Generating code")}` : `${tr("Copy Referral Link")}`}
			</span>
			
			{
				!loading && (
					<Image
						src='/icons/page.svg'
						alt='Icon'
						width={24}
						height={24}
					/>
				)
			}
		</button>
	)
}