import Image from "next/image";
import {useTranslations} from "next-intl";

export default function Block1() {
	const t = useTranslations("Block1");
	
  return (
    <section>
	    <div className="container">
		    <div className="py-[60px] max-sm:py-10">
			    <div className="flex flex-col gap-4 text-center">
				    <h2>{t("The History and")}</h2>
				    <p className="text-black/80 text-lg">{t("The game of")}</p>
			    </div>
		    
			    <div
				    className="grid grid-cols-[531px,_1fr] items-center gap-10 pt-[50px] max-lg:grid-cols-1 max-lg:pt-6
				              max-lg:gap-6"
			    >
				    <div className="relative w-full min-h-[531px] max-lg:min-h-[331px] max-lg:max-w-[331px] mx-auto">
					    <Image
						    src="/block1/img.webp" alt="Image" fill
						    className="absolute left-0 top-0 w-full h-full object-contain"
					    />
				    </div>
				    <div>
					    <div className="flex flex-col gap-2.5">
						    <h4 className="text-dark-blue text-xl font-bold">{t("Early Beginnings")}</h4>
						    <p className="text-black/80">
							    {t("The origins of")}
						    </p>
					    </div>
					    
					    <div className="flex flex-col gap-2.5 border-t border-[#273B731A] pt-[50px] mt-[50px] max-lg:pt-6 max-lg:mt-6">
						    <h4 className="text-dark-blue text-xl font-bold">{t("Evolution Through the")}</h4>
						    <p className="text-black/80">
							    {t("The card game")}
						    </p>
					    </div>
				    </div>
			    </div>
		    </div>
	    </div>
    </section>
  )
}