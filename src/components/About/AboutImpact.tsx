import Image from "next/image";
import {useTranslations} from "next-intl";

const items: {text: string; icon: string}[] = [
	{
		text: "Hosted thousands of",
		icon: "clubs"
	},
	{
		text: "Introduced daily puzzles",
		icon: "hearts"
	},
	{
		text: "Helped players of",
		icon: "spades"
	}
]

export default function AboutImpact() {
	const t = useTranslations("About")
	
  return (
	  <section>
		  <div className="container">
			  <div className="max-w-[1094px] mx-auto py-[60px] max-sm:py-10">
			    <h2 className="text-center">{t("Our Impact")}</h2>
				  
				  <ul className="grid grid-cols-3 gap-6 pt-[50px] max-lg:pt-6 max-sm:grid-cols-1 max-sm:gap-3">
					  {items.map((item, index) => (
							<li
								key={index}
								className="p-5 rounded-[30px] flex flex-col items-center h-full gap-6 text-center min-h-[187px] max-sm:min-h-0"
								style={{background: "linear-gradient(114deg, #FFF -57.65%, rgba(243, 245, 250, 0.00) 91.07%)"}}
							>
								<p className="flex-1">{t(item.text)}</p>
								<Image src={`/about/${item.icon}.svg`} alt={item.icon} width={35} height={35} />
							</li>
					  ))}
				  </ul>
			  </div>
		  </div>
	  </section>
  )
}