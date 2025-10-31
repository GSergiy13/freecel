import Image from "next/image";
import {useTranslations} from "next-intl";

const items: {title: string; text: string}[] = [
	{
		title: "Simple Combinations",
		text: "While luck plays"
	},
	{
		title: "Discarding Edge Tiles",
		text: "People appreciate that"
	},
	{
		title: "Focusing on One Suit",
		text: "Unlike other popular"
	}
]

export default function Block2() {
	const t = useTranslations("Block2")
  return (
    <section className="bg-blueGradient">
	    <div className="container">
		    <div className="py-[60px] max-sm:py-10">
			    <div className="flex flex-col gap-4 text-center max-w-[760px] mx-auto">
				    <h2 className="text-white">{t("Why Freecell Is One")}</h2>
				    <p className="text-white/80 text-lg">
					    {t("Unlike many card games")}
						</p>
			    </div>
		    
			    <ul className="grid grid-cols-3 gap-[30px] pt-[50px] max-lg:pt-6 max-lg:grid-cols-1">
				    {items.map((item, index) => (
							<li key={index}>
								<div
									className="w-full p-3.5 rounded-[30px] flex items-center gap-[18px] max-lg:p-2"
									style={{background: "linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.00) 100%)"}}
								>
									<div className="relative w-[120px] h-[120px]">
										<Image
											src={`/block2/${index + 1}.webp`} alt={t(item.title)} fill
											className="absolute w-full h-full left-0 top-0 object-contain"
										/>
									</div>
									
									<h4 className="max-w-[137px] text-xl font-bold text-white">{t(item.title)}</h4>
								</div>
								
								<p className='text-white/80 pt-6 max-lg:pt-4'>{t(item.text)}</p>
							</li>
				    ))}
			    </ul>
		    </div>
	    </div>
    </section>
  )
}