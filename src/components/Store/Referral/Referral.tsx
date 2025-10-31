import ReferralItem from "@/components/Store/Referral/ReferralItem";
import {SkeletonItem} from "@/components/Store/Referral/Skeleton/SkeletonItem";
import {useTranslations} from "next-intl";
import CopyReferralButton from "@/components/Store/Referral/CopyReferralButton";

interface Items {
	id: number;
	icon: string;
	text: string;
}

const results: Items[] = [
	{
		id: 1,
		icon: "/icons/referral/bxs-gift.svg",
		text: "Invite friends"
	},
	{
		id: 2,
		icon: "/icons/referral/coins.svg",
		text: "100 coins for you"
	},
	{
		id: 3,
		icon: "/icons/referral/users.svg",
		text: "Unlimited number"
	}
]

export default function Referral() {
	const tr = useTranslations("Store.Referral")
	
	return (
		<div className='flex flex-col w-full'>
			<div className="text-center pt-[70px] pb-10 flex flex-col gap-4 max-sm:pt-5 max-sm:pb-6 max-sm:gap-3">
				<h2 className="text-[32px] text-black normal-case font-semibold max-sm:text-2xl">{tr("Referral")}</h2>
				<p className="text-lg text-black/80 leading-[142.857%]">{tr("Play with friends and earn rewards")}</p>
			</div>
			
			<ul className="w-full max-w-[715px] mx-auto flex flex-col gap-3">
				{results?.map((item) => (
					<li key={item.id}>
						<ReferralItem
							icon={item.icon}
							text={item.text}
						/>
					</li>
				))}
				
				{!results && [...Array(3)].map((_, i) => <SkeletonItem key={i} />)}
			</ul>
			
			<div className="flex flex-col gap-4 items-center pt-10">
				<CopyReferralButton />
				
				<p className="text-black/60 text-sm mx-auto w-full max-w-[242px] text-center">
					{tr("Bonus coins will be credited")}
				</p>
			</div>
		</div>
	)
}