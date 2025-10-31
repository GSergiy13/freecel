"use client"

import Image from "next/image";
import {useState} from "react";
import {useTranslations} from "next-intl";

const tabButtons: string[] = [
	"Double Freecell", "Bakers Game Freecell", "Eight Off Freecell"
]

const tabBodys: string[] = [
	"This variation introduces",
	"Bakers Game is an",
	"Eight Off is"
]

const items: {title: string; text: string; index: number}[] = [
	{
		index: 3,
		title: "Freecells",
		text: "The Three Freecells variation",
	},
	{
		index: 2,
		title: "Freecells",
		text: "Two Freecells make the",
	},
	{
		index: 1,
		title: "Freecells",
		text: "One Freecell is the",
	}
]

export default function Block4() {
	const [active, setActive] = useState<number>(1)
	
	const t = useTranslations("Block4")
	
  return (
    <section className="overflow-hidden">
	    <div className="container">
		    <div className="py-[60px] max-sm:py-10">
			    <div className="flex flex-col gap-4 text-center max-w-[760px] mx-auto">
				    <h2>{t("Freecell Variations")}</h2>
				    <p className="text-lg">
					    {t("FreeCell comes in many")}
						</p>
			    </div>
			    
			    <div
				    className="max-w-[868px] mx-auto grid grid-cols-[218px,_1fr] gap-[52px] pt-[50px] max-lg:pt-6
				     max-[950px]:grid-cols-1 max-[950px]:gap-6"
			    >
				    <Image
					    src="/block4/img.webp" alt="Image" width={128} height={203}
					    className="ml-auto max-[950px]:mx-auto"
				    />
				    
				    <div className="flex flex-col h-full">
							<ul className="flex justify-center mr-auto p-1 rounded-xl bg-[#0000000A] max-[950px]:mx-auto max-[950px]:flex-wrap">
								{tabButtons.map((tab, i) => (
									<li key={i}>
										<button
											className={`border p-3 rounded-lg whitespace-nowrap max-sm:text-xs max-sm:p-1 max-sm:py-2
											${active === i +1 ? "border-[#152248] shadow-shadowBtn bg-[rgba(21,34,72,0.20)]" : "border-transparent"}`}
											onClick={() => setActive(i+1)}
										>
											{t(tab)}
										</button>
									</li>
								))}
							</ul>
					    
					    <p className="mt-auto max-[950px]:pt-6 max-[950px]:text-center">{t(tabBodys[active-1])}</p>
				    </div>
			    </div>
		    
			    <ul className="grid grid-cols-3 gap-4 pt-[50px] max-lg:pt-6 max-lg:grid-cols-1">
				    {items.map((item, index) => (
							<li
								key={index}
								className="border-2 border-white bg-white/60 p-6 rounded-[30px] max-lg:p-3"
							>
								<div className="flex items-end gap-4">
									<Image src={`/block4/${index + 1}.webp`} alt={t(item.title)} width={37} height={80} />
									
									<div className="flex flex-col gap-1">
										<span className="text-dark-blue font-[1000] text-[30px]">{item.index}</span>
										<h4 className="text-dark-blue text-xl font-bold leading-[100%]">{t(item.title)}</h4>
									</div>
								</div>
								
								<p className="text-black/80 pt-6">{t(item.text)}</p>
							</li>
				    ))}
			    </ul>
		    </div>
	    </div>
    </section>
  )
}