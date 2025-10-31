import Image from "next/image";
import {useTranslations} from "next-intl";

const items: {title: string; text: string}[] = [
	{
		title: "Deck of Cards",
		text: "The deck has"
	},
	{
		title: "The Objective of the Game",
		text: "Your goal is to make"
	},
	{
		title: "Free Cells",
		text: "The free cells serve"
	},
	{
		title: "Deck of Cards",
		text: "The rules for moving"
	},
	{
		title: "Building the Foundation",
		text: "To do this"
	}
]

export default function Block3() {
	const t = useTranslations("Block3");
	
  return (
    <section className="overflow-hidden">
	    <div className="container">
		    <div className="relative py-[60px] max-sm:py-10">
			    
			    <Image
				    src={"/block3/bg.webp"} alt="Cards" width={364} height={386}
				    className="absolute z-[-1] -right-[120px] bottom-0 w-[364px] h-[386px] object-contain"
			    />
			    
			    <div className="flex flex-col gap-4 text-center max-w-[760px] mx-auto">
				    <h2>{t("How to Play Freecell")}</h2>
				    <p className="text-lg">
					    {t("Unlike many card games")}
						</p>
			    </div>
		    
			    <ul
				    className="flex flex-wrap gap-8 justify-center pt-[50px] max-lg:pt-6 max-lg:grid max-lg:grid-cols-2 max-lg:gap-4
				    max-md:grid-cols-1"
			    >
				    {items.map((item, index) => (
							<li
								key={index}
								className="flex flex-col gap-6 w-[419px] border-2 border-white bg-white/60 p-6 rounded-[30px]
								max-lg:w-auto max-lg:p-3"
							>
								<div className="relative w-full h-[170px] rounded-[16px] overflow-hidden bg-[#EFF4FB]">
									<Image
										src={`/block3/${index + 1}.webp`} alt={t(item.title)} fill
										className="absolute w-full h-full left-0 top-0 object-contain"
									/>
								</div>
								
								<div className="flex flex-col gap-3.5">
									<h4 className="text-dark-blue text-xl font-bold">{t(item.title)}</h4>
									<p>{t(item.text)}</p>
								</div>
							</li>
				    ))}
			    </ul>
		    </div>
	    </div>
    </section>
  )
}