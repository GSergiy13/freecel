import Image from "next/image";
import Link from "next/link";
import {useTranslations} from "next-intl";

export default function ShopWarning() {
	const ts = useTranslations("Store.Shop")
	
    return (
	    <div className="w-full pt-[60px] overflow-hidden max-lg:pt-3.5">
		    <div className="relative w-full h-full">
			    <ul className="grid grid-cols-3 gap-x-5 gap-y-[30px] max-sm:grid-cols-2 max-sm:gap-2">
				    {[...Array(9)].map((_, i) => (
					    <li
						    key={i}
						    className="relative z-[1] py-[62%]"
					    >
						    <Image
							    src="/store/shop/bg-card.webp" alt="Background" fill
							    className="absolute w-full h-full right-0 top-0 object-contain pointer-events-none max-lg:object-top"
						    />
					    </li>
				    ))}
			    </ul>
			    
			    <i
				    className="absolute z-[2] w-[900px] h-[414px] left-1/2 top-[149px] -translate-x-1/2 rounded-full pointer-events-none"
				    style={{
					    background: "radial-gradient(50% 50% at 50% 50%, #F2F4F9 33.17%, rgba(255, 255, 255, 0.30) 100%)",
					    filter: "blur(25px)",
				    }}
			    />
			    
			    <div
				    className="absolute left-1/2 w-full -translate-x-1/2 top-[200px] z-10 text-center flex flex-col gap-6
						justify-center items-center max-w-[492px] mx-auto max-lg:top-[140px] max-sm:gap-[30px]"
			    >
				    <Image
					    src="/store/shop/big-bag.svg" alt="Bag"
					    width={85} height={56} className="pointer-events-none max-sm:w-20 max-sm:h-20"
				    />
				    <div className="flex flex-col gap-3 max-sm:gap-2 max-sm:px-2">
					    <h4 className="text-2xl font-bold max-sm:text-lg">{ts("Gift Store is temporarily unavailable")}</h4>
					    <p className="text-black/60">
						    {ts("The service will")}
					    </p>
				    </div>
				    <Link
					    href={'/'}
					    className='btn px-[46px] bg-blue-gradient shadow-btn-shadow hover:shadow-btn-shadow-2'
				    >
					    {ts("Play")}
				    </Link>
			    </div>
		    </div>
	    </div>
    )
}