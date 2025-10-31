import Image from "next/image";
import {useTranslations} from "next-intl";

export default function AboutStory() {
	const t = useTranslations("About")
	
  return (
	  <section className="ltr mt-[-100px] max-lg:overflow-hidden">
		  <div className="relative py-[2.7%] mb-[-1px]">
			  <Image src="/about/top-f.svg" alt="Background" fill className="absolute top-0 left-0 w-full object-cover"/>
		  </div>
		  
		  <div className="relative bg-blueGradient">
			  <div className="container">
				  <div className="pt-[180px] pb-[16.4%] flex gap-8 max-lg:flex-col max-sm:pt-[90px] max-sm:pb-[155px]">
					  <div
						  className="w-full max-w-[531px] max-xl:max-w-[400px] max-lg:max-w-full max-lg:flex max-lg:flex-col
						  max-lg:items-center"
					  >
						  <div className="relative">
							  <h2 className="text-white text-center">{t("Our Story")}</h2>
							  <Image
								  src="/about/feather.webp" alt="feather" width={435} height={227}
								  className="absolute z-[3] top-[-140px] right-[-50px] w-[435px] h-[227px] object-contain max-xl:right-[-100px]
								  max-lg:min-w-[435px] max-lg:right-[-220px] max-sm:min-w-[268px] max-sm:h-[134px] max-sm:right-[-130px]
								  max-sm:top-[-75px]"
							  />
						  </div>
						  
						  <div
							  className="flex flex-col gap-2 p-5 rounded-[30px] text-white mt-[63px] max-sm:mt-[30px]"
							  style={{background: "linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.00) 100%)"}}
						  >
							  <p>
								  {t("The Freecell game journey")}
							  </p>
							  <p>
								  {t("In 2021 we created")}
							  </p>
						  </div>
						  
						  <div
							  className="p-5 rounded-[30px] text-white mt-[33px] max-lg:mt-5 max-sm:mt-3"
							  style={{background: "linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.00) 100%)"}}
						  >
							  <p className="max-w-[305px] max-lg:max-w-full">
								  {t("In 2024 we introduced")}
							  </p>
						  </div>
					  </div>
					  
					  <div className="w-full grid grid-cols-2 gap-5 mb-[-400px] max-lg:mb-0 max-md:grid-cols-1">
						  <div
							  className="border-2 border-white relative z-[5] bg-white p-6 rounded-[30px] self-start mt-[179px]
							  max-lg:mt-0 max-lg:self-auto max-sm:p-3 max-sm:rounded-[24px]"
						  >
							  <div className="relative min-h-[170px] rounded-2xl overflow-hidden">
								  <Image
									  src="/about/cards.webp" alt="Image" fill
									  className="absolute top-0 left-0 w-full object-cover"
								  />
							  </div>
							  
							  <div className="flex flex-col gap-4 pt-6">
								  <h4 className="text-dark-blue font-bold text-xl">{t("Our Mission")}</h4>
								  <p>
									  {t("We want to give easy")}
								  </p>
								  <p>
									  {t("We are also looking")}
								  </p>
								  <p>
									  {t("Through our Freecell game platform")}
								  </p>
							  </div>
						  </div>
						  
						  <div
							  className="border-2 border-white bg-[#A2A7B6] p-6 rounded-[30px] self-start mt-[83px] max-lg:mt-0
							   max-lg:self-auto max-sm:p-3 max-sm:rounded-[24px]"
						  >
							  <div className="relative min-h-[170px] rounded-2xl overflow-hidden">
								  <Image
									  src="/about/run.webp" alt="Image" fill
									  className="absolute top-0 left-0 w-full object-cover"
								  />
							  </div>
							  
							  <div className="flex flex-col gap-4 pt-6">
								  <h4 className="text-dark-blue font-bold text-xl">{t("Our Mission")}</h4>
								  <p>
									  {t("Our vision is to be")}
								  </p>
							  </div>
						  </div>
					  </div>
				  </div>
			  </div>
			  
			  <div className="absolute bottom-0 left-0 z-[3] py-[2.7%] w-full max-sm:py-0 max-sm:h-[76px]">
				  <Image src="/about/bottom-f.svg" alt={"Background"} fill
				         className="absolute top-0 left-0 w-full object-cover"/>
			  </div>
		  </div>
	  </section>
  )
}