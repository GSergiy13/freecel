'use client'

import Image from 'next/image'
import {useEffect, useMemo, useState} from 'react'
import { useDispatch } from 'react-redux'

import Input from '@/components/ui/Input'

import { updateUserItem } from '@/store/slices/userSlice'

import DelModal from './DelModal'
import {useTranslations} from "next-intl";
import {toast} from "react-toastify";
import {useRouter} from "next/navigation";

interface SettingsBodyProps {
	imageFile: File | null
	user: Record<string, string | number>
}

export default function SettingsBody({ imageFile, user }: SettingsBodyProps) {
	const [username, setUserName] = useState('')
	const [email, setEmail] = useState('')
	const [oldPassword, setOldPassword] = useState<string>('')
	const [newPassword, setNewPassword] = useState<string>('')
	const [confirmPassword, setConfirmPassword] = useState<string>('')
	
	const ts = useTranslations("Store.Settings")
	const tae = useTranslations("Authorizations.Errors")

	const dispatch = useDispatch()
	const router = useRouter();

	const [loading, setLoading] = useState<boolean>(false)

	const [delModal, setDelModal] = useState(false)

	const handleShowModal = () => setDelModal(true)
	const handleHideModal = () => setDelModal(false)

	const notGoogleReg: boolean = user?.authProvider === 'local'
	
	function toBase64(file: File): Promise<string> {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = () => resolve(reader.result as string);
			reader.onerror = reject;
			reader.readAsDataURL(file);
		});
	}

	const uploadData = async () => {
		const body = {
			username,
			oldPassword,
			newPassword,
			image: imageFile ? await toBase64(imageFile) : ""
		};
		
		
		if (!username.length && !oldPassword.length) {
			return;
		}
		
		if (username.length < 3) {
			toast.error(tae("Username must be at least three characters long"))
			return;
		}

		if (newPassword !== confirmPassword) {
			toast.error(tae('Passwords do not match'));
			return;
		}
		
		if (newPassword && newPassword.length < 6) {
			toast.error(tae('Password must be at least 6 characters'));
			return;
		}
		
		if (newPassword.length && newPassword.trim().length === 0) {
			toast.error(tae('Password cannot consist of only spaces'));
			return;
		}
		
		if ((oldPassword.length && newPassword.length) && oldPassword === newPassword) {
			toast.error(tae('The old and new passwords are the same'));
			return;
		}

		setLoading(true)

		try {
			const response = await fetch(`/api/settings/update-profile`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(body),
			});

			const res = await response.json()

			if (!response.ok) {
				console.error(res.message || 'Error updating profile')
				return
			}

			if (username) {
				dispatch(updateUserItem({ key: 'username', value: username }))
			}
			
			setOldPassword("")
			setNewPassword("")
			setConfirmPassword("")
			router.refresh();
		} catch (error) {
			console.error(`Error updating profile: ${error}`)
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		if (user?.username && user?.email) {
			setUserName(user?.username.toString())
			setEmail(user?.email.toString())
		}
	}, [user?.username, user?.email])
	
	const disableBtn = useMemo(() => {
		const usernameIsChanged: boolean = user?.username === username
		const passIsChanged: boolean = oldPassword.length === 0 || newPassword.length === 0 || confirmPassword.length === 0
		
		return passIsChanged && usernameIsChanged
	}, [confirmPassword.length, newPassword.length, oldPassword.length, user?.username, username])
	
	useEffect(() => {
		if (delModal) {
			document.body.style.overflow = "hidden"
		} else {
			document.body.style.overflow = ""
		}
	}, [delModal]);

	return (
		<div className='pt-[42px] pl-[100px] w-full flex flex-col gap-[30px] max-lg:pl-0 max-md:pt-3.5 max-xl:pl-0 max-[575px]:gap-3.5'>
			<div className='flex gap-5 max-[575px]:flex-col max-[575px]:3.5'>
				<Input
					value={username}
					id={'user-name'}
					placeholder={'Max Williams'}
					label={`${ts('User name')}`}
					type={'text'}
					setValue={setUserName}
				/>
				<Input
					value={email}
					id={'email'}
					placeholder={'williamsmaxximiliano@gmail.com'}
					label={`${ts('Email')}`}
					type={'text'}
					readOnly={true}
					setValue={setEmail}
				/>
			</div>

			<form
				className='flex flex-col gap-[30px]'
				onClick={e => e.preventDefault()}
			>
				{notGoogleReg && (
					<div className='flex gap-5 max-[575px]:flex-col max-[575px]:gap-3.5'>
						<Input
							value={oldPassword}
							id={'old-password'}
							placeholder={`${ts('Enter password')}`}
							label={`${ts('Old password')}`}
							type={'password'}
							setValue={setOldPassword}
						/>
						<Input
							value={newPassword}
							id={'new-password'}
							placeholder={`${ts('Enter password')}`}
							label={`${ts('New password')}`}
							type={'password'}
							setValue={setNewPassword}
						/>
						<Input
							value={confirmPassword}
							id={'confirm-password'}
							placeholder={`${ts('Enter password')}`}
							label={`${ts('Confirm password')}`}
							type={'password'}
							setValue={setConfirmPassword}
						/>
					</div>
				)}

				<div className='flex items-center gap-5 max-[575px]:flex-col max-[575px]:items-start max-[575px]:px-5'>
					<p className='opacity-50 text-sm text-black leading-[129%]'>
						{ts('Deleting your account')}
					</p>

					<button
						className='flex items-center gap-2 py-3 px-9 rounded-xl transition duration-300 min-w-[201px]
           max-[575px]:min-w-0 max-[575px]:px-0'
						onClick={handleShowModal}
					>
						<Image
							src='/icons/trash.svg'
							alt='Trash'
							width={24}
							height={24}
						/>
						<span className='text-[#f93939] font-bold text-sm whitespace-nowrap'>
							{ts('Delete Account')}
						</span>
					</button>
				</div>

				<div className='flex gap-5 justify-center'>
					<button
						className={`btn w-full max-w-[242px] h-[51px] rounded-md select-none
							${loading || disableBtn ? "opacity-85 cursor-not-allowed" : "pointer-events-all opacity-100"}`}
						onClick={uploadData}
						disabled={loading || disableBtn}
					>
						{loading ? `${ts('Loading')}` : `${ts('Save changes')}`}
					</button>
				</div>
			</form>

			{delModal && <DelModal handleHideModalAction={handleHideModal} />}
		</div>
	)
}
