import Image from "next/image";
import {useTranslations} from "next-intl";

const items: {title: string; text: string;}[] = [
	{
		title: "Strategy",
		text: "Helping players build",
	},
	{
		title: "Fair Play",
		text: "Providing a safe",
	},
	{
		title: "Community",
		text: "Connecting Freecell fans",
	}
]

export default function AboutWhatMakes() {
	const t = useTranslations("About")
	
  return (
	  <section>
		  <div className="container">
			  <div className="pt-[270px] pb-[60px] max-lg:pt-[60px] max-sm:pb-10 max-sm:pt-5">
				  <div className="flex flex-col gap-4 text-center max-w-[760px] mx-auto">
					  <h2 className="text-center">{t("What Makes Us Different")}</h2>
					  <p className="text-black/80 text-lg">
						  {t("The popular solitaire card")}
						</p>
				  </div>
				  
				  <ul
					  className="grid grid-cols-3 gap-6 pt-[50px] max-lg:pt-6 max-lg:grid-cols-2 max-lg:gap-5 max-sm:grid-cols-1
					  max-sm:gap-3"
				  >
					  {items.map((item, i) => (
							<li
								key={i}
								className={`flex flex-col gap-4 relative p-6 rounded-[30px] border-2 border-white min-h-[218px] overflow-hidden
								${i === 0 ? "justify-end pr-[110px]" : ""}`}
							>
								<Image
									src={`/about/${i+1}.webp`} alt={t(item.title)} fill
									className="absolute left-0 top-0 w-full h-full object-cover"
								/>
								
								<h4 className="relative z-[2] text-xl font-bold text-white">{t(item.title)}</h4>
								<p className="relative z-[2] text-white/80">{t(item.text)}</p>
							</li>
					  ))}
				  </ul>
			  </div>
		  </div>
	  </section>
  )
}