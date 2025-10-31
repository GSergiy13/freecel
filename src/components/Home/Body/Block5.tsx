"use client"

import Image from "next/image";
import {Swiper, SwiperSlide} from "swiper/react";
import {Navigation} from "swiper/modules";
import {useState} from "react";
import {useTranslations} from "next-intl";

const items: {title: string; text: string}[] = [
	{
		title: "Focus on Empty Columns",
		text: "Keep your eye out"
	},
	{
		title: "Build Card Sequences Carefully",
		text: "When building sequences"
	},
	{
		title: "Uncover and Move Aces and Low Cards Early",
		text: "Uncover Aces as soon"
	},
	{
		title: "Plan Multiple Moves Ahead",
		text: "You need to think several"
	}
]

const navigation = {
	prevEl: ".pbsb5h",
	nextEl: ".nbsb5h"
}

export default function Block5() {
	const [currentSlide, setCurrentSlide] = useState<number>(1);
	
	const t = useTranslations("Block5");
	
  return (
    <section className="ltr bg-blueGradient overflow-hidden">
	    <div className="container">
		    <div className="py-[60px] max-sm:py-10">
			    <div className="flex flex-col gap-4 text-center max-w-[760px] mx-auto">
				    <h2 className="text-white">{t("Strategies for Winning")}</h2>
				    <p className="text-white/80 text-lg">
					    {t("To win at Freeсell")}
				    </p>
			    </div>
			    
			    <div className="ltr pt-[50px] max-lg:pt-6">
				    <Swiper
					    modules={[Navigation]}
					    spaceBetween={32}
					    loop={true}
					    navigation={navigation}
					    className="!overflow-visible"
					    onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex +1)}
					    breakpoints={{
								300: {
									slidesPerView: 1
								},
								768: {
									slidesPerView: "auto"
								}
					    }}
				    >
					    {items.map((item, i) => (
						    <SwiperSlide
							    key={i}
							    className="max-w-[706px] !h-auto max-md:max-w-full max-md:h-auto"
						    >
							    <div
								    className="flex-1 h-full flex justify-content-between gap-6 p-6 rounded-[30px] max-lg:p-4 max-sm:flex-col"
								    style={{background: "linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.00) 100%)"}}
							    >
								    <div className="flex flex-col gap-4 max-sm:order-2">
									    <h4 className="text-white text-xl font-bold">{t(item.title)}</h4>
									    <p className="text-white/80">
										    {t.rich(item.text, {br: () => <br/>})}
									    </p>
								    </div>
								    
								    <Image
									    src={`/block5/${i + 1}.webp`} alt={item.title} width={280} height={280} quality={100}
									    className="rounded-[30px] overflow-hidden object-cover
									    min-w-[280px] h-[280px] max-lg:min-w-[230px] max-lg:h-[230px] max-sm:min-w-0 max-sm:max-w-[230px] max-sm:mx-auto"
								    />
							    </div>
						    </SwiperSlide>
					    ))}
				    </Swiper>
			    </div>
			    
			    <div className="flex items-center gap-6 pt-10 max-md:order-3 max-lg:pt-6">
				    <button
					    className="pbsb5h flex justify-center items-center border border-[rgba(250,144,37,0.10)] rounded-[40px] bg-orange/10
							px-2.5 h-[32px] transition duration-300 hover:bg-[rgba(250,144,37,0.30)]"
				    >
					    <Image src={"/icons/slide-left.svg"} alt={"Prev"} width={20} height={12}/>
				    </button>
				    
				    <div className="text-orange">
					    <span>{currentSlide}</span><span className="text-orange/40">/4</span>
						</div>
				    
				    <button
					    className="nbsb5h flex justify-center items-center border border-[rgba(250,144,37,0.10)] rounded-[40px] bg-orange/10
							px-2.5 h-[32px] transition duration-300 hover:bg-[rgba(250,144,37,0.30)]"
				    >
					    <Image src={"/icons/slide-right.svg"} alt={"Next"} width={40} height={12}/>
				    </button>
			    </div>
		    </div>
	    </div>
    </section>
  )
}