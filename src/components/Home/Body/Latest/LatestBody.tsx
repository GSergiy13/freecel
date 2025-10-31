"use client"

import CardItem from "@/components/Blog/CardItem";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import LatestNav from "@/components/Home/Body/Latest/LatestNav";
import {Post} from "@/components/Home/Body/Latest/types";

import 'swiper/css';
import 'swiper/css/navigation';
import {Link} from "@/i18n/routing";
import {useTranslations} from "next-intl";

interface LatestBodyProps {
	data: Post[]
}

const navigation = {
	prevEl: ".pbsh",
	nextEl: ".nbsh"
}

const breakpoints = {
	300: {
		spaceBetween: 10,
		slidesPerView: 1
	},
	640: {
		spaceBetween: 20,
		slidesPerView: 2
	},
	1024: {
		spaceBetween: 30,
		slidesPerView: 3
	}
}

export default function LatestBody({data}: LatestBodyProps) {
	const t = useTranslations("Latest")
	
	return (
		<section className="ltr py-[60px] max-sm:py-10">
			<div className="container">
				<div className="grid grid-cols-[150px,_1fr,_150px] gap-4 max-md:grid-cols-[1fr,_auto]">
					<div className="max-md:hidden">
						<LatestNav/>
					</div>
					
					<h2 className="text-center max-md:text-left">{t("latest articles")}</h2>
					
					<Link href={"/blogs"} className="text-orange">{t("View All")}</Link>
				</div>
				
				<div className="ltr pt-[50px] max-lg:pt-6">
					<Swiper
						modules={[Navigation]}
						spaceBetween={30}
						slidesPerView={3}
						loop={true}
						navigation={navigation}
						breakpoints={breakpoints}
					>
						{data.map((item, i) => (
							<SwiperSlide key={i} className="!h-auto">
								<CardItem
									slug={item?.slug}
									title={item?.title}
									text={item?.excerpt}
									imgSrs={item?.image?.url}
									category={item?.sub_category?.name?.toLowerCase()}
									date={item?.updatedAt}
								/>
							</SwiperSlide>
						))}
					</Swiper>
				</div>
				
				<div className="hidden max-md:block">
					<LatestNav/>
				</div>
			</div>
		</section>
	)
}