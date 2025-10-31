import Image from "next/image";
import {useTranslations} from "next-intl";

export default function AboutHero() {
	const t = useTranslations("About")
	
  return (
	  <section className="ltr overflow-hidden">
		  <div className="container">
			  <div className="grid grid-cols-[1fr,_auto] max-lg:grid-cols-1">
				  <div className="relative z-[2] h-[786px] max-lg:row-start-2 max-sm:h-auto max-sm:py-[74.1%]">
					 <div className="absolute min-w-full h-full left-[-350px] top-0 right-[-60px] max-lg:left-[-280px]">
						 <div className="relative h-full rounded-br-3xl">
							 <Image
								 src="/about/img_2.webp" alt="About" fill
								 className="absolute w-full h-full left-0 top-0 object-contain object-bottom"
							 />
						 </div>
					 </div>
				  </div>
				  
				  <div className="w-full max-w-[643px] pt-[152px] max-lg:max-w-full max-lg:pt-[60px] max-sm:pt-5">
					  <h2 className="max-lg:text-center">{t("About FreeCell Game")}</h2>
					  
					  <div className="grid grid-cols-2 gap-3 pt-20 max-sm:pt-6 max-sm:grid-cols-1 max-sm:gap-1">
						  <div
							  className="p-5 rounded-[30px] flex flex-col gap-2.5"
							  style={{background: "linear-gradient(114deg, #FFF -57.65%, rgba(243, 245, 250, 0.00) 91.07%)"}}
						  >
							  <Image src="/about/clubs.svg" alt="Icon" width={35} height={35}/>
							  <p>
								  {t("Freecell is one of the")}
							  </p>
						  </div>
						  
						  <div
							  className="p-5 rounded-[30px] flex flex-col gap-2.5"
							  style={{background: "linear-gradient(114deg, #FFF -57.65%, rgba(243, 245, 250, 0.00) 91.07%)"}}
						  >
							  <Image src="/about/hearts.svg" alt="Icon" width={35} height={35}/>
							  <p>
								  {t("What makes the Freecell")}
							  </p>
						  </div>
					  </div>
					  
					  <div
						  className="p-5 rounded-[30px] mt-6 max-sm:mt-1"
						  style={{background: "linear-gradient(114deg, #FFF -57.65%, rgba(243, 245, 250, 0.00) 91.07%)"}}
					  >
						  <p>
							  {t("Unlike other solitaire")}
						  </p>
					  </div>
				  </div>
			  </div>
		  </div>
	  </section>
  )
}