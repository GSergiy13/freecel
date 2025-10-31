import {useTranslations} from "next-intl";

export default function ComingSoonButton() {
	const tt = useTranslations("Store.Tournament")
	
	return (
		<button
			className='flex items-center gap-3.5 rounded-[50px] h-[60px] p-1.5 min-w-[198px] ml-auto bg-white/10
				pointer-events-none
				max-sm:mx-auto max-sm:w-full max-sm:max-w-[335px]'
			style={{
				boxShadow: '0 -2px 0 0 #5C5C5C inset, 0 2px 4px 0 rgba(0, 0, 0, 0.25), 0 2px 0 0 #FFF inset',
				background: 'linear-gradient(180deg, #BABABA 0%, #838383 108.63%)',
			}}
		>
			<span className='font-bold text-lg text-white w-full tran text-center'>
				{tt("Coming Soon")}
			</span>
		</button>
	)
}