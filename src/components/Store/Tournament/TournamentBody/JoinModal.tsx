'use client'

import Image from 'next/image'
import { useState } from 'react'
import { toast } from 'react-toastify'

import { Link } from '@/i18n/routing'
import { TournamentService } from '@/services/TournamentService'
import {useTranslations} from "next-intl";
import {useRouter} from "next/navigation";

interface JoinTournamentProps {
	id: number
	entryFee: number
	setShowModalAction: (v: boolean) => void
	onSuccessAction: () => void
}

export function JoinTournament({ id, entryFee, setShowModalAction, onSuccessAction }: JoinTournamentProps) {
	const [showError, setShowError] = useState(false)
	
	const router = useRouter();
	
	const t = useTranslations("Store")
	const te = useTranslations("Store.Errors")
	const tt = useTranslations("Store.Tournament")

	const close = () => setShowModalAction(false)

	const join = async () => {
		try {
			const res = await TournamentService.join(id)
			
			if (!res?.message) {
				setShowError(true)
				toast.error(te("Not enough coins"))
				return
			}
			
			onSuccessAction()
			close()
			toast.success(res.message)
			router.refresh()
		} catch (e) {
			setShowError(true)
			console.error(te("Error joining tournament"), e)
			toast(te("Something went wrong"))
		}
	}

	return (
		<div
			className='fixed inset-0 z-50 flex items-center justify-center backdrop-blur-[15px] p-2'
			style={{ background: 'rgba(14,14,14,.5)' }}
		>
			<div className='bg-white rounded-[40px] p-6 w-[548px] max-md:rounded-[30px] max-md:p-3'>
				<div className='flex flex-col gap-6'>
					
					<div className="relative w-full rounded-[16px] py-[28.1%] overflow-hidden max-md:rounded-[18px]">
						<Image
							src='/store/tournaments/cup-bg.webp'
							alt='Cup'
							fill
							className="absolute w-full h-full left-0 top-0 object-cover"
						/>
					</div>
					
					<div className='flex flex-col gap-3 pb-6 text-center'>
						<h4 className='text-black text-xl font-medium'>
							{tt("Are you sure you")}
						</h4>
						<p className='text-black/70 flex items-center gap-3 justify-center'>
							{tt("Participation costs")}
							<span className='flex items-center gap-1 text-lg text-black'>
								<Image
									src='/icons/coin.webp'
									alt='dollar'
									width={20}
									height={20}
								/>
								{entryFee}
							</span>
						</p>
					</div>
				</div>
				
				<div className='flex gap-5'>
					<button
						onClick={close}
						className='btn-transparent !w-full h-[51px]'
					>
						{t("Cancel")}
					</button>

					<button
						onClick={join}
						disabled={showError}
						className={`btn !w-full h-[51px] ${
							showError ? 'pointer-events-none opacity-30' : ''
						}`}
					>
						{tt("Participate")}
					</button>
				</div>

				{showError && (
					<div className='flex items-center gap-5 pt-4'>
						<div className='min-w-16 h-16 bg-orange rounded-2xl flex items-center justify-center'>
							<Image
								src='/store/warning.svg'
								alt=''
								width={30}
								height={30}
							/>
						</div>
						<i className='text-sm'>
							{tt("Oops You dont have")}
						</i>
						<Link
							href='/faq'
							onClick={() => {
								document.body.style.overflow = ""
							}}
							className='ml-auto whitespace-nowrap text-sm font-bold'
						>
							{tt("See FAQ")}
						</Link>
					</div>
				)}
			</div>
		</div>
	)
}
