import Image from "next/image";
import {useTranslations} from "next-intl";

interface ReferralItemProps {
	icon: string
	text: string
}

export default function ReferralItem({ icon, text }: ReferralItemProps) {
	const tr = useTranslations("Store.Referral")
	
	return (
		<div className="flex items-center gap-6 p-3 bg-white/60 border-2 border-white rounded-[14px] max-sm:p-2">
			<div
				className="rounded-xl flex justify-center items-center w-14 h-14"
				style={{background: "radial-gradient(46.79% 84.43% at 50% 100.01%, #273B73 0%, #152248 100%)"}}
			>
				<Image src={icon} alt={text} width={24} height={24} />
			</div>
			
			<p className="font-semibold text-lg text-black max-sm:text-base">
				{tr.rich((text), {
					span: (chunks) => <span className="text-orange">{chunks}</span>
				})}
			</p>
		</div>
	)
}