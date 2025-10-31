import Image from 'next/image'
import { useState } from 'react'

import { formatNumber } from '@/utils/formatNumberUtils'

import BuyModal from './BuyModal'
import {useTranslations} from "next-intl";

interface CardItemProps {
	name: string
	coins: string
	img: string
	id: number
	buy?: boolean
}

export default function CardItem({ name, coins, buy, img, id, onBuySuccess }:  CardItemProps & { onBuySuccess?: () => void }) {
	const [showModal, setShowModal] = useState<boolean>(false)
	
	const t = useTranslations("Store")

	const handleShowModal = () => setShowModal(true)
	const handleCloseModal = () => setShowModal(false)
	
	return (
		<div className='w-full bg-white rounded-[30px] border-2 border-white max-[575px]:p-1'>
			<div
				className='relative h-[293px] bg-[#EAECF0] rounded-[28px] overflow-hidden
        max-[575px]:h-[163px]'
			>
				<Image
					src={img ? `${process.env.NEXT_PUBLIC_URL_UPLOAD}${img}` : "/store/gallery.webp"}
					alt='Image'
					fill
					sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
					className='absolute w-full h-full object-cover left-0 top-0'
				/>
			</div>

			<div className='flex items-center justify-between p-3 max-[575px]:flex-col max-[575px]:items-start max-[575px]:gap-3'>
				<div className='flex flex-col gap-1.5'>
					<p className='font-medium text-black'>{name}</p>

					{!buy && (
						<div className='flex items-center gap-1.5'>
							<Image
								src='/icons/diamond.svg'
								alt='Money'
								width={18}
								height={18}
							/>

							<span className='text-sm text-black'>{formatNumber(coins)}</span>
						</div>
					)}
				</div>

				{!buy && (
					<button
						className='btn min-w-[126px] max-[575px]:w-full'
						onClick={handleShowModal}
					>
						<span className='max-[575px]:font-bold max-[575px]:text-base'>{t("Buy")}</span>
					</button>
				)}

				{showModal && (
					<BuyModal
						handleCloseModal={handleCloseModal}
						id={id}
						name={name}
						img={img}
						coins={coins}
						onBuySuccess={onBuySuccess}
					/>
				)}
			</div>
		</div>
	)
}
