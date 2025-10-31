"use client"

import Image from "next/image";
import {useRef, useState} from "react";
import {useTranslations} from "next-intl";

const items: {title: string; text: string}[] = [
	{
		title: "Essential Tips for New Players",
		text: "If youre new to Freecell"
	},
	{
		title: "Advanced Techniques for Experienced Players",
		text: "Once you have the"
	},
	{
		title: "Common Pitfalls and How to Overcome Them",
		text: "Even experienced Freecell"
	}
]


export default function Block6() {
	const [open, setOpen] = useState<null | number>(null);
	
	const refItems = useRef<(HTMLParagraphElement | null)[]>([]);
	
	const t = useTranslations("Block6")
	
	
	return (
    <section className="overflow-hidden">
	    <div className="container">
		    <div className="py-[60px] max-sm:py-10">
			    <div className="flex flex-col gap-4 text-center max-w-[760px] mx-auto">
				    <h2>{t("Read our top Articles")}</h2>
				    <p className="text-lg">
					    {t("The popular solitaire")}
						</p>
			    </div>
			    
			    <ul className="pt-[50px] flex gap-8 max-lg:pt-6 max-lg:gap-4 max-lg:flex-wrap max-md:flex-col">
				    {items.map((item, i) => (
					    <li
						    key={i}
						    className="relative flex w-1/3 h-full flex-col gap-6 p-5 bg-[rgba(255,255,255,0.6)]
						    rounded-[30px] min-h-[332px] overflow-hidden
                backdrop-blur-[6px] max-lg:w-full max-lg:max-w-[48.7%] max-md:max-w-full max-md:min-h-0 max-sm:p-3"
					    >
						    <Image
							    src="/block6/bg.webp" alt="Background" width={162} height={162}
							    className="absolute -right-2.5 top-0 w-[162px] h-[162px] object-contain"
						    />
						    
						    <div className="relative z-[2] flex-1 flex flex-col gap-4 overflow-hidden">
							    <h4 className="text-dark-blue text-lg font-semibold max-w-[330px]">{t(item.title)}</h4>
							    <p
								    ref={el => {
									    refItems.current[i] = el;
								    }}
								    className={`text-black/80 transition-all duration-300
                    ${open === i ? "" : "line-clamp-7"}`}
								    style={{height: `${open === i ? refItems?.current?.[i]?.scrollHeight : 156}px`}}
							    >
								    {t(item.text)}
							    </p>
						    </div>
						    
						    <button
							    className="flex items-center justify-center gap-4 w-full h-10 rounded-[50px] bg-orange/15"
							    onClick={() => setOpen(open === i ? null : i)}
						    >
							    <span className="text-orange text-sm">{t("View More")}</span>
							    <Image
								    src="/icons/chevron-small-down.svg" alt="Arrow" width={24} height={24}
								    className={`transition duration-300 ${open === i ? "rotate-180" : "rotate-0"}`}
							    />
						    </button>
					    </li>
				    ))}
			    </ul>
		    </div>
	    </div>
    </section>
	)
}