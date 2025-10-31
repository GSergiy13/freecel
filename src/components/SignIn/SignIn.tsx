'use client'

import Image from 'next/image'
import {useParams, useRouter, useSearchParams} from 'next/navigation'
import {useState} from 'react'
import { toast } from 'react-toastify'

import GoogleButton from '@/components/ui/GoogleButton'
import Input from '@/components/ui/Input'

import { Link } from '@/i18n/routing'
import {useTranslations} from "next-intl";

interface LoginBody {
	email: string;
	password: string;
	referralCode?: string;
}

export default function SignIn() {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [loading, setLoading] = useState(false)
	const isDisabled = !email || !password
	
	const ta = useTranslations("Authorizations");
	const te = useTranslations("Authorizations.Errors");
	
	const router = useRouter()
	const params = useSearchParams()
	const referralCode: string | null = params.get("referral");
	
	const {locale} = useParams();
	const isAr: string = locale === "ar" ? "rtl" : ""

	const handleLogin = async () => {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

		if (!emailRegex.test(email)) {
			toast.error(te('Enter a valid email'))
			return
		}

		if (password.length < 6) {
			toast.error(te('Password must be at least 6 characters'))
			return
		}
		
		const body: LoginBody = { email, password };
		
		if (referralCode) {
			body.referralCode = referralCode;
		}

		try {
			setLoading(true)
			
			const response = await fetch(`/api/login`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(body),
			})

			const result = await response.json()

			if (!response.ok) {
				const error = result?.error || 'Login failed'
				toast.error(error)
				return
			}

			router.push('/')
			router.refresh()
		} catch (error: unknown) {
			toast.error(error instanceof Error ? error.message : te('Login error'))
		} finally {
			setLoading(false)
		}
	}

	return (
		<section className={`relative h-full overflow-hidden ${isAr}`}>
			<div className='container'>
				<div className='relative z-[2] py-[50px] max-w-[400px] mx-auto'>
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

						<h2 className='text-[40px] text-black font-bold lowercase first-letter:uppercase'>{ta("Sign in")}</h2>
					</div>
					
					<form onClick={e => e.preventDefault()}>
						<div className='flex flex-col gap-5'>
							<Input
								value={email}
								id='email'
								placeholder='williamsmaxximiliano@gmail.com'
								label={ta("Email")}
								type='text'
								setValue={setEmail}
							/>
							
							<Input
								value={password}
								id='password'
								placeholder={ta("Enter password")}
								label={ta("Password")}
								type='password'
								setValue={setPassword}
							/>
						</div>
						
						<div className='flex justify-end pb-10 pt-2.5 pr-[18px]'>
							<Link
								href={'/recover'}
								className='text-sm font-medium text-right'
							>
								{ta("Reset password")}
							</Link>
						</div>
						
						<button
							className={`btn w-full h-[51px] ${
								isDisabled || loading ? 'opacity-50 cursor-not-allowed' : ''
							}`}
							onClick={handleLogin}
							disabled={isDisabled || loading}
							style={{
								pointerEvents: loading ? 'none' : 'auto'
							}}
						>
							{loading ? `${ta("Loading")}` : `${ta("Confirm")}`}
						</button>
					</form>
					
					<div>
						<div className='pt-5 pb-3 flex justify-center gap-1.5 text-center text-sm font-medium'>
							<span className="text-black/60">{ta("Dont have an account")}</span>
							<Link
								href={'/signup'}
								className='font-bold text-orange'
							>
								{ta("Sign up")}
							</Link>
						</div>
						
						<div className='flex items-center gap-[13px] opacity-40'>
							<hr className='border border-black/40 block w-full'/>
							<span>{ta("or")}</span>
							<hr className='border border-black/40 block w-full'/>
						</div>
						
						<div className='pt-5 flex flex-col gap-5'>
							<GoogleButton/>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
