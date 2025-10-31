'use client'

import Image from 'next/image'
import { useState } from 'react'
import Input from '@/components/ui/Input'
import { Link } from '@/i18n/routing'
import {useTranslations} from "next-intl";
import { sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '@/firebase/firebase-config'
import {toast} from "react-toastify";

export default function Recover() {
	const [email, setEmail] = useState<string>('')
	const [loading, setLoading] = useState<boolean>(false)
	
	const ta = useTranslations("Authorizations");
	const tae = useTranslations("Authorizations.Errors");
	
	const handleResetPassword = async (e: React.FormEvent) => {
		e.preventDefault()
		
		if (!email) {
			toast.error(tae("Enter a valid email"));
			return
		}
		
		setLoading(true)
		
		try {
			await sendPasswordResetEmail(auth, email, {
				url: `${window.location.origin}/signin`,
				handleCodeInApp: false,
			})
			toast(tae("Verification email sent"));
		} catch (err) {
			console.log(err)
			toast.error(tae("Enter a valid email"));
		} finally {
			setLoading(false)
		}
	}
	
	return (
		<section className='relative h-full overflow-hidden'>
			<div className='container'>
				<div className='relative py-[50px] max-w-[400px] mx-auto'>
					<Image
						src={"/hero/cards.webp"} alt="Cards" width={338} height={437}
						className="absolute z-[-1] -left-[506px] top-10 w-[338px] h-[437px] object-contain pointer-events-none"
					/>
					<Image
						src={"/hero/card-1.webp"} alt="Cards" width={232} height={232}
						className="absolute z-[-1] -right-[401px] top-10 w-[232px] h-[232px] object-contain pointer-events-none"
					/>
					<Image
						src={"/hero/card-2.webp"} alt="Cards" width={497} height={535}
						className="absolute z-[-1] -right-[688px] bottom-[-300px] w-[665px] h-[734px] object-contain pointer-events-none"
					/>
					
					<div className='flex flex-col items-center justify-center gap-[27px] text-center pb-[50px]'>
						<Link href='/'>
							<Image
								src='/logo_mobile.webp'
								alt='Logo'
								width={116}
								height={75}
								className='w-[116px] h-[75px] object-contain'
							/>
						</Link>

						<h2 className='text-[40px] text-black font-bold lowercase first-letter:uppercase'>{ta("Reset password")}</h2>
					</div>

					<form onClick={e => e.preventDefault()}>
						<div>
							<Input
								value={email}
								id='email'
								placeholder='williamsmaxximiliano@gmail.com'
								label={ta('Email')}
								type='text'
								setValue={setEmail}
							/>
							
							<p className='opacity-70 text-center pt-5 pb-10'>
								{ta('Enter the email address')}
							</p>
						</div>
						
						<div className='flex flex-col gap-5'>
							<button
								className={`btn w-full h-[51px] ${
									loading ? 'opacity-50 cursor-not-allowed' : ''
								}`}
								disabled={loading}
								onClick={handleResetPassword}
							>
								{ta("Confirm")}
							</button>

							<Link
								href={"/signin"}
								className='btn-transparent min-w-full flex  h-[51px]'
							>
								{ta("Cancel")}
							</Link>
						</div>
					</form>
				</div>
			</div>
		</section>
	)
}
