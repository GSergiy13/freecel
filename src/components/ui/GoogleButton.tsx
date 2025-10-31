import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import Image from 'next/image'
import {useRouter, useSearchParams} from 'next/navigation'
import { toast } from 'react-toastify'

import { auth } from '@/firebase/firebase-config'
import {useTranslations} from "next-intl";

interface LoginBody {
	idToken: string;
	referralCode?: string;
}

export default function GoogleButton() {
	const route = useRouter()
	const ta = useTranslations("Authorizations");
	const te = useTranslations("Authorizations.Errors");
	
	const params = useSearchParams();
	const referralCode = params.get("referral");

	const googleAuthorization = async () => {
		try {
			const provider = new GoogleAuthProvider()
			const result = await signInWithPopup(auth, provider)
			const token = await result.user.getIdToken()
			
			const body: LoginBody = { idToken: token };
			
			if (referralCode) {
				body.referralCode = referralCode;
			}

			const response = await fetch(`/api/google`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(body)
			})

			if (!response.ok) {
				toast.error(te('Google auth error'))
				return
			}

			toast.success(te('Login successful'))
			const res = await response.json()

			if (res.success) {
				setTimeout(() => {
					route.push('/')
					route.refresh()
				}, 500)
			}
		} catch (error) {
			toast.error(`${te("Google auth error")}: ${error}`)
		}
	}

	return (
		<button
			onClick={googleAuthorization}
			className='flex gap-2.5 items-center justify-center h-[52px] w-full bg-[#FA90251A] rounded-[100px]
			transition duration-300 hover:bg-orange/20'
		>
			<Image
				src='/icons/google.svg'
				alt='Google'
				width={20}
				height={20}
			/>
			<span className='font-medium text-orange'>{ta("Authorization with Google")}</span>
		</button>
	)
}
