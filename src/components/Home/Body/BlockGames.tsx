"use client"

import {useTranslations} from "next-intl";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Image from "next/image";
import {Link} from "@/i18n/routing";

import 'swiper/css';
import 'swiper/css/navigation';

interface Items {
	name: string;
	bg: string;
	link: string;
}

const items: Items[] = [
	{name: "Sudoku", bg: "linear-gradient(180deg, #193741 0%, #162027 100%)", link: "https://sudoku.online"},
	{name: "Minesweeper", bg: "linear-gradient(180deg, #753FC5 0%, #4F2390 100%)", link: "https://minesweeper.game"},
	{name: "Yahtzee", bg: "linear-gradient(180deg, #52D0ED 0%, #34B6D3 100%)", link: "https://yahtzee.game"},
	{name: "Mahjong", bg: "linear-gradient(180deg, #432F35 0%, #2B2830 100%)", link: "https://mahjong.cards"},
	{name: "Chess", bg: "linear-gradient(180deg, #D7C1AD 0%, #EDBD92 100%)", link: "https://chess.game"},
	{name: "Hearts", bg: "linear-gradient(180deg, #C20D14 0%, #FB163B 50%, #C20D14 100%)", link: "https://hearts.game"},
	{name: "Solitaire", bg: "radial-gradient(133.64% 117.73% at -7.92% 50%, rgba(118, 157, 227, 0.6) 0%, rgba(118, 157, 227, 0) 100%), radial-gradient(173.4% 211.85% at 89.58% 0%, rgba(53, 102, 191, 0.8) 0%, rgba(53, 102, 191, 0) 100%), rgb(10, 47, 114)", link: "https://playsolitaire.game"},
	
	{name: "Sudoku", bg: "linear-gradient(180deg, #193741 0%, #162027 100%)", link: "https://sudoku.online"},
	{name: "Minesweeper", bg: "linear-gradient(180deg, #753FC5 0%, #4F2390 100%)", link: "https://minesweeper.game"},
	{name: "Yahtzee", bg: "linear-gradient(180deg, #52D0ED 0%, #34B6D3 100%)", link: "https://yahtzee.game"},
	{name: "Mahjong", bg: "linear-gradient(180deg, #432F35 0%, #2B2830 100%)", link: "https://mahjong.cards"},
	{name: "Chess", bg: "linear-gradient(180deg, #D7C1AD 0%, #EDBD92 100%)", link: "https://chess.game"},
	{name: "Hearts", bg: "linear-gradient(180deg, #C20D14 0%, #FB163B 50%, #C20D14 100%)", link: "https://hearts.game"},
	{name: "Solitaire", bg: "radial-gradient(133.64% 117.73% at -7.92% 50%, rgba(118, 157, 227, 0.6) 0%, rgba(118, 157, 227, 0) 100%), radial-gradient(173.4% 211.85% at 89.58% 0%, rgba(53, 102, 191, 0.8) 0%, rgba(53, 102, 191, 0) 100%), rgb(10, 47, 114)", link: "https://playsolitaire.game"},
]

export default function BlockGames() {
	const t = useTranslations("BlockGames")
	
	return (
		<section className="ltr overflow-hidden">
			<div className="container">
				<div className="py-[60px] max-sm:py-10">
					<h2 className="text-center pb-[38px] max-lg:pb-[30px] max-sm:pb-5">
						{t("More Games")}
					</h2>
					
					<Swiper
						modules={[Navigation]}
						spaceBetween={10}
						slidesPerView={"auto"}
						loop={true}
						navigation={{
							prevEl: ".bgpb",
							nextEl: ".bgnb"
						}}
						className="!overflow-visible"
					>
						{items.map((item, index) => (
							<SwiperSlide
								key={index}
								className="w-full max-w-[240px] p-2.5 border-2 border-white rounded-[30px] bg-white/60"
							>
								<Link
									href={item?.link} target="_blank"
									className="block"
								>
									<div
										className="relative h-[130px] rounded-[20px] flex justify-center items-center"
										style={{background: item.bg}}
									>
										<Image
											src={`/games/${item.name}.webp`} alt={item.name} width={150} height={80}
											className="object-fit-contain h-20 object-contain"
										/>
									</div>
									
									<div className="flex items-center justify-between p-3 pb-0">
										<h4 className="font-medium">{t(item.name)}</h4>
										<p className="text-orange font-bold text-sm">{t("Play")}</p>
									</div>
								</Link>
							</SwiperSlide>
						))}
					</Swiper>
					
					<div className="flex items-center justify-center gap-8 pt-[50px] max-lg:pt-10 max-sm:pt-5">
						<button
							className="bgpb w-[46px] h-[46px] rounded-full border border-[#273B73] flex items-center justify-center
							transaction duration-300 hover:bg-white/80"
						>
							<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
								<path
									d="M8.75345 5.74609L4.62478 9.87476C3.4532 11.0463 3.4532 12.9458 4.62477 14.1174L8.75345 18.2461M4.25345 11.9961H20.2535"
									stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</button>
						<button
							className="bgnb w-[46px] h-[46px] rounded-full border border-[#273B73] flex items-center justify-center
							transaction duration-300 hover:bg-white/80"
						>
							<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
								<path
									d="M15.2465 5.74609L19.3752 9.87476C20.5468 11.0463 20.5468 12.9458 19.3752 14.1174L15.2465 18.2461M19.7465 11.9961H3.74655"
									stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</button>
					</div>
				</div>
			</div>
		</section>
	)
}