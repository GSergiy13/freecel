import Image from 'next/image'

export default function FacebookButton() {
	return (
		<button className='flex gap-2.5 items-center justify-center h-[52px] w-full bg-[#0866ff] rounded-md'>
			<Image
				src='/icons/facebook.svg'
				alt='Google'
				width={20}
				height={20}
			/>
			<span className='font-medium'>Authorization with Google</span>
		</button>
	)
}
