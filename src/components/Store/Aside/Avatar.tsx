'use client'

import Image from 'next/image'

type AvatarDesktopProps = {
	imageSrc: string
}

type AvatarMobileProps = {
	imageSrc: string
}

export const AvatarDesktop = ({ imageSrc }: AvatarDesktopProps) => {
	return (
		<div
			className='relative flex items-center justify-center mx-auto w-[190px] h-[190px] bg-bg rounded-xl max-lg:hidden'
		>
			<Image
				src={imageSrc}
				alt='Photo'
				fill
				quality={100}
				className='rounded-xl object-cover'
			/>
		</div>
	)
}

export const AvatarMobile = ({ imageSrc }: AvatarMobileProps) => (
	<div className='absolute top-[60px] left-1/2 -translate-x-1/2 hidden max-lg:flex items-center justify-center w-[140px] h-[140px] bg-[#0B1933] rounded-xl'>
		<Image
			src={imageSrc}
			alt='Photo'
			fill
			sizes='(max-width: 768px) 100vw, 400px'
			unoptimized
			className='rounded-xl object-cover'
		/>
	</div>
)
