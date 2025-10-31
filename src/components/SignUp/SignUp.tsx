'use client'

import { FirebaseError } from 'firebase/app'
import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

import GoogleButton from '@/components/ui/GoogleButton'
import Input from '@/components/ui/Input'

import { auth } from '@/firebase/firebase-config'
import { Link } from '@/i18n/routing'
import {useParams, useSearchParams} from "next/navigation";
import {useTranslations} from "next-intl";

export default function SignUp() {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')
	const [showModal, setShowModal] = useState(false)
	const [loading, setLoading] = useState(false)
	const [redirectUrl, setRedirectUrl] = useState('')
	const isDisabled = !email || !password || !confirmPassword
	
	const params = useSearchParams()
	const referralCode = params.get("referral");
	
	const {locale} = useParams();
	const isAr: string = locale === "ar" ? "rtl" : ""
	
	const ta = useTranslations("Authorizations");
	const te = useTranslations("Authorizations.Errors");
	
	useEffect(() => {
		const isReferral = referralCode ? `?referral=${referralCode}` : "";
		
		setRedirectUrl(`${window.location.origin}/signin${isReferral}`)
	}, [referralCode]);

	const handleSignUp = async () => {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

		if (!emailRegex.test(email)) {
			toast.error(te('Enter a valid email'))
			return
		}

		if (password !== confirmPassword) {
			toast.error(te('Passwords do not match'))
			return
		}

		if (password.length < 6) {
			toast.error(te('Password must be at least 6 characters'))
			return
		}
		
		if (password.trim().length === 0) {
			toast.error(te('Password cannot consist of only spaces'))
			return;
		}

		try {
			setLoading(true)

			const userCredential = await createUserWithEmailAndPassword(auth, email, password)
			const user = userCredential.user

			await sendEmailVerification(user, {
				url: redirectUrl,
				handleCodeInApp: false
			})

			if (user?.uid) {
				setShowModal(true)
				toast.success(te('Verification email sent'))
			}
		} catch (err) {
			if (err instanceof FirebaseError) {
				switch (err.code) {
					case 'auth/email-already-in-use':
						toast.error(te('Email is already in use'))
						break
					case 'auth/too-many-requests':
						toast.error(te('Too many requests'))
						break
					default:
						toast.error(err.message || te('Registration failed'))
				}
			} else {
				toast.error(te('Unknown error occurred'))
			}
		} finally {
			setLoading(false)
		}
	}

	const handleResendVerificationEmail = async () => {
		const user = auth.currentUser

		if (!user) {
			toast.error(te('User not found'))
			return
		}

		try {
			setLoading(true)

			await sendEmailVerification(user, {
				url: redirectUrl,
				handleCodeInApp: false
			})

			toast.success(te('Verification email resent'))
		} catch (err) {
			if (err instanceof FirebaseError) {
				switch (err.code) {
					case 'auth/too-many-requests':
						toast.error(te("Too many requests"))
						break
					default:
						toast.error(err.message || te('Failed to resend email'))
				}
			} else {
				toast.error(te('Unknown error occurred while resending'))
			}
		} finally {
			setLoading(false)
		}
	}

	return (
		<section className={`relative h-full overflow-hidden ${isAr}`}>
			<Image
				src='/404/bg.webp'
				alt='Bg'
				width={1264}
				height={960}
				className='absolute z-[-1] left-[50%] translate-x-[-308px] top-[-36px] w-[1264px] h-[960px] pointer-events-none border-3 object-contain'
			/>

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

						<h2 className='text-[40px] text-black font-bold lowercase first-letter:uppercase'>{ta("Sign up")}</h2>
					</div>

					<form onClick={e => e.preventDefault()}>
						<div className='flex flex-col gap-5 pb-10'>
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

							<Input
								value={confirmPassword}
								id='confirm'
								placeholder={ta("Enter password again")}
								label={ta("Confirm password")}
								type='password'
								setValue={setConfirmPassword}
							/>
						</div>

						<button
							className={`btn h-[51px] w-full ${
								isDisabled || loading ? 'opacity-50 cursor-not-allowed' : ''
							}`}
							disabled={isDisabled || loading}
							style={{pointerEvents: loading ? 'none' : 'auto'}}
							onClick={handleSignUp}
						>
							{loading ? `${ta("Loading")}` : `${ta("Confirm")}`}
						</button>
					</form>

					<div>
						<div className='pt-5 pb-10 flex justify-center gap-1.5 text-center text-sm font-medium'>
							<span className="text-black/60">{ta("Already have an account")}</span>
							<Link
								href='/signin'
								className='font-bold text-orange'
							>
								{ta("Sign in")}
							</Link>
						</div>

						<div className='flex items-center gap-[13px] opacity-40'>
							<hr className='border border-black/40 block w-full' />
							<span>{ta("or")}</span>
							<hr className='border border-black/40 block w-full' />
						</div>

						<div className='pt-5 flex flex-col gap-5'>
							<GoogleButton />
						</div>
					</div>
				</div>

				{showModal && (
					<div
						className='fixed top-0 left-0 w-full h-full z-10 bg-[rgba(14,14,14,0.50)] flex justify-center items-center
						overflow-hidden p-5 backdrop-blur-[15px]'
					>
						<div className='text-center bg-white p-5 max-w-[360px] rounded-xl flex flex-col gap-3'>
							<h5 className='text-lg font-bold'>{ta("Email sent")}</h5>
							<p className='opacity-75'>{ta("Check your email inbox to confirm")}</p>

							<button
								className='btn h-[44px]'
								onClick={handleResendVerificationEmail}
							>
								{loading ? `${ta("Sending")}` : `${ta("Resend")}`}
							</button>
						</div>
					</div>
				)}
			</div>
		</section>
	)
}
