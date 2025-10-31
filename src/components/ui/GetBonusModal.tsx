"use client"

import Image from "next/image";
import {useState} from "react";
import {toast} from "react-toastify";
import {useTranslations} from "next-intl";
import {useRouter} from "next/navigation";

type DailyRewardProps = {
	type: string | number,
	amount: string | number,
	description: string | number
}

interface GetBonusModalProps {
	closeGetBonusAction: () => void;
	getBonus: DailyRewardProps | null
}

export default function GetBonusModal({closeGetBonusAction, getBonus}: GetBonusModalProps) {
	const [loading, setLoading] = useState<boolean>(false);
	
	const t = useTranslations("DailyReward");
	const router = useRouter();
	
	const claimDailyReward = async () => {
		if (loading) return;
		
		setLoading(true);
		
		try {
			const res = await fetch(`/api/daily-reward`, {
				method: 'POST'
			});
			
			if (res.ok) {
				toast(t('Daily reward claimed successfully'));
				
				setTimeout(() => {
					router.refresh()
					closeGetBonusAction();
				}, 1000);
				
			} else {
				toast.error(t('Failed to claim daily reward'));
			}
		} catch (error) {
			console.error(`Error while claiming daily reward: ${error}`);
			toast.error(t("Error while claiming daily reward"));
		} finally {
			setLoading(false);
		}
	};
	
	return (
		<div
			className="fixed w-full h-full left-0 top-0 z-[100] bg-[#0E0E0E80] p-4 flex justify-center items-center
			backdrop-blur-[30px] transactions duration-300 max-sm:p-2"
		>
			<div
				className="relative text-white w-full max-w-[666px] min-h-[216px] rounded-[60px] overflow-hidden px-[55px]
				pt-[26px] pb-[38px] max-sm:rounded-[40px] max-sm:p-5"
				style={{background: "linear-gradient(44deg, rgba(36, 18, 79, 0.90) -23.08%, rgba(82, 41, 181, 0.90) 113.06%)"}}
			>
				
				<div className="relative z-[2] max-w-[314px] max-sm:max-w-[282px]">
					<Image
						src="/logo_mobile.webp" alt="Logo" width={210} height={136}
						className="mx-auto max-sm:w-[65px] max-sm:h-[53px] max-sm:mx-0"
					/>
					
					<h3 className="text-[37px] font-bold text-center text-[#FAC45E] pt-[18px] max-sm:!text-lg max-sm:!text-left max-sm:pt-4">
						{t("Congratulations")}
					</h3>
					
					<div className="flex justify-between items-center pt-3 max-sm:pt-2 max-sm:gap-5">
						<p className="text-lg max-sm:text-xs">{t("You received")}</p>
						
						<div
							className="flex items-center justify-center min-w-[179px] h-[49px] rounded-2xl bg-[rgba(0,0,0,0.05)]
							border border-white/10 backdrop-blur-[4px] max-sm:min-w-[128px] max-sm:h-[30px] max-sm:rounded-lg"
						>
							<p className="text-center flex items-center gap-1">
								<span className="text-xl max-sm:text-sm">{getBonus?.amount}</span>
								<Image
									src={`/get-bonus-modal/${getBonus?.type}-icon.webp`} alt="Logo" width={24} height={24}
									className="mx-auto max-sm:w-3 max-sm:h-3"
								/>
							</p>
						</div>
					</div>
					
					<div className="flex items-center gap-2 pt-7 max-sm:gap-1">
						<button
							className={`btn h-[50px] !px-6 gap-1
              ${loading ? "pointer-events-none" : ""}`}
							disabled={loading}
							onClick={claimDailyReward}
						>
							<Image
								src='/icons/gift-brown.svg'
								alt='Get Bonus'
								width={24}
								height={24}
								className="max-sm:w-[19px] max-sm:h-[19px]"
							/>
							<span
								className='font-bold text-lg text-[#AE4B2C] w-full tran text-center max-sm:text-sm
                max-sm:w-auto max-sm:translate-x-0'
							>
                {t("Get Bonus")}
              </span>
						</button>
						<button
							className="btn-transparent backdrop-blur-[4px]"
							onClick={closeGetBonusAction}
						>
							{t("Cancel")}
						</button>
					</div>
				</div>
				
				<Image
					src="/get-bonus-modal/bg-card.webp" alt="Background" fill
					className="absolute w-full h-full object-contain top-0 right-0 object-right pointer-events-none opacity-50"
				/>
				
				<Image
					src={`/get-bonus-modal/${getBonus?.type}.webp`} alt="Background" fill
					className={`absolute w-full h-full object-contain top-0 right-0
					object-right pointer-events-none
					${getBonus?.type === "undo" ? "translate-x-[-50px] " : "translate-x-[-100px] "}`}
				/>
			</div>
		</div>
	)
}