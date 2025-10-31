'use client'

import Image from 'next/image'
import { useParams } from 'next/navigation'

import { Link } from '@/i18n/routing'
import moment from "moment";

interface CardItemProps {
	slug: string
	title: string
	text: string
	imgSrs: string
	category: string
	date: string
}

const IMG_BASE: string = process.env.NEXT_PUBLIC_IMG_BASE || "";

export default function CardItem({ slug, title, text, imgSrs, date }: CardItemProps) {
	const { locale }: {locale: string | undefined} = useParams()
	const isAr: string = locale === 'ar' ? 'rtl' : '';

	return (
		<article className={`bg-[#FFFFFF99] w-full p-1 rounded-[10px] h-full group ${isAr}`}>
			<Link
				href={`/blogs/${slug}`}
			>
				<div
					className={`relative py-[30.2%] bg-brown-600 rounded-[10px] overflow-hidden`}
				>
					<Image
						src={imgSrs ? `${IMG_BASE}${imgSrs}` : "/blog/no-image.webp"}
						alt={title}
						fill
						sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
						className='absolute w-full h-full object-cover left-0 top-0 object-[10%] transition duration-1000
						ease-in-out group-hover:scale-[1.04]'
					/>
				</div>
				
				<div className='py-5 px-3 flex flex-col h-auto gap-2'>
					<h4 className={`font-medium text-lg`}>
						{title}
					</h4>
					
					<p className={`line-clamp-2 text-black/80`}>
						{text}
					</p>
					
					<div className="flex items-center justify-between pt-3">
						<div className="flex items-center gap-1.5">
							<Image src={`/icons/calendar.svg`} alt="Date" width={16} height={16}/>
							<span className="text-xs font-medium text-orange">
                {moment(date).format("DD.MM.YYYY")}
              </span>
						</div>
					</div>
				</div>
			</Link>
		</article>
	)
}
