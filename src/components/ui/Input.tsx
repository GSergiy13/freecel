import Image from 'next/image'
import {ChangeEvent, useState} from 'react'

interface Input {
	value: string
	id: string
	placeholder: string
	label: string
	type: string
	setValue: (value: string) => void
	readOnly?: boolean
}
 
export default function Input({
	value,
	setValue,
	placeholder,
	id,
	label,
	type,
	readOnly = false
}: Input) {
	const [showPass, setShowPass] = useState<boolean>(false)
	const isPasswd = type === 'password'
	const isUserName = id === "user-name";
	
	const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
		const valueWithoutSpaces = e.target.value.replace(/\s/g, '')
		setValue(valueWithoutSpaces)
	}

	return (
		<div className='flex flex-col w-full'>
			<label
				htmlFor={id}
				className='cursor-pointer inline-block text-sm pb-2 px-[18px] text-[#acacac]'
			>
				{label}
			</label>

			<div
				className={`relative ${readOnly ? "opacity-50" : ""}`}
			>
				<input
					type={showPass ? 'text' : type}
					id={id}
					placeholder={placeholder}
					value={value}
					required
					readOnly={readOnly}
					maxLength={isPasswd ? 20 : isUserName ? 20 : 50}
					onChange={e => isPasswd ? setValue(e.target.value) : handleEmailChange(e)}
					// ${isPasswd || isCode ? "placeholder:text-[#acacac] pl-[18px] pr-[54px]" : "placeholder:text-[#232323] px-[18px]"}
					className={`border-none outline-none font-medium h-[51px] w-full rounded-[100px] text-[#232323]
                    placeholder:text-[#ACACAC] pl-[18px] pr-[54px] bg-white backdrop-blur-[2px]
         `}
				/>

				{isPasswd && (
					<button
						className='absolute top-[50%] right-[18px] translate-y-[-50%]'
						onClick={(e) => {
							e.preventDefault()
							setShowPass(c => !c)
						}}
					>
						<Image
							src='/icons/eye.svg'
							alt='show'
							width={18}
							height={18}
						/>
					</button>
				)}
			</div>
		</div>
	)
}
